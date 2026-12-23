// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../../scripts/regex_search.mjs', import.meta.url));

function runSearch(input) {
    const directory = mkdtempSync(path.join(tmpdir(), 'opening-hours-regex-search-'));
    const exportFile = path.join(directory, 'export.json');
    writeFileSync(exportFile, JSON.stringify({
        data: Array.from({ length: 20 }, (_, index) => ({
            value: `Mo-Fr ${index}:00-18:00`,
            count: 20 - index
        }))
    }));

    try {
        const result = spawnSync(process.execPath, [script, exportFile], {
            encoding: 'utf8',
            input,
            timeout: 5000
        });
        assert.ifError(result.error);
        assert.equal(result.status, 0, result.stderr);
        return result.stdout;
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

test('regex search suggests full and limited downloads when the default export is missing', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'opening-hours-regex-search-'));

    try {
        const result = spawnSync(process.execPath, [script], { cwd: directory, encoding: 'utf8' });
        assert.ifError(result.error);
        assert.equal(result.status, 1);
        assert.match(result.stderr, /Download all values:\n {2}make export\.opening_hours\.json\b/);
        assert.match(result.stderr, /Download a limited number \(example; adjust MAX_VALUES\):\n {2}make export\.opening_hours\.json MAX_VALUES=10000/);
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
});

test('regex search preserves buffered input for follow-up questions', () => {
    const output = runSearch('Mo-Fr\ny\n\n');

    assert.match(output, /Print values\? /);
    assert.match(output, /Matched \(count: 20(?:, status:[^)]*)?\):/);
});

test('regex search honors a buffered negative follow-up response', () => {
    const output = runSearch('Mo-Fr\nn\n\n');

    assert.doesNotMatch(output, /Matched \(count:/);
});

test('regex search exits on end of input', () => {
    const output = runSearch('');

    assert.match(output, /regex search> $/);
});

test('regex search continues after whitespace-only input', () => {
    const output = runSearch(' \t \nMo-Fr\nn\n');

    assert.match(output, /Send SIGINT/);
    assert.match(output, /Print values\? /);
    assert.doesNotMatch(output, /Matched \(count:/);
});

test('regex search reads the final buffered answer before end of input', () => {
    const output = runSearch('Mo-Fr\ny');

    assert.match(output, /Print values\? /);
    assert.match(output, /Matched \(count: 20, status:/);
    assert.match(output, /regex search> $/);
});

test('regex search exits when input ends at a follow-up question', () => {
    const output = runSearch('Mo-Fr\n');

    assert.match(output, /Print values\? \(y\/n\) $/);
    assert.doesNotMatch(output, /Matched \(count:/);
});
