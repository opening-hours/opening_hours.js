// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const scriptPath = path.resolve('scripts/regex_search.mjs');
const stripColors = text => text.replace(new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g'), '');
function runBufferedSearch(input) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'opening-hours-regex-search-'));
    const exportFile = path.join(directory, 'export.json');
    fs.writeFileSync(exportFile, JSON.stringify({
        data: Array.from({ length: 20 }, (_, index) => ({
            value: `Mo-Fr ${index}:00-18:00`,
            count: 20 - index
        }))
    }));

    try {
        const result = spawnSync(process.execPath, [scriptPath, exportFile], {
            encoding: 'utf8',
            input,
            timeout: 5000,
            env: {
                ...process.env,
                OPENING_HOURS_REGEX_HISTORY_FILE: path.join(directory, 'history'),
                OPENING_HOURS_REGEX_NO_REPEAT_FILE: path.join(directory, 'no-repeat')
            }
        });
        assert.ifError(result.error);
        assert.equal(result.status, 0, result.stderr);
        return result.stdout;
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
}
function runSearch(t, filename, entries, responses) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'regex-search-test-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const jsonFile = path.join(directory, filename);
    const historyFile = path.join(directory, 'history');
    const noRepeatFile = path.join(directory, 'no-repeat');
    fs.writeFileSync(jsonFile, JSON.stringify({ data: entries }));

    const child = spawn(process.execPath, [scriptPath, jsonFile], {
        env: {
            ...process.env,
            OPENING_HOURS_REGEX_HISTORY_FILE: historyFile,
            OPENING_HOURS_REGEX_NO_REPEAT_FILE: noRepeatFile
        }
    });
    let stdout = '';
    let stderr = '';
    let promptOffset = 0;
    const prompts = [
        'regex search> ',
        'Try to parse each value (probably takes a second)? ',
        'Print values (yes, passed, failed; add overpass, taginfo, err, josm, no_repeat): ',
        'Continue? '
    ];
    const timeout = setTimeout(() => child.kill(), 10_000);

    child.stdout.setEncoding('utf8').on('data', chunk => {
        stdout += chunk;
        while (true) {
            const remaining = stdout.slice(promptOffset);
            const nextPrompt = prompts
                .map(prompt => ({ prompt, index: remaining.indexOf(prompt) }))
                .filter(match => match.index >= 0)
                .sort((left, right) => left.index - right.index)[0];
            if (!nextPrompt) {
                break;
            }
            promptOffset += nextPrompt.index + nextPrompt.prompt.length;
            const response = responses.shift();
            if (response === undefined) {
                child.stdin.end();
            } else {
                child.stdin.write(`${response}\n`);
            }
        }
    });
    child.stderr.setEncoding('utf8').on('data', chunk => {
        stderr += chunk;
    });
    if (responses.length === 0) {
        child.stdin.end();
    }

    return new Promise(resolve => child.on('close', (status, signal) => {
        clearTimeout(timeout);
        resolve({ directory, noRepeatFile, status, signal, stdout, stderr });
    }));
}

