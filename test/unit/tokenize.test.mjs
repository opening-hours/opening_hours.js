// SPDX-License-Identifier: LGPL-3.0-only
// SPDX-FileCopyrightText: © opening_hours.js contributors

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'yaml';

import opening_hours from '../../build/opening_hours.esm.mjs';
import { createCorrectionLookup } from '../../src/word-error-correction.mjs';

test('correction lookup prefers literals over overlapping regex rules', () => {
    const lookup = createCorrectionLookup({
        literal: { literal_warning: { weekend: 'Sa,Su', 'a.m.': 'am' } },
        regex: { regex_warning: { '(?:weekend|workday)': 'Mo-Fr', 'workdays?': 'off' } },
        ambiguous: {},
    });

    assert.equal(lookup.findWord('WEEKEND')?.comment, 'literal_warning');
    assert.equal(lookup.findWord('workday')?.replacement, 'Mo-Fr');
    assert.equal(lookup.findWord('A.M.')?.replacement, 'am');
    assert.equal(lookup.findWord('axmy'), undefined);
});

test('phrase corrections prefer the longest consumed expression and literal ties', () => {
    const lookup = createCorrectionLookup({
        literal: { literal_warning: { 'every day off': 'off', 'all day': '24/7', 'every day': 'Mo-Su' } },
        regex: { regex_warning: { '(?:(?:every day))': 'Mo-Fr', 'all day long': 'open', 'weekends?': 'Sa,Su' } },
        ambiguous: {},
    });

    assert.equal(lookup.findPhrase('every day off 09:00-17:00')?.match[1], 'every day off');
    assert.equal(lookup.findPhrase('all day long')?.correction.replacement, 'open');
    assert.equal(lookup.findPhrase('every day')?.correction.comment, 'literal_warning');
    assert.equal(lookup.findPhrase('every daytime'), undefined);
    assert.equal(lookup.findPhrase('weekend'), undefined);
    assert.equal(lookup.findWord('weekend')?.replacement, 'Sa,Su');
});

test('correction data preserves literal spellings and regex rules at runtime', () => {
    const manual = yaml.parse(readFileSync(new URL('../../src/locales/word_error_correction_manual.yaml', import.meta.url), 'utf8'));
    const runtime = yaml.parse(readFileSync(new URL('../../src/locales/word_error_correction.yaml', import.meta.url), 'utf8'));

    assert.deepEqual(Object.keys(manual).filter(section => section !== 'ambiguous'), ['literal', 'regex']);
    for (const section of ['literal', 'regex']) {
        assert.deepEqual(runtime[section], manual[section]);
    }
    const lookup = createCorrectionLookup(runtime);
    for (const [category, entries] of Object.entries(runtime.literal)) {
        for (const [literal, replacement] of Object.entries(entries)) {
            assert.equal(lookup.findWord(literal)?.replacement, replacement);
            assert.equal(lookup.findWord(literal)?.comment, category);
        }
    }
    for (const entries of Object.values(runtime.regex)) {
        for (const pattern of Object.keys(entries)) {
            assert.doesNotThrow(() => new RegExp('^' + pattern + '$', 'iu'));
        }
    }
    assert.equal(lookup.findWord('a.m')?.replacement, 'am');
    assert.equal(lookup.findWord('a.m.')?.replacement, 'am');
    assert.equal(lookup.findWord('p.m')?.replacement, 'pm');
    assert.equal(lookup.findWord('p.m.')?.replacement, 'pm');
    assert.equal(lookup.findWord('axmy'), undefined);
});

test('tokenizer preserves corrected-word output and warning positions', () => {
    const value = 'Mon';
    const hours = new opening_hours(value, null);

    assert.equal(hours.prettifyValue(), 'Mo');
    assert.deepEqual(hours.getStructuredWarnings().map(({ type, value, position }) => ({
        type,
        value,
        position,
    })), [
        { type: 'word_error_correction', value, position: 3 },
        { type: 'vague', value, position: 3 },
    ]);
});

