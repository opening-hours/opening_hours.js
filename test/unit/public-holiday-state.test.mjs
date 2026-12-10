// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';

import { getPublicHolidayState } from '../../src/holidays/public-holiday-state.mjs';

function createResolver(holidaysByYear) {
    return function(year) {
        return holidaysByYear[year] ?? [];
    };
}

test('public holiday state selects holidays and the next transition', () => {
    const resolver = createResolver({
        2026: [[new Date(2026, 3, 10), 'Spring holiday']],
    });

    assert.deepEqual(getPublicHolidayState(new Date(2026, 3, 9, 12), [0, 0], resolver), {
        isHoliday: false,
        next: new Date(2026, 3, 10),
    });
    assert.deepEqual(getPublicHolidayState(new Date(2026, 3, 10, 12), [0, 0], resolver), {
        isHoliday: true,
        name: 'Spring holiday',
        next: new Date(2026, 3, 11),
    });
    assert.deepEqual(getPublicHolidayState(new Date(2026, 3, 11, 12), [0, 0], resolver), {
        isHoliday: false,
        next: new Date(2027, 3, 10),
    });
});

test('public holiday state handles day-after holidays from the previous year', () => {
    const resolver = createResolver({
        2025: [[new Date(2026, 0, 1), 'Year-end holiday']],
        2026: [[new Date(2026, 4, 2), 'May holiday']],
    });

    assert.deepEqual(getPublicHolidayState(new Date(2026, 0, 1, 12), [1, 1], resolver), {
        isHoliday: true,
        name: 'Day after Year-end holiday',
        next: new Date(2026, 0, 2),
    });
});

test('public holiday state handles day-before holidays from the next year', () => {
    const resolver = createResolver({
        2025: [[new Date(2025, 4, 1), 'May holiday']],
        2026: [[new Date(2025, 11, 31), 'New Year holiday']],
    });

    assert.deepEqual(getPublicHolidayState(new Date(2025, 11, 31, 12), [-1, 1], resolver), {
        isHoliday: true,
        name: 'Day before New Year holiday',
        next: new Date(2026, 0, 1),
    });
});
