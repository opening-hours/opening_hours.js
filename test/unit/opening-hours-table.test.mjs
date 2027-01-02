// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import i18next from 'i18next';

process.env.TZ = 'Europe/Berlin';
const { default: opening_hours } = await import('../../build/opening_hours.esm.mjs');

// The browser scripts are ES modules inside a CommonJS package.
const site = new URL('../../site/js/', import.meta.url).href;
const hooks = registerHooks({
    load(url, context, nextLoad) {
        return nextLoad(url, url.startsWith(site) ? { ...context, format: 'module' } : context);
    },
});
const { OpeningHoursTable } = await import('../../site/js/opening_hours_table.js');
const { resources } = await import('../../site/js/i18n-resources.js');
hooks.deregister();
await i18next.init({ lng: 'en', resources });

function week(value, date) {
    const oh = new opening_hours(value);
    const html = OpeningHoursTable.drawTableAndComments(oh, oh.getIterator(date), date);
    return html.split('</tr>').slice(1, -1); // Skip the time scale.
}

// Express widths in minutes on the 24-hour clock scale.
function widths(row) {
    return Array.from(row.matchAll(/width:([^%]+)%/g), match => Math.round(Number(match[1]) * 1440 / 100));
}

test('a short Sunday ends before the next opening on Monday', () => {
    const [sunday] = week('00:00-00:30', new Date(2019, 2, 31, 12));
    assert.deepEqual(widths(sunday), [30, 1410]);
    assert.match(sunday, /open from 00:00 to 00:30<\/td>/);
});

test('a long Sunday includes the last hour even for a single date', () => {
    for (const date of [new Date(2019, 9, 27, 12), new Date(2019, 9, 27, 23, 45)]) {
        const [sunday] = week('2019 Oct 27 23:00-23:30', date);
        assert.deepEqual(widths(sunday), [1380, 30, 30]);
        assert.match(sunday, /open from 23:00 to 23:30/);
        assert.match(sunday, /closed: 23:30 - 24:00/);
    }
});

test('the next change a week later still ends the row at midnight', () => {
    const [sunday] = week('Su 09:00-18:00', new Date(2026, 0, 4, 12));
    assert.deepEqual(widths(sunday), [540, 540, 360]);
    assert.match(sunday, /closed: 18:00 - 24:00/);
});

test('skipping midnight leaves the first hour blank and later days aligned', t => {
    const previousTimezone = process.env.TZ;
    t.after(() => { process.env.TZ = previousTimezone; });
    process.env.TZ = 'America/Havana';
    const [sunday, monday] = week('01:00-02:00', new Date(2024, 2, 10, 12));
    assert.deepEqual(widths(sunday), [60, 60, 1320]);
    assert.match(sunday, /aria-hidden="true"/);
    assert.match(sunday, /open: 01:00 - 02:00/);
    assert.deepEqual(widths(monday), [60, 60, 1320]);
    assert.match(monday, /closed: 00:00 - 01:00/);
});

test('relative dates use local days and countdowns use elapsed time', () => {
    const spring = new Date(2019, 2, 31);
    const midnight = new Date(2019, 3, 1);
    assert.match(OpeningHoursTable.formatDate(spring, midnight, true), /^tomorrow, 1 April, in 23 hours/);
    assert.match(OpeningHoursTable.formatDate(spring, midnight, false), /^today, 1 April,/);
    const autumn = new Date(2019, 9, 27);
    assert.match(OpeningHoursTable.formatDate(autumn, new Date(2019, 9, 27, 23), true), /^today, 27 October, in 24 hours/);
});