test('expanded weekday and month rules retain every spelling', () => {
    const runtime = yaml.parse(readFileSync(new URL('../../src/locales/word_error_correction.yaml', import.meta.url), 'utf8'));
    const lookup = createCorrectionLookup(runtime);

    for (const [variants, expected] of [
        [['sunday', 'sundays', 'sonntag', 'sonntags', 'domenic', 'domenica', 'domenich', 'domeniche', 'zo', 'zon'], 'Su'],
        [['monday', 'mondays', 'montag', 'montags', 'lu', 'lun', 'luned', 'lunedì'], 'Mo'],
        [[
            'tue', 'tues', 'tuesday', 'tuesdays', 'di', 'die', 'dienstag', 'dienstags',
            'ma', 'mar', 'marted', 'martedì',
        ], 'Tu'],
        [[
            'wed', 'weds', 'wednesday', 'wednesdays', 'mi', 'mit', 'mittwoch', 'mittwochs',
            'wo', 'woe', 'me', 'mer', 'mercoled', 'mercoledì',
        ], 'We'],
        [[
            'thur', 'thurs', 'thursday', 'thursdays', 'do', 'don', 'donnerstag', 'donnerstags',
            'je', 'jeu', 'gioved', 'giovedì',
        ], 'Th'],
        [['friday', 'fridays', 'freitag', 'freitags', 've', 'ven', 'vr', 'vri', 'venerd', 'venerdì'], 'Fr'],
        [['saturday', 'saturdays', 'samstag', 'samstags', 'za', 'zat', 'sabat', 'sabato'], 'Sa'],
        [['mär', 'märz'], 'Mar'],
        [['jun', 'june', 'giugn', 'giugno'], 'Jun'],
        [['jul', 'july', 'lugli', 'luglio'], 'Jul'],
    ]) {
        for (const variant of variants) {
            assert.deepEqual(lookup.findWord(variant), {
                pattern: variant,
                replacement: expected,
                comment: 'please use English abbreviation ok for ko',
            }, variant);
        }
    }
});

test('tokenizer preserves phrase-correction output and warning positions', () => {
    const value = 'every day';
    const hours = new opening_hours(value, null);

    assert.equal(hours.prettifyValue(), 'Mo-Su');
    assert.deepEqual(hours.getStructuredWarnings().map(({ type, value, position }) => ({
        type,
        value,
        position,
    })), [
        { type: 'word_error_correction', value, position: 9 },
        { type: 'vague', value, position: 9 },
    ]);
});

test('expanded word rules retain every spelling', () => {
    const runtime = yaml.parse(readFileSync(new URL('../../src/locales/word_error_correction.yaml', import.meta.url), 'utf8'));
    const lookup = createCorrectionLookup(runtime);

    for (const [variants, expected] of [
        [['ruhetag', 'ruhetage'], 'off'],
        [['weekday', 'weekdays'], 'Mo-Fr'],
        [['werktag', 'werktags'], 'Mo-Sa'],
        [['weekend', 'weekends'], 'Sa,Su'],
        [['holiday', 'holidays'], 'PH'],
        [['schoolholiday', 'schoolholidays', 'ferien', 'schulferien'], 'SH'],
        [['öffnungszeit', 'öffnungszeit:', 'öffnungszeiten', 'öffnungszeiten:', '?'], ''],
        [['til', 'till'], '-'],
        [['nach_vereinbarung'], '"Nach Vereinbarung"'],
        [['nach_absprache'], '"Nach Absprache"'],
        [['sur_rdv'], '"Sur rendez-vous"'],
    ]) {
        for (const variant of variants) {
            const correction = lookup.findWord(variant);
            assert.equal(correction?.pattern, variant, variant);
            assert.equal(correction?.replacement, expected, variant);
        }
    }
});