test('regex search suggests full and limited downloads when the default export is missing', () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'opening-hours-regex-search-'));

    try {
        const result = spawnSync(process.execPath, [scriptPath], { cwd: directory, encoding: 'utf8' });
        assert.ifError(result.error);
        assert.equal(result.status, 1);
        assert.match(result.stderr, /Download all values:\n {2}make export\.opening_hours\.json\b/);
        assert.match(result.stderr, /Download a limited number \(example; adjust MAX_VALUES\):\n {2}make export\.opening_hours\.json MAX_VALUES=10000/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test('missing export is reported before loading the build', () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'opening-hours-regex-search-build-'));
    fs.mkdirSync(path.join(directory, 'scripts'));
    fs.copyFileSync(scriptPath, path.join(directory, 'scripts/regex_search.mjs'));

    try {
        const result = spawnSync(process.execPath, [path.join(directory, 'scripts/regex_search.mjs')], {
            cwd: directory,
            encoding: 'utf8'
        });
        assert.equal(result.status, 1);
        assert.match(result.stderr, /JSON file not found/);
        assert.doesNotMatch(result.stderr, /Could not load opening_hours build/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test('regex search explains how to create a missing build', () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'opening-hours-regex-search-build-'));
    fs.mkdirSync(path.join(directory, 'scripts'));
    fs.copyFileSync(scriptPath, path.join(directory, 'scripts/regex_search.mjs'));
    fs.writeFileSync(path.join(directory, 'export.opening_hours.json'), JSON.stringify({ data: [] }));

    try {
        const result = spawnSync(process.execPath, [path.join(directory, 'scripts/regex_search.mjs')], {
            cwd: directory,
            encoding: 'utf8'
        });
        assert.equal(result.status, 1);
        assert.match(result.stderr, /Create it with: make build/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test('regex search preserves buffered input for follow-up questions', () => {
    const output = runBufferedSearch('Mo-Fr\ny\n\n');

    assert.match(output, /Print values/);
    assert.match(output, /Matched \(count: 20(?:, status:[^)]*)?\):/);
});

test('regex search honors a buffered negative follow-up response', () => {
    const output = runBufferedSearch('Mo-Fr\nn\n\n');

    assert.doesNotMatch(output, /Matched \(count:/);
});

test('regex search exits on end of input', () => {
    const output = runBufferedSearch('');

    assert.match(output, /regex search> $/);
});

test('regex search continues after whitespace-only input', () => {
    const output = runBufferedSearch(' \t \nMo-Fr\nn\n');

    assert.match(output, /Send SIGINT/);
    assert.match(output, /Print values \(/);
    assert.doesNotMatch(output, /Matched \(count:/);
});

test('regex search reads the final buffered answer before end of input', () => {
    const output = runBufferedSearch('Mo-Fr\ny');

    assert.match(output, /Print values \(/);
    assert.match(output, /Matched \(count: 20, status:/);
    assert.match(output, /regex search> $/);
});

test('regex search exits when input ends at a follow-up question', () => {
    const output = runBufferedSearch('Mo-Fr\n');

    assert.match(output, /Print values .*: $/);
    assert.doesNotMatch(output, /Matched \(count:/);
});

test('parser failures during state and warning evaluation are reported instead of aborting', async t => {
    const result = await runSearch(t, 'export.opening_hours.json', [{ value: 'easter - 200 days', count: 1 }], ['easter - 200 days', 'failed err']);

    assert.equal(result.status, 0, result.stderr);
    const output = stripColors(result.stdout);
    assert.match(output, /Matched 1 \(0 passed\)/);
    assert.match(output, /status: Failed/);
    assert.match(output, /not in the year of the movable day/);
});

test('known tag keys select their parser mode and value mapping', async t => {
    const result = await runSearch(t, 'export.collection_times.json', [{ value: 'Mo-Fr 12:00', count: 1 }], ['.', 'yes']);

    assert.equal(result.status, 0, result.stderr);
    const output = stripColors(result.stdout);
    assert.match(output, /Matched 1 \(1 passed\)/);
    assert.match(output, /status: .*Passed/);
});

test('tag-specific values are mapped before parsing', async t => {
    const result = await runSearch(t, 'export.lit.json', [{ value: 'yes', count: 1 }], ['.', 'yes']);

    assert.equal(result.status, 0, result.stderr);
    assert.match(stripColors(result.stdout), /Matched 1 \(1 passed\)/);
});

test('an explicit tag key supports exports with arbitrary filenames', async t => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'regex-search-tag-key-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const jsonFile = path.join(directory, 'values.json');
    fs.writeFileSync(jsonFile, JSON.stringify({ data: [{ value: 'yes', count: 1 }] }));
    const result = spawnSync(process.execPath, [scriptPath, jsonFile, 'lit'], {
        encoding: 'utf8',
        input: '.\nyes\n',
        env: {
            ...process.env,
            OPENING_HOURS_REGEX_HISTORY_FILE: path.join(directory, 'history'),
            OPENING_HOURS_REGEX_NO_REPEAT_FILE: path.join(directory, 'no-repeat')
        }
    });

    assert.equal(result.status, 0, result.stderr);
    assert.match(stripColors(result.stdout), /Matched 1 \(1 passed\)/);
});

test('regular expressions retain backreferences and match values across newlines', async t => {
    const result = await runSearch(t, 'export.opening_hours.json', [
        { value: 'aa', count: 2 },
        { value: 'Tu\nMo 10:00-12:00', count: 1 }
    ], ['(a)\\1', 'yes', 'Mo', 'yes']);

    assert.equal(result.status, 0, result.stderr);
    const output = stripColors(result.stdout);
    assert.match(output, /Matched \(count: 2, status: .*\): aa/);
    assert.match(output, /Matched \(count: 1, status: .*\): Tu\nMo/);
});

test('end of input closes the interactive search cleanly', async t => {
    const result = await runSearch(t, 'export.opening_hours.json', [], []);

    assert.equal(result.status, 0, result.stderr);
    assert.doesNotMatch(result.stderr, /unsettled top-level await/);
});

test('print options explain the required selection before JOSM actions', async t => {
    const result = await runSearch(t, 'export.opening_hours.json', [{ value: 'invalid', count: 1 }], ['.', 'josm']);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /Start with yes, passed, or failed; for example: failed josm/);
});

test('JOSM requests preserve reserved characters in values', async t => {
    const server = http.createServer();
    /** @type {string | undefined} */
    let requestedUrl;
    server.on('request', (request, response) => {
        requestedUrl = new URL(request.url, 'http://localhost:8111').searchParams.get('url') || undefined;
        response.writeHead(200).end();
    });
    server.listen(8111);
    await new Promise((resolve, reject) => {
        server.once('listening', resolve);
        server.once('error', reject);
    }).catch(error => {
        if (error.code === 'EADDRINUSE') {
            t.skip('JOSM Remote Control port 8111 is already in use');
            return;
        }
        throw error;
    });
    if (!server.listening) {
        return;
    }
    t.after(() => new Promise(resolve => server.close(resolve)));

    const value = 'Mo-Fr 10:00-18:00 "A & B"';
    const result = await runSearch(t, 'export.opening_hours.json', [{ value, count: 1 }], ['.', 'yes josm']);

    assert.equal(result.status, 0, result.stderr);
    assert.ok(requestedUrl);
    assert.equal(
        decodeURIComponent(new URL(requestedUrl).search.slice(2)),
        `[opening_hours=${value}]`
    );
});

test('no_repeat restores multiline values from disk', async t => {
    const server = http.createServer((_request, response) => response.writeHead(200).end());
    let requestCount = 0;
    server.on('request', () => requestCount++);
    server.listen(8111);
    await new Promise((resolve, reject) => {
        server.once('listening', resolve);
        server.once('error', reject);
    }).catch(error => {
        if (error.code === 'EADDRINUSE') {
            t.skip('JOSM Remote Control port 8111 is already in use');
            return;
        }
        throw error;
    });
    if (!server.listening) {
        return;
    }
    t.after(() => new Promise(resolve => server.close(resolve)));

    const value = 'Mo-Fr 10:00-18:00\nSa 10:00-12:00';
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'regex-search-no-repeat-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const jsonFile = path.join(directory, 'export.opening_hours.json');
    const noRepeatFile = path.join(directory, 'no-repeat');
    fs.writeFileSync(jsonFile, JSON.stringify({ data: [{ value, count: 1 }] }));
    fs.writeFileSync(noRepeatFile, `${JSON.stringify([value], null, 2)}\n`);
    const result = spawnSync(process.execPath, [scriptPath, jsonFile], {
        encoding: 'utf8',
        input: '.\nyes josm no_repeat\n',
        env: {
            ...process.env,
            OPENING_HOURS_REGEX_HISTORY_FILE: path.join(directory, 'history'),
            OPENING_HOURS_REGEX_NO_REPEAT_FILE: noRepeatFile
        }
    });

    assert.equal(result.status, 0, result.stderr);
    assert.equal(requestCount, 0);
});

test('no_repeat retries a value when JOSM rejects the previous request', async t => {
    const server = http.createServer();
    let requestCount = 0;
    server.on('request', (_request, response) => {
        requestCount++;
        response.writeHead(requestCount === 1 ? 500 : 200).end();
    });
    server.listen(8111);
    await new Promise((resolve, reject) => {
        server.once('listening', resolve);
        server.once('error', reject);
    }).catch(error => {
        if (error.code === 'EADDRINUSE') {
            t.skip('JOSM Remote Control port 8111 is already in use');
            return;
        }
        throw error;
    });
    if (!server.listening) {
        return;
    }
    t.after(() => new Promise(resolve => server.close(resolve)));

    const value = 'regex-search-review-invalid-value';
    const result = await runSearch(t, 'export.opening_hours.json', [{ value, count: 1 }], ['.', 'failed josm no_repeat', '.', 'failed josm no_repeat']);

    assert.equal(result.status, 0, result.stderr);
    assert.equal(requestCount, 2);
    assert.deepEqual(JSON.parse(fs.readFileSync(result.noRepeatFile, 'utf8')), [value]);
});
