// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';

import { getPublicHolidayState } from '../../src/holidays/public-holiday-state.mjs';
import { getPublicHolidaysForYear } from '../../src/holidays/public-holiday-resolution.mjs';

function createResolver(holidaysByYear) {
    return function(year) {
        return holidaysByYear[year] ?? [];
    };
}

function assertNextHoliday(start, expectedDate, expectedName, resolver) {
    let date = start;
    for (let steps = 0; steps < 2000; steps++) {
        const state = getPublicHolidayState(date, 0, resolver);
        if (state.isHoliday) {
            assert.deepEqual(date, expectedDate);
            assert.equal(state.name, expectedName);
            return;
        }
        assert.ok(state.next > date, 'the next evaluation must advance');
        assert.ok(state.next <= expectedDate, 'the next evaluation must not skip the holiday');
        date = state.next;
    }
    assert.fail('the holiday was not reached');
}

test('public holiday state selects holidays and the next transition', () => {
    const resolver = createResolver({
        2026: [[new Date(2026, 3, 10), 'Spring holiday']],
    });

    assert.deepEqual(getPublicHolidayState(new Date(2026, 3, 9, 12), 0, resolver), {
        isHoliday: false,
        next: new Date(2026, 3, 10),
    });
    assert.deepEqual(getPublicHolidayState(new Date(2026, 3, 10, 12), 0, resolver), {
        isHoliday: true,
        name: 'Spring holiday',
        next: new Date(2026, 3, 11),
    });
});

test('public holiday state re-evaluates when holidays are several years apart', () => {
    const resolver = createResolver({
        2026: [[new Date(2026, 3, 10), 'Spring holiday']],
        2029: [[new Date(2029, 3, 10), 'Later holiday']],
    });

    assertNextHoliday(new Date(2026, 3, 11, 12), new Date(2029, 3, 10), 'Later holiday', resolver);
});

test('public holiday state compares overlapping nominal years', () => {
    const holidays = [
        { name: 'Year end', fixed_date: [12, 31], substitute_rule: 'if thursday then next monday' },
        { name: 'New year', fixed_date: [1, 1] },
    ];
    const resolver = offset => year => getPublicHolidaysForYear(holidays, year, offset);

    assert.deepEqual(getPublicHolidayState(new Date(2027, 0, 2, 12), 1, resolver(1)), {
        isHoliday: true,
        name: 'Day after New year',
        next: new Date(2027, 0, 3),
    });
    assert.deepEqual(getPublicHolidayState(new Date(2027, 0, 4, 12), 0, resolver(0)), {
        isHoliday: true,
        name: 'Year end',
        next: new Date(2027, 0, 5),
    });
    assert.deepEqual(getPublicHolidayState(new Date(2026, 11, 30, 12), -2, resolver(-2)), {
        isHoliday: true,
        name: '2 days before New year',
        next: new Date(2026, 11, 31),
    });
});

test('public holiday state finds holidays shifted across a year by three weeks', () => {
    const holidays = [
        {
            name: 'Late holiday',
            year: 2026,
            fixed_date: [12, 31],
            shift_rule: 'if thursday then next thursday',
            substitute_rule: 'if thursday then next thursday',
        },
        {
            name: 'Early holiday',
            year: 2028,
            fixed_date: [1, 1],
            shift_rule: 'if saturday then previous saturday',
            substitute_rule: 'if saturday then previous saturday',
        },
    ];
    const resolver = offset => year => getPublicHolidaysForYear(holidays, year, offset);

    for (const [date, offset, expected] of [
        [new Date(2027, 0, 20, 12), 7, { isHoliday: false, next: new Date(2027, 0, 21) }],
        [new Date(2027, 0, 21, 12), 7, {
            isHoliday: true, name: '7 days after Late holiday', next: new Date(2027, 0, 22),
        }],
        [new Date(2027, 11, 10, 12), -7, { isHoliday: false, next: new Date(2027, 11, 11) }],
        [new Date(2027, 11, 11, 12), -7, {
            isHoliday: true, name: '7 days before Early holiday', next: new Date(2027, 11, 12),
        }],
    ]) {
        assert.deepEqual(getPublicHolidayState(date, offset, resolver(offset)), expected);
    }
});

test('public holiday state rechecks before a holiday shifted from a later year', () => {
    const resolver = createResolver({
        2027: [[new Date(2028, 0, 3), 'Late holiday']],
        2028: [[new Date(2027, 11, 20), 'Early holiday']],
    });

    assertNextHoliday(new Date(2026, 6, 1), new Date(2027, 11, 20), 'Early holiday', resolver);
});

test('public holiday state handles offset holidays across year boundaries', () => {
    const resolver = createResolver({
        2025: [[new Date(2026, 0, 1), 'Year-end holiday']],
        2026: [
            [new Date(2025, 11, 31), 'New Year holiday'],
            [new Date(2027, 0, 1), 'First year-end holiday'],
            [new Date(2027, 0, 2), 'Second year-end holiday'],
        ],
        2027: [
            [new Date(2026, 11, 30), 'First New Year holiday'],
            [new Date(2026, 11, 31), 'Second New Year holiday'],
        ],
    });

    for (const [date, offset, name, next] of [
        [new Date(2026, 0, 1, 12), 1, 'Day after Year-end holiday', new Date(2026, 0, 2)],
        [new Date(2027, 0, 1, 12), 2, '2 days after First year-end holiday', new Date(2027, 0, 2)],
        [new Date(2025, 11, 31, 12), -1, 'Day before New Year holiday', new Date(2026, 0, 1)],
        [new Date(2026, 11, 31, 12), -2, '2 days before Second New Year holiday', new Date(2027, 0, 1)],
    ]) {
        assert.deepEqual(getPublicHolidayState(date, offset, resolver), { isHoliday: true, name, next });
    }
});