test('parser accepts English ordinal suffixes in month days', () => {
    const suffixGroups = [
        ['st', [1, 21, 31]],
        ['nd', [2, 22]],
        ['rd', [3, 23]],
        ['th', [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 24, 25, 26, 27, 28, 29, 30]],
    ];

    for (const [suffix, days] of suffixGroups) {
        for (const day of days) {
            const value = `Mo-Su, PH 11:00-22:00 open; Dec ${day}${suffix} off`;
            const hours = new opening_hours(value, null);

            assert.equal(hours.prettifyValue(), `Mo-Su,PH 11:00-22:00 open; Dec ${String(day).padStart(2, '0')} off`, value);
        }
    }

    const uppercase = new opening_hours('Mo-Su, PH 11:00-22:00 open; Dec 25TH off', null);
    assert.equal(uppercase.prettifyValue(), 'Mo-Su,PH 11:00-22:00 open; Dec 25 off');
});

test('an ordinal month day followed by a colon limits opening hours to that date', () => {
    const hours = new opening_hours('Dec 25th: 09:00-17:00', null);

    assert.equal(hours.prettifyValue(), 'Dec 25: 09:00-17:00');
    assert.equal(hours.getState(new Date(2026, 11, 24, 12)), false, 'the previous day is closed');
    assert.equal(hours.getState(new Date(2026, 11, 25, 8, 59)), false, 'closed before opening');
    assert.equal(hours.getState(new Date(2026, 11, 25, 9)), true, 'open at the start time');
    assert.equal(hours.getState(new Date(2026, 11, 25, 17)), false, 'closed at the end time');
    assert.equal(hours.getState(new Date(2026, 11, 26, 12)), false, 'the following day is closed');
});

test('parser accepts English ordinal suffixes in month day ranges', () => {
    for (const range of ['Dec 21st-25th', 'Dec 21st-25', 'Dec 21-25th']) {
        const hours = new opening_hours(`24/7; ${range} off`, null);

        assert.equal(hours.prettifyValue(), '24/7; Dec 21-25 off', range);
        for (const [day, expected] of [[20, true], [21, false], [23, false], [25, false], [26, true]]) {
            assert.equal(hours.getState(new Date(2026, 11, day, 12)), expected, `${range}: Dec ${day}`);
        }
    }
});

test('ordinal month days work in lists and across months', () => {
    for (const [value, expected] of [
        ['Dec 21,25th off', 'Dec 21,25 off'],
        ['Dec 21st,25th off', 'Dec 21,25 off'],
        ['Dec 31st-Jan 2nd off', 'Dec 31-Jan 02 off'],
    ]) {
        assert.equal(new opening_hours(value, null).prettifyValue(), expected, value);
    }
});

test('parser rejects invalid English ordinal suffixes in month days', () => {
    for (const value of [
        'Mo-Su, PH 11:00-22:00 open; Dec 11st off',
        'Mo-Su, PH 11:00-22:00 open; Dec 22th off',
        'Mo-Su, PH 11:00-22:00 open; Dec 32nd off',
    ]) {
        assert.throws(() => new opening_hours(value, null), value);
    }
});

test('parser rejects ordinal suffixes outside month days', () => {
    for (const value of [
        'Dec 9th:00-17:00',
        'Dec 09:00-17th:00',
        'Dec 9th am-5 pm',
        'Dec 9th-5 pm',
        'Dec 9 am-17th',
        'Dec 9th-Jan 5 pm',
        'Dec 9 am-Jan 17th',
        'Dec week 21st off',
        'Dec 21-25/2nd off',
    ]) {
        assert.throws(() => new opening_hours(value, null), value);
    }
});

