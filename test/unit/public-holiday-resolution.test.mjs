// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';

import {
    getPublicHolidaysForYear,
    PublicHolidayResolutionError,
} from '../../src/holidays/public-holiday-resolution.mjs';

function dateParts(date) {
    return [date.getFullYear(), date.getMonth(), date.getDate()];
}

function namedDateParts(holidays) {
    return holidays.map(([date, name]) => [...dateParts(date), name]);
}

test('public holiday resolution filters years and sorts with offsets', () => {
    const holidays = [
        { name: 'Late', fixed_date: [7, 1] },
        { name: 'Specific', fixed_date: [2, 1], year: 2026 },
        { name: 'Odd', fixed_date: [3, 1], years: 'odd' },
        { name: 'Early', fixed_date: [1, 1], years: 'even' },
    ];

    assert.deepEqual(namedDateParts(getPublicHolidaysForYear(holidays, 2026, 1)), [
        [2026, 0, 2, 'Early'],
        [2026, 1, 2, 'Specific'],
        [2026, 6, 2, 'Late'],
    ]);
    assert.deepEqual(namedDateParts(getPublicHolidaysForYear(holidays, 2027, 0)), [
        [2027, 2, 1, 'Odd'],
        [2027, 6, 1, 'Late'],
    ]);
});

test('public holiday resolution supports movable dates and weekday filters', () => {
    const holidays = [
        {
            name: 'Easter Friday',
            variable_date: 'easter',
            offset: -2,
            only_weekdays: ['friday'],
        },
        {
            name: 'Excluded Easter Monday',
            variable_date: 'easter',
            offset: 1,
            except_weekdays: ['monday'],
        },
    ];

    assert.deepEqual(namedDateParts(getPublicHolidaysForYear(holidays, 2026, 0)), [
        [2026, 3, 3, 'Easter Friday'],
    ]);
});

test('public holiday resolution preserves shift collisions and adds substitutes', () => {
    const holidays = [
        {
            name: 'Weekend holiday',
            fixed_date: [1, 4],
            shift_rule: 'if saturday then next monday',
            substitute_rule: 'if saturday then next monday',
            substitute_name: 'Weekend substitute',
        },
        { name: 'Existing Monday holiday', fixed_date: [1, 6] },
    ];

    assert.deepEqual(namedDateParts(getPublicHolidaysForYear(holidays, 2025, 0)), [
        [2025, 0, 4, 'Weekend holiday'],
        [2025, 0, 6, 'Existing Monday holiday'],
        [2025, 0, 6, 'Weekend substitute'],
    ]);
});

test('public holiday resolution reports neutral failures', () => {
    assert.throws(
        () => getPublicHolidaysForYear([{ name: 'Unknown', variable_date: 'unknown' }], 2026, 0),
        error => error instanceof PublicHolidayResolutionError
            && error.code === 'missing-movable-event'
            && error.details.eventName === 'unknown'
    );
    assert.throws(
        () => getPublicHolidaysForYear([{ name: 'Outside', variable_date: 'easter', offset: -400 }], 2026, 0),
        error => error instanceof PublicHolidayResolutionError
            && error.code === 'movable-event-outside-year'
            && error.details.offset === -400
    );
});
