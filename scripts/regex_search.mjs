#!/usr/bin/env node

/*
 * SPDX-FileCopyrightText: © 2015 Robin Schneider <ypid@riseup.net>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import fs from 'node:fs';
import readline from 'node:readline';
import { styleText } from 'node:util';

const pageWidth = 20;
const defaultJsonFile = 'export.opening_hours.json';
const args = process.argv.slice(2);
const jsonFile = args[0] || defaultJsonFile;

if (args.length === 0) {
    console.info(styleText('blue', `No JSON file specified; using default: ${jsonFile}`));
}

if (!fs.existsSync(jsonFile)) {
    console.error(styleText('red', `JSON file not found: ${jsonFile}`));
    if (args.length === 0) {
        console.error(`Download all values:\n  make ${defaultJsonFile}`);
        console.error(`Download a limited number (example; adjust MAX_VALUES):\n  make ${defaultJsonFile} MAX_VALUES=10000`);
    }
    process.exit(1);
}

/** @typedef {{ value: string, count: number }} TagInfoEntry */
/** @typedef {{ data: TagInfoEntry[] }} TagInfoExport */
/** @typedef {{ entry: TagInfoEntry, pre: string, match: string, post: string }} SearchMatch */

/** @type {TagInfoExport} */
let tagInfoExport;
try {
    tagInfoExport = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
} catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(styleText('red', `Could not read ${jsonFile}: ${message}`));
    process.exit(1);
}

if (!Array.isArray(tagInfoExport?.data)) {
    console.error(styleText('red', `Invalid Taginfo export: ${jsonFile} has no data array`));
    process.exit(1);
}

console.info(`Loaded ${jsonFile}.`);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const lines = rl[Symbol.asyncIterator]();
let inputClosed = false;
rl.once('close', () => {
    inputClosed = true;
});

/**
 * Ask a question in the interactive terminal.
 * @param {string} prompt - Text to display before reading input.
 * @returns {Promise<string | null>} User response, or null on end of input.
 */
async function ask(prompt) {
    if (inputClosed) {
        process.stdout.write(prompt);
    } else {
        rl.setPrompt(prompt);
        rl.prompt();
    }
    const { value, done } = await lines.next();
    return done ? null : value;
}

/**
 * Find values matching a regex and keep the captured matching text.
 * @param {string} source - User-entered regular expression.
 * @returns {SearchMatch[]} Matches ordered by use count.
 */
function findMatches(source) {
    const expression = new RegExp(source, 'i');
    /** @type {SearchMatch[]} */
    const matches = tagInfoExport.data.flatMap(entry => {
        if (typeof entry?.value !== 'string' || typeof entry?.count !== 'number') {
            return [];
        }
        const result = expression.exec(entry.value);
        if (!result) {
            return [];
        }
        const pre = entry.value.slice(0, result.index);
        const match = result[0];
        const post = entry.value.slice(result.index + match.length);
        return [{ entry, pre, match, post }];
    });
    return matches.sort((left, right) => right.entry.count - left.entry.count);
}

/**
 * Print a page of matched values.
 * @param {SearchMatch[]} matches - Matches to display.
 * @returns {Promise<void>} Resolves when output completes.
 */
async function printMatches(matches) {
    for (let index = 0; index < matches.length; index++) {
        const item = matches[index];
        console.info(`Matched (count: ${item.entry.count}): ${item.pre}${styleText('blue', item.match)}${item.post}`);

        if ((index + 1) % pageWidth === 0 && index + 1 < matches.length) {
            const response = await ask('Continue? ');
            if (response === null || !/^y/i.test(response)) {
                break;
            }
        }
    }
}

/** Run the interactive search until input ends. */
async function runInteractiveSearch() {
    while (true) {
        const source = await ask('regex search> ');
        if (source === null) {
            return;
        }
        if (/^\s*$/.test(source)) {
            console.info('Send SIGINT (Ctrl+C) to exit.');
            continue;
        }

        /** @type {SearchMatch[]} */
        let matches;
        try {
            matches = findMatches(source);
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            console.error(styleText('red', `Your regular expression did not compile: ${message}`));
            continue;
        }

        if (matches.length === 0) {
            console.info(`Did not match any value with regular expression: ${source}`);
            continue;
        }

        const totalInUse = matches.reduce((total, item) => total + item.entry.count, 0);
        const useSummary = matches.length === 1 ? '' : `, total in use: ${totalInUse}`;
        console.info(styleText('green', `Matched ${matches.length} different value${matches.length === 1 ? '' : 's'}${useSummary}`));

        if (matches.length < pageWidth) {
            await printMatches(matches);
        } else {
            const printValues = await ask('Print values? (y/n) ');
            if (printValues === null) {
                return;
            }
            if (/^y/i.test(printValues)) {
                await printMatches(matches);
            }
        }
    }
}

try {
    await runInteractiveSearch();
} finally {
    rl.close();
}