test('tokenizer handles expanded corrections with dates, punctuation and separators', () => {
    for (const [value, expected] of [
        ['marted 09:00-17:00', 'Tu 09:00-17:00'],
        ['giugn 01 09:00-17:00', 'Jun 01 09:00-17:00'],
        ['öffnungszeiten: 09:00-17:00', '09:00-17:00'],
        ['09:00 till 17:00', '09:00-17:00'],
        ['nach_absprache', '"Nach Absprache"'],
    ]) {
        const hours = new opening_hours(value, null);
        assert.equal(hours.prettifyValue(), expected, value);
    }
});

test('tokenizer preserves complete literal phrase corrections', () => {
    const value = '24 hours 7 days a week';
    const hours = new opening_hours(value, null);

    assert.equal(hours.prettifyValue(), '24/7');
    assert.deepEqual(hours.getStructuredWarnings()
        .filter(({ type }) => type === 'word_error_correction')
        .map(({ position }) => position), [value.length]);
});

test('tokenizer accepts am/pm abbreviations with or without a trailing dot', () => {
    for (const value of ['7 a.m. - 10 p.m.', '7 a.m - 10 p.m', '7 a.m - 10 p.m.', '7A.M-10P.M']) {
        const hours = new opening_hours(value, null);

        assert.equal(hours.prettifyValue(), '07:00-22:00');
    }
    for (const value of ['ATM 24/7', '09 apm a 20 pm']) {
        assert.throws(() => new opening_hours(value, null), value);
    }
});

test('tokenizer corrects complete open-end phrases', () => {
    for (const value of ['16:00-late', '16:00-open end', '16:00 till late']) {
        const hours = new opening_hours(value, null);

        assert.equal(hours.prettifyValue(), '16:00+');
        assert.ok(hours.getStructuredWarnings().some(({ type }) => type === 'word_error_correction'));
    }
});

test('tokenizer rejects open-end words with suffixes', () => {
    for (const value of ['16:00-later', '16:00-latest', '16:00-open ending']) {
        assert.throws(() => new opening_hours(value, null), value);
    }
});

test('tokenizer does not apply short corrections inside longer words', () => {
    for (const value of [
        'midnight-24:00',
        'May-Sep: 00:00-24:00',
        'lundi,vendredi 10:00-18:00',
        '2025 May 01-23 00:00-24:00',
    ]) {
        assert.doesNotThrow(() => new opening_hours(value, null), value);
    }
});

test('tokenizer protects canonical tokens from matching correction rules', () => {
    const runtime = yaml.parse(readFileSync(new URL('../../src/locales/word_error_correction.yaml', import.meta.url), 'utf8'));
    assert.equal(createCorrectionLookup(runtime).findWord('mar')?.replacement, 'Tu');

    const value = 'Mar 01 09:00-17:00';
    const hours = new opening_hours(value, null);
    assert.equal(hours.prettifyValue(), value);
    assert.deepEqual(hours.getStructuredWarnings().filter(({ type }) => type === 'word_error_correction'), []);
});

test('tokenizer resolves foreign weekday ranges and rejects locale mismatches', () => {
    const value = 'понедельник-пятница 09:00-17:00';
    const hours = new opening_hours(value, {});

    assert.equal(hours.prettifyValue(), 'Mo-Fr 09:00-17:00');
    assert.deepEqual(hours.getStructuredWarnings().map(({ type, value, position }) => ({
        type,
        value,
        position,
    })), [
        { type: 'word_error_correction', value, position: 11 },
        { type: 'word_error_correction', value, position: 19 },
    ]);

    assert.throws(
        () => new opening_hours('Mo-Tr 17:00-20:00', {}),
        error => typeof error === 'string'
            && error.includes('Token "tr" is not valid for locale "en"')
    );
});

test('tokenizer tolerates unambiguous foreign tokens outside their region', () => {
    for (const location of [null, {}, { address: { country_code: 'de' } }]) {
        for (const [value, expected] of [
            ['lundi,vendredi 10:00-18:00', 'Mo,Fr 10:00-18:00'],
            ['sobota 09:00-13:00', 'Sa 09:00-13:00'],
            ['tr 09:00-13:00', 'We 09:00-13:00'],
        ]) {
            const hours = new opening_hours(value, location);
            assert.equal(hours.prettifyValue(), expected);
            assert.ok(hours.getStructuredWarnings().some(({ type }) => type === 'word_error_correction'));
        }
    }
});

