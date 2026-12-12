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
