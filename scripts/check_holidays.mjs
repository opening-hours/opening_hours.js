#!/usr/bin/env node

/*
 * SPDX-FileCopyrightText: © opening_hours.js contributors
 * SPDX-License-Identifier: LGPL-3.0-only
 *
 * Smoke-test public holidays (PH) for every cached Nominatim location.
 * Checking the current and next year catches missing annual data early.
 * This does not verify that the returned holiday dates are correct.
 */

import { readFileSync, readdirSync } from 'node:fs';
import OpeningHours from 'opening_hours';
import YAML from 'yaml';

const CACHE_DIR = new URL('../src/holidays/nominatim_cache/', import.meta.url);
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [CURRENT_YEAR, CURRENT_YEAR + 1];

/**
 * Return all cached Nominatim files in a stable order.
 * @returns {string[]} Cache filenames.
 */
function findCacheFiles() {
    return readdirSync(CACHE_DIR)
        .filter((file) => file.endsWith('.yaml'))
        .sort();
}

/**
 * Load one Nominatim cache file and create the holiday evaluator.
 * @param {string} cacheFile - Name of the Nominatim cache file.
 * @returns {import('opening_hours').opening_hours} Holiday evaluator.
 */
function loadLocation(cacheFile) {
    const yaml = readFileSync(new URL(cacheFile, CACHE_DIR), 'utf8');
    const nominatimData = YAML.parse(yaml);
    return new OpeningHours('PH', nominatimData);
}

/**
 * Check one location for one year.
 * @param {string} location - Location name.
 * @param {import('opening_hours').opening_hours} openingHours - Holiday evaluator.
 * @param {number} year - Year to check.
 * @returns {string | undefined} Failure message, if the check failed.
 */
function checkYear(location, openingHours, year) {
    try {
        const intervals = openingHours.getOpenIntervals(
            new Date(year, 0, 1),
            new Date(year + 1, 0, 1),
        );

        if (intervals.length === 0) {
            return `${location} (${year}): No public holidays found.`;
        }
    } catch (error) {
        return `${location} (${year}): ${String(error)}`;
    }
}

/**
 * Check one cached location for every configured year.
 * @param {string} cacheFile - Name of the Nominatim cache file.
 * @returns {string[]} Failure messages.
 */
function checkLocation(cacheFile) {
    const location = cacheFile.slice(0, -5);
    let openingHours;

    try {
        openingHours = loadLocation(cacheFile);
    } catch (error) {
        return [`${location}: ${String(error)}`];
    }

    const failures = [];
    for (const year of YEARS) {
        const failure = checkYear(location, openingHours, year);
        if (failure) {
            failures.push(failure);
        }
    }
    return failures;
}

/**
 * Print the check result and set the exit code.
 * @param {number} locationCount - Number of checked cache files.
 * @param {string[]} failures - Failure messages.
 */
function reportResult(locationCount, failures) {
    const checkedYears = YEARS.join(' and ');

    if (locationCount === 0) {
        console.error('ERROR: No Nominatim cache fixtures found.');
        process.exitCode = 1;
        return;
    }

    if (failures.length > 0) {
        console.error(`ERROR: Public holiday check failed for ${checkedYears} (${failures.length} failures):`);
        for (const failure of failures) {
            console.error(`  - ${failure}`);
        }
        process.exitCode = 1;
        return;
    }

    console.log(`OK: Public holidays found for ${locationCount} locations in ${checkedYears}.`);
}

/**
 * Find cached locations, check their holidays, and report the result.
 */
function main() {
    const cacheFiles = findCacheFiles();
    const failures = cacheFiles.flatMap(checkLocation);
    reportResult(cacheFiles.length, failures);
}

main();