test('tokenizer requires locale, region or coherent neighbours to disambiguate foreign weekdays', () => {
    for (const location of [null, {}, { address: { country_code: 'de' } }]) {
        assert.throws(() => new opening_hours('sb 09:00-13:00', location),
            error => typeof error === 'string' && error.includes('ambiguous across languages'));

        const hours = new opening_hours('pn-sb 09:00-13:00', location);
        assert.equal(hours.prettifyValue(), 'Mo-Sa 09:00-13:00');
        assert.ok(hours.getStructuredWarnings().some(({ type }) => type === 'word_error_correction'));
    }
    const location = { address: { country_code: 'pl' } };
    assert.equal(new opening_hours('sb 09:00-13:00', location).prettifyValue(), 'Sa 09:00-13:00');
    assert.equal(new opening_hours('sb 09:00-13:00', location, { locale: 'tk' }).prettifyValue(), 'Tu 09:00-13:00');
});

test('tokenizer does not use the null placeholder as a language hint', () => {
    assert.throws(() => new opening_hours('Mo-montag 09:00-13:00', null));
    const hours = new opening_hours('Mo-montag 09:00-13:00', { address: { country_code: 'de' } });
    assert.equal(hours.prettifyValue(), 'Mo-Mo 09:00-13:00');
});

test('tokenizer applies semantic disambiguation to foreign months', () => {
    const location = { address: { country_code: 'de' } };
    assert.equal(new opening_hours('janvier 09:00-13:00', location).prettifyValue(), 'Jan 09:00-13:00');
    assert.throws(() => new opening_hours('listopad 09:00-13:00', location),
        error => typeof error === 'string' && error.includes('ambiguous across languages'));
    assert.equal(new opening_hours('listopad 09:00-13:00', location, { locale: 'pl' }).prettifyValue(), 'Nov 09:00-13:00');
    assert.equal(new opening_hours('listopad 09:00-13:00', { address: { country_code: 'hr' } }).prettifyValue(), 'Oct 09:00-13:00');
});

test('tokenizer preserves separator corrections and their positions', () => {
    const value = '10.00-12.00';
    const hours = new opening_hours(value, null);

    assert.equal(hours.prettifyValue(), '10:00-12:00');
    assert.deepEqual(hours.getStructuredWarnings().map(({ type, value, position }) => ({
        type,
        value,
        position,
    })), [
        { type: 'hour_min_separator', value, position: 3 },
        { type: 'hour_min_separator', value, position: 9 },
    ]);
});

