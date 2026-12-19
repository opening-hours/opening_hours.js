// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';
import { convertCSVToInternalFormat } from '../../scripts/generate-holiday-definitions.mjs';
import { de } from '../../src/holidays/generated-openholidays.mjs';

const { default: opening_hours } = await import('../../build/opening_hours.esm.mjs');
const xa = { address: { country_code: 'xa' } };

test('school-holiday conversion keeps the year window and cross-year boundary', () => {
    const rows = [
        { Name: 'EN Before', StartDate: '2023-12-20', EndDate: '2023-12-31' },
        { Name: 'EN Boundary', StartDate: '2023-12-20', EndDate: '2024-01-05' },
        { Name: 'EN First', StartDate: '2024-03-01', EndDate: '2024-03-02' },
        { Name: 'EN Last', StartDate: '2029-12-20', EndDate: '2030-01-05' },
        { Name: 'EN After', StartDate: '2030-01-01', EndDate: '2030-01-02' },
    ];
    const holidays = convertCSVToInternalFormat(rows, 'test', [2024, 2029])._countrywide.SH;

    assert.deepEqual(holidays.map(holiday => holiday.name), ['Boundary', 'First', 'Last']);
    assert.deepEqual(holidays.find(holiday => holiday.name === 'Boundary')[2023], [12, 20, 1, 5]);
    assert.deepEqual(holidays.find(holiday => holiday.name === 'Last')[2029], [12, 20, 1, 5]);
});

test('production bundle resolves generated state school holidays', () => {
    const cases = de['Baden-Württemberg'].SH.flatMap(holiday => Object.entries(holiday)
        .filter(([year]) => /^\d{4}$/.test(year))
        .map(([year, dates]) => ({ holiday, year: Number(year), dates }))
    ).sort((left, right) => left.year - right.year);

    assert.ok(cases.length > 0);
    const { holiday, year, dates } = cases[0];
    const value = new opening_hours('SH', {
        address: { country_code: 'de', state: 'Baden-Württemberg' },
    });
    const date = new Date(year, dates[0] - 1, dates[1], 12);

    assert.equal(value.getState(date), true);
    assert.equal(value.getComment(date), holiday.name);
});

test('public API evaluates stable synthetic school holidays', () => {
    const value = new opening_hours('SH', xa);

    assert.equal(value.getState(new Date(2050, 0, 5, 12)), true);
    assert.equal(value.getComment(new Date(2050, 0, 5, 12)), 'Winter');
    assert.equal(value.getState(new Date(2050, 0, 6, 12)), false);
    assert.equal(value.getState(new Date(2050, 2, 20, 12)), true);
    assert.equal(value.getState(new Date(2050, 2, 21, 12)), false);
});

function assertError(evaluate, expected, unexpected = []) {
    assert.throws(evaluate, error => typeof error === 'string'
        && expected.every(part => error.includes(part))
        && unexpected.every(part => !error.includes(part)));
}

test('missing calendar data names its source and configured location', () => {
    const cases = [
        ['SH', { country_code: 'us', state: 'Indiana' },
            ['opening-hours/opening_hours.js/blob/HEAD/src/holidays/README.md', 'for country us and state Indiana.']],
        ['PH', { country_code: 'xx' },
            ['opening-hours/opening_hours.js/blob/HEAD/src/holidays/README.md', 'for country xx.']],
        ['SH', { country_code: 'xx', state: 'Example' },
            ['for country xx and state Example.']],
        ['PH', { country_code: 'ad', state: 'Andorra la Vella' },
            ['for country ad and state Andorra la Vella.']],
        ['SH', { country_code: 'de' }, ['for country de.']],
    ];
    for (const [type, address, expected] of cases) {
        assertError(
            () => new opening_hours(type, { address }),
            [...expected, 'See https://'],
            ['undefined', 'submit a pull request'],
        );
    }
});

test('missing calendar data explains bundled and upstream updates', () => {
    assertError(
        () => new opening_hours('SH', xa).getState(new Date(2052, 4, 1, 12)),
        [
            'needed to evaluate 2052',
            'See https://',
        ],
    );
});

test('missing calendar data is localized', () => {
    for (const [locale, location] of [['de', 'für us'], ['fr', 'pour le pays us']]) {
        assertError(
            () => new opening_hours('SH', { address: { country_code: 'us' } }, { locale }),
            [location, 'https://github.com/opening-hours/opening_hours.js/blob/HEAD/src/holidays/README.md'],
            ['undefined'],
        );
    }
});

test('missing country codes include placeholder values', () => {
    const addresses = [{}, { country_code: 'none', state: 'None' }, { country_code: 'null', state: 'null' }];
    for (const type of ['PH', 'SH']) {
        for (const address of addresses) {
            assertError(() => new opening_hours(type, { address }), ['Country code missing']);
        }
    }
});

test('public API combines synthetic school holidays with other selectors', () => {
    const value = new opening_hours('SH Mo-We; 2050 Jun 21 off', xa);
    const start = new Date(2050, 5, 19, 0);
    const end = new Date(2050, 5, 25, 0);

    assert.equal(value.getOpenDuration(start, end)[0], 24 * 60 * 60 * 1000);
    assert.equal(value.getState(new Date(2050, 5, 21, 12)), false);
    assert.equal(value.getState(new Date(2050, 5, 22, 12)), true);
});
