// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';

import { getSchoolHolidayState } from '../../src/holidays/school-holiday-state.mjs';

test('school holiday year lookup prefers the year and falls back to default', () => {
    const holiday = {
        name: 'Break',
        default: [1, 2, 1, 5],
        2026: [2, 3, 2, 6],
    };
    assert.deepEqual(getSchoolHolidayState([holiday], new Date(2026, 1, 3, 12)), {
        isHoliday: true,
        name: 'Break',
        next: new Date(2026, 1, 7),
    });
    assert.deepEqual(getSchoolHolidayState([holiday], new Date(2027, 0, 2, 12)), {
        isHoliday: true,
        name: 'Break',
        next: new Date(2027, 0, 6),
    });
    assert.equal(getSchoolHolidayState([{ name: 'Missing' }], new Date(2027, 0, 2, 12)), undefined);
});

test('school holiday year lookup rejects malformed values instead of using the default', () => {
    for (const invalid of ['nope', null, [1, 2], [1, 2, 1, '5']]) {
        assert.throws(
            () => getSchoolHolidayState(
                [{ name: 'Invalid', default: [1, 2, 1, 5], 2026: invalid }],
                new Date(2026, 0, 1, 12)
            ),
            /Invalid school holiday definition/
        );
    }
});

test('school holiday ranges are matched in month and day order', () => {
    const holidays = [
        { name: 'Summer', 2026: [7, 1, 8, 4] },
        { name: 'Winter', 2026: [1, 20, 1, 24, 2, 1, 2, 5] },
    ];

    assert.deepEqual(getSchoolHolidayState(holidays, new Date(2026, 0, 19, 12)), {
        isHoliday: false,
        next: new Date(2026, 0, 20),
    });
    assert.equal(getSchoolHolidayState(holidays, new Date(2026, 0, 20, 12))?.name, 'Winter');
    assert.deepEqual(getSchoolHolidayState(holidays, new Date(2026, 0, 25, 12)), {
        isHoliday: false,
        next: new Date(2026, 1, 1),
    });
});

test('school holiday matching is independent of production calendar years', () => {
    const holidays = [
        { name: 'Winter', 2011: [12, 20, 1, 5] },
        { name: 'Spring', 2012: [4, 2, 4, 13], 2013: [3, 25, 4, 5] },
        { name: 'Split break', 2012: [2, 1, 2, 2, 2, 10, 2, 12] },
    ];

    assert.deepEqual(getSchoolHolidayState(holidays, new Date(2012, 0, 5, 12)), {
        isHoliday: true,
        name: 'Winter',
        next: new Date(2012, 0, 6),
    });
    assert.deepEqual(getSchoolHolidayState(holidays, new Date(2012, 0, 6, 12)), {
        isHoliday: false,
        next: new Date(2012, 1, 1),
    });
    assert.equal(getSchoolHolidayState(holidays, new Date(2012, 1, 2, 12))?.name, 'Split break');
    assert.equal(getSchoolHolidayState(holidays, new Date(2012, 3, 13, 12))?.name, 'Spring');
    assert.deepEqual(getSchoolHolidayState(holidays, new Date(2012, 3, 14, 12)), {
        isHoliday: false,
        next: new Date(2013, 2, 25),
    });
});
