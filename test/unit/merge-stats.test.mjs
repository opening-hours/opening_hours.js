// SPDX-FileCopyrightText: © 2026 opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
    mergeCsvFiles,
    writeCombinedCsv,
} from '../../scripts/merge_all_stats_into_country.mjs';

const CSV_FIELDS = [
    'Time',
    'Number of values',
    'Number of different values',
    'Number of values which could be parsed',
    'Number of different values which could be parsed',
    'Number of values which returned a warning',
    'Number of different values which returned a warning',
    'Number of values which are not prettified',
    'Number of different values which are not prettified',
];

function createFixture(t) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'merge-stats-'));
    t.after(() => fs.rmSync(directory, { recursive: true }));
    return directory;
}

test('merges complete timestamps across comma and semicolon CSV files', t => {
    const directory = createFixture(t);
    const first = path.join(directory, 'first.csv');
    const second = path.join(directory, 'second.csv');
    const output = path.join(directory, 'output.csv');
    fs.writeFileSync(first, `${CSV_FIELDS.join(',')}\n# comment\n2026-01-01,1,2,3,4,5,6,7,8\n2026-01-02,9,9,9,9,9,9,9,9\n`);
    fs.writeFileSync(second, `${CSV_FIELDS.join(';')}\n2026-01-01;10;20;30;40;50;60;70;80\n`);

    const rows = mergeCsvFiles([first, second]);
    assert.deepEqual(rows, [['2026-01-01', 11n, 22n, 33n, 44n, 55n, 66n, 77n, 88n]]);

    writeCombinedCsv(output, rows);
    assert.equal(
        fs.readFileSync(output, 'utf8'),
        `${CSV_FIELDS.join(',')}\r\n2026-01-01,11,22,33,44,55,66,77,88\r\n`,
    );
});

test('preserves integer precision while merging counts', t => {
    const directory = createFixture(t);
    const csvFile = path.join(directory, 'large.csv');
    fs.writeFileSync(csvFile, `${CSV_FIELDS.join(',')}\n2026-01-01,9007199254740993,0,0,0,0,0,0,0\n2026-01-01,1,0,0,0,0,0,0,0\n`);

    assert.deepEqual(mergeCsvFiles([csvFile]), [[
        '2026-01-01', 9007199254740994n, 0n, 0n, 0n, 0n, 0n, 0n, 0n,
    ]]);
});

test('supports a quoted multiline CSV field', t => {
    const directory = createFixture(t);
    const csvFile = path.join(directory, 'multiline.csv');
    fs.writeFileSync(csvFile, `${CSV_FIELDS.join(',')},Notes\n2026-01-01,1,2,3,4,5,6,7,8,"first\n#second ""quoted\nthird"\n`);

    assert.deepEqual(mergeCsvFiles([csvFile]), [[
        '2026-01-01', 1n, 2n, 3n, 4n, 5n, 6n, 7n, 8n,
    ]]);
});

test('ignores unmatched quotes in comment lines', t => {
    const directory = createFixture(t);
    const csvFile = path.join(directory, 'comments.csv');
    fs.writeFileSync(csvFile, `${CSV_FIELDS.join(',')}\r\n# Generated from "archived data\r\n2026-01-01,1,2,3,4,5,6,7,8\r\n# Final "comment`);

    assert.deepEqual(mergeCsvFiles([csvFile]), [[
        '2026-01-01', 1n, 2n, 3n, 4n, 5n, 6n, 7n, 8n,
    ]]);
});

test('writes large result sets without argument spreading', t => {
    const directory = createFixture(t);
    const output = path.join(directory, 'large-output.csv');
    const rows = Array.from({ length: 150000 }, (_, index) => [String(index), 1n]);

    writeCombinedCsv(output, rows);
    assert.equal(fs.statSync(output).size > 900000, true);
});

test('supports the -V version alias', () => {
    const script = path.resolve('scripts/merge_all_stats_into_country.mjs');
    const result = spawnSync(process.execPath, [script, '-V'], { encoding: 'utf8' });

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), '0.9');
});

test('runs the CLI through a symbolic link', t => {
    const directory = createFixture(t);
    const script = path.resolve('scripts/merge_all_stats_into_country.mjs');
    const link = path.join(directory, 'merge.mjs');
    const input = path.join(directory, 'input.csv');
    const output = path.join(directory, 'output.csv');
    fs.symlinkSync(script, link);
    fs.writeFileSync(input, `${CSV_FIELDS.join(',')}\n2026-01-01,1,2,3,4,5,6,7,8\n`);

    const result = spawnSync(process.execPath, [link, '-o', output, input], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(fs.readFileSync(output, 'utf8'), `${CSV_FIELDS.join(',')}\r\n2026-01-01,1,2,3,4,5,6,7,8\r\n`);
});

test('rejects invalid statistic values', t => {
    const directory = createFixture(t);
    const csvFile = path.join(directory, 'invalid.csv');
    fs.writeFileSync(csvFile, `${CSV_FIELDS.join(',')}\n2026-01-01,invalid,0,0,0,0,0,0,0\n`);

    assert.throws(() => mergeCsvFiles([csvFile]), {
        message: 'Invalid integer value: "invalid"',
    });
});