test('tokenizer accepts compact and h-separated times', () => {
    for (const [value, pretty, positions] of [
        ['Mo-Fr 1000-2000', 'Mo-Fr 10:00-20:00', [8, 13]],
        ['1000-2000', '10:00-20:00', [2, 7]],
        ['1000 - 2000', '10:00-20:00', [2, 9]],
        ['2099 Jan 01 1000-2000', '2099 Jan 01 10:00-20:00', [14, 19]],
        ['Mo-Fr 10h00-20h00', 'Mo-Fr 10:00-20:00', [9, 15]],
        ['10H00-20H00', '10:00-20:00', [3, 9]],
        ['Mo 10:00-1200', 'Mo 10:00-12:00', [11]],
        ['Mo 10h00-1200', 'Mo 10:00-12:00', [6, 11]],
        ['Mo 10.00-1200', 'Mo 10:00-12:00', [6, 11]],
        ['Mo 10 : 00-1200', 'Mo 10:00-12:00', [13]],
        ['Mo 20:00-2100', 'Mo 20:00-21:00', [11]],
        ['Mo-Fr 1000-1200,1300-1400', 'Mo-Fr 10:00-12:00,13:00-14:00', [8, 13, 18, 23]],
        ['Mo 1000-1100; Tu 1200-1300', 'Mo 10:00-11:00; Tu 12:00-13:00', [5, 10, 19, 24]],
    ]) {
        const hours = new opening_hours(value, null);

        assert.equal(hours.prettifyValue(), pretty, value);
        assert.deepEqual(hours.getStructuredWarnings().map(({ type, position }) => ({
            type,
            position,
        })), positions.map(position => ({ type: 'hour_min_separator', position })), value);
    }

    const hours = new opening_hours('Mo-Fr 1000-2000', null);
    assert.equal(hours.getState(new Date(2026, 0, 5, 12)), true);
    assert.equal(hours.getState(new Date(2026, 0, 5, 21)), false);
    assert.equal(new opening_hours('2000-2001', null).prettifyValue(), '2000-2001');
    assert.equal(new opening_hours('Mo 2027-2028', null).prettifyValue(), '2027-2028 Mo');
    assert.equal(new opening_hours('Mo 2027+', null).prettifyValue(), '2027+ Mo');
    assert.equal(new opening_hours('Mo 2027-2028; Tu 1000-2000', null).prettifyValue(),
        '2027-2028 Mo; Tu 10:00-20:00');
    assert.equal(new opening_hours('10:00-11:00,2027-2028; Tu 1000-2000', null).prettifyValue(),
        '10:00-11:00, 2027-2028; Tu 10:00-20:00');
    assert.throws(() => new opening_hours('Mo-Fr 1060-2000', null), /Minutes are greater than 59/);
});

test('compact times preserve later warnings', () => {
    const hours = new opening_hours('Mo 1000+; Tu 09-18', null);
    const expected = ['hour_min_separator', 'without_minutes'];

    assert.deepEqual(hours.getStructuredWarnings().map(({ type }) => type), expected);
    assert.deepEqual(hours.getStructuredWarnings().map(({ type }) => type), expected);
});

test('tokenizer converts superscript and subscript digits', () => {
    for (const value of ['Mo ⁰⁹:⁰⁰-¹⁷:⁰⁰', 'Mo ₉-₁₇']) {
        const hours = new opening_hours(value, null);

        assert.equal(hours.prettifyValue(), 'Mo 09:00-17:00');
    }
});

test('tokenizer keeps warnings stable across repeated queries and parser instances', () => {
    for (const value of ['Mon', 'every day', '10.00-12.00', 'Mo ₉-₁₇']) {
        const hours = new opening_hours(value, null);
        const pretty = hours.prettifyValue();
        const warnings = hours.getStructuredWarnings();
        const formatted = hours.getWarnings();

        assert.equal(hours.prettifyValue(), pretty);
        assert.deepEqual(hours.getStructuredWarnings(), warnings);
        assert.deepEqual(hours.getWarnings(), formatted);

        const other = new opening_hours('Tu 10:00-12:00', null);
        assert.equal(other.prettifyValue(), 'Tu 10:00-12:00');
        assert.deepEqual(other.getStructuredWarnings(), []);

        const repeated = new opening_hours(value, null);
        assert.equal(repeated.prettifyValue(), pretty);
        assert.deepEqual(repeated.getStructuredWarnings(), warnings);
        assert.deepEqual(hours.getStructuredWarnings(), warnings);
    }
});

test('tokenizer preserves formatted-string rejection of ambiguous seasons', () => {
    const message = 'Season words are ambiguous. Please use explicit date ranges instead, '
        + 'e.g. Jun-Aug, Dec-Feb, or Jun 21-Sep 22.';
    for (const season of ['spring', 'sommer', 'inverno']) {
        for (const prefix of ['', 'Mo 09:00-17:00; ']) {
            const value = prefix + season;
            assert.throws(
                () => new opening_hours(value, null),
                error => error === `${value} <--- (${message})`
            );
        }
    }
});
