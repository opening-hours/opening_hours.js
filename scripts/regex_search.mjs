#!/usr/bin/env node

/*
 * SPDX-FileCopyrightText: © 2015 Robin Schneider <ypid@riseup.net>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import fs from 'node:fs';
import readline from 'node:readline';
import { styleText } from 'node:util';

/**
 * @typedef {object} Match
 * @property {number} count - Usage count of the value.
 * @property {string[]} matchResult - Regex groups: before, match, after.
 */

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

try {
    await runInteractiveSearch();
} finally {
    rl.close();
}

/** Run the interactive search until input is blank or ends. */
async function runInteractiveSearch() {
    while (true) {
        const regexInput = await ask('regex search> ');
        if (regexInput === null) {
            console.log('\n\nBye');
            return;
        }
        if (regexInput.trim() === '') {
            return;
        }

        /** @type {RegExp | false} */
        let userRegex = false;
        try {
            userRegex = new RegExp('^(.*?)(' + regexInput + ')(.*)$', 'i');
        } catch (error) {
            console.log('Your regular expression did not compile: ' + error);
        }

        if (userRegex !== false) {
            /** @type {Match[]} */
            let matches = [];
            for (const entry of tagInfoExport.data) {
                const matchResult = entry.value.match(userRegex);
                if (matchResult)
                    matches.push({ count: entry.count, matchResult });
            }

            if (matches.length === 0) {
                console.log('Did not match any value with regular expression: ' + regexInput)
            } else {
                matches = matches.sort(compareByUsageCount);
                let totalInUse = 0;
                for (const match of matches) {
                    totalInUse += match.count;
                }

                console.log(styleText('green', 'Matched ') + matches.length + ' different value' + (matches.length === 1 ? '' : 's')
                    + (matches.length !== 1 ? ', total in use ' + totalInUse : '') + '.');
                if (matches.length < pageWidth) {
                    printMatches(matches);
                } else {
                    const answer = await ask('Print values? ');
                    if (answer !== null && answer.match(/^y/i))
                        printMatches(matches);
                }
            }
        }
        console.log();
    }
}

/**
 * Print the matched tag values.
 * @param {Match[]} matches - Matches to print.
 */
function printMatches(matches) {
    for (const { count, matchResult } of matches) {
        console.log('Matched (count: '+ count +'): ' + matchResult[1] + styleText('blue', matchResult[2]) + matchResult[3]);
    }
}

/**
 * Sort matches by usage count in descending order.
 * @param {Match} left - First match to compare.
 * @param {Match} right - Second match to compare.
 * @returns {number} Sort order for the two matches.
 */
function compareByUsageCount(left, right) {
    return right.count - left.count;
}
