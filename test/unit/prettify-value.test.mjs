// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import test from 'node:test';
import assert from 'node:assert/strict';
import opening_hours from '../../build/opening_hours.esm.mjs';

test('prettifyValue translates off and closed into Polish without changing comments', () => {
    for (const state of ['off', 'closed']) {
        const hours = new opening_hours(`${state} "closed for repairs"`);
        assert.equal(hours.prettifyValue({ conf: { locale: 'pl' } }), 'zamknięte "closed for repairs"', state);
    }
});

test('prettifyValue keeps a year behind the dates if it would not apply to all of them in front (#159)', () => {
    const values = {
        'Jan 12-Feb 27 Tu-Fr 09:00-16:00 2036': 'Jan 12-Feb 27 2036 Tu-Fr 09:00-16:00',
        'Jan 12-Feb 27,Nov 01-11 Tu-Fr 09:00-16:00 2036': 'Jan 12-Feb 27,Nov 01-11 2036 Tu-Fr 09:00-16:00',
        'Jan 12-27,Nov 01-11 10:00-12:00 2036': 'Jan 12-27,Nov 01-11 2036 10:00-12:00',
        'Dec 20-Jan 05 10:00-12:00 2036': 'Dec 20-Jan 05 2036 10:00-12:00',
        'easter,Dec 24 10:00-12:00 2036': 'easter,Dec 24 2036 10:00-12:00',
        'Jan 12+ 10:00-12:00 2036': 'Jan 12+ 2036 10:00-12:00',
    };
    const from = new Date(2034, 0, 1);
    const to = new Date(2039, 0, 1);

    for (const [value, expected] of Object.entries(values)) {
        const prettified = new opening_hours(value).prettifyValue();
        assert.equal(prettified, expected);
        assert.equal(new opening_hours(prettified).prettifyValue(), expected, 'stable');
        assert.deepEqual(
            new opening_hours(prettified).getOpenIntervals(from, to),
            new opening_hours(value).getOpenIntervals(from, to),
            value
        );
    }
});

test('prettifyValue still moves a year to the front if it applies to the whole month selector', () => {
    const values = {
        'Jan 12-27 10:00-12:00 2036': '2036 Jan 12-27 10:00-12:00',
        'Jan 12,20 10:00-12:00 2036': '2036 Jan 12,20 10:00-12:00',
        'easter +1 day 10:00-12:00 2036': '2036 easter +1 day 10:00-12:00',
        'Jan-Mar,Nov 10:00-12:00 2036': '2036 Jan-Mar,Nov 10:00-12:00',
        'Jan 12-Feb 27 10:00-12:00 2036-2037': '2036-2037 Jan 12-Feb 27 10:00-12:00',
    };
    for (const [value, expected] of Object.entries(values))
        assert.equal(new opening_hours(value).prettifyValue(), expected);
});

test('prettifyValue keeps the space between a month and a weekday after a year', () => {
    const values = [
        '2026 Jun 01-2026 Oct Sa[-1]: 07:00-20:00',
        '2026 easter-2026 Oct Sa[-1]: 10:00-12:00',
        'Jun 01-Oct Sa[-1]: 07:00-20:00',
    ];
    const from = new Date(2026, 0, 1);
    const to = new Date(2027, 0, 1);

    for (const value of values) {
        const prettified = new opening_hours(value).prettifyValue();
        assert.equal(prettified, value);
        assert.deepEqual(
            new opening_hours(prettified).getOpenIntervals(from, to),
            new opening_hours(value).getOpenIntervals(from, to),
            value
        );
    }
});
