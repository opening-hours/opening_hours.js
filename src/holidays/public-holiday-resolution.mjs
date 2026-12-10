// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

import { getMovableEventsForYear } from './movable-events.mjs';
import { compileShiftRule } from './shift-rules.mjs';

/** @typedef {import('./holiday-definitions.d.ts').HolidayItem} HolidayItem */

const WEEKDAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export class PublicHolidayResolutionError extends Error {
    /**
     * @param {'missing-movable-event'|'movable-event-outside-year'|'invalid-definition'} code Resolution failure category.
     * @param {Record<string, unknown>} details Resolution failure context.
     */
    constructor(code, details) {
        super(`Unable to resolve public holiday: ${code}.`);
        this.name = 'PublicHolidayResolutionError';
        this.code = code;
        this.details = details;
    }
}

/**
 * Look up one movable event and require a supported date.
 * @param {Record<string, Date|undefined>} movableEvents Events of one year.
 * @param {string} eventName Movable event name.
 * @returns {Date} Resolved event date.
 */
function requireMovableEvent(movableEvents, eventName) {
    const eventDate = movableEvents[eventName];
    if (!eventDate) {
        throw new PublicHolidayResolutionError('missing-movable-event', { eventName });
    }
    return eventDate;
}

/**
 * Resolve holiday definitions to dated holiday entries for one year.
 * Applies year restrictions, movable dates, shifts, substitutes, and the
 * requested day offset before sorting the resulting entries.
 * @param {HolidayItem[]} applyingHolidays Holiday definitions to resolve.
 * @param {number} year Calendar year for which to resolve holidays.
 * @param {number} addDays Day offset from each resolved holiday.
 * @returns {Array<[Date, string]>} Sorted holiday dates and names.
 */
export function getPublicHolidaysForYear(applyingHolidays, year, addDays) {
    const movableEvents = getMovableEventsForYear(year);

    /* Pass 1: resolve the base date of every holiday (no shift, no addDays). */
    const resolved = applyingHolidays
        .filter(function(holidayItem) {
            if ('year' in holidayItem && holidayItem.year !== year) {
                return false;
            }
            if (holidayItem.years === 'even' && year % 2 !== 0) {
                return false;
            }
            if (holidayItem.years === 'odd' && year % 2 !== 1) {
                return false;
            }
            return true;
        })
        .map(function(holidayItem) {
            let baseDate;
            if (Array.isArray(holidayItem.fixed_date)) {
                baseDate = new Date(year, holidayItem.fixed_date[0] - 1, holidayItem.fixed_date[1]);
            } else if (typeof holidayItem.variable_date === 'string') {
                const selectedMovableDay = requireMovableEvent(movableEvents, holidayItem.variable_date);
                const dateOffset = typeof holidayItem.offset === 'number'
                    ? holidayItem.offset
                    : 0;
                baseDate = new Date(
                    selectedMovableDay.getFullYear(),
                    selectedMovableDay.getMonth(),
                    selectedMovableDay.getDate() + dateOffset
                );
                if (year !== baseDate.getFullYear()) {
                    throw new PublicHolidayResolutionError('movable-event-outside-year', {
                        eventName: holidayItem.variable_date,
                        offset: dateOffset,
                    });
                }
            } else {
                throw new PublicHolidayResolutionError('invalid-definition', { holidayItem });
            }
            const weekday = WEEKDAY_NAMES[baseDate.getDay()];
            if (holidayItem.only_weekdays?.length
                && !holidayItem.only_weekdays.includes(weekday)) {
                return undefined;
            }
            if (holidayItem.except_weekdays?.includes(weekday)) {
                return undefined;
            }
            return { date: baseDate, holiday: holidayItem };
        })
        .filter((entry) => entry !== undefined);

    /* Pass 2: apply shift_rule with collision detection.
     * Collisions are checked against the nominal (non-shifted) dates of all
     * non-shifted holidays, never against other shifted holidays.
     */
    const fixedTimes = new Set();
    resolved.forEach(function(entry) {
        if (!entry.holiday.shift_rule) {
            fixedTimes.add(entry.date.getTime());
        }
    });
    resolved.forEach(function(entry) {
        if (!entry.holiday.shift_rule) return;
        const shifter = compileShiftRule(entry.holiday.shift_rule);
        const shifted = shifter(entry.date);
        if (shifted.getTime() === entry.date.getTime()) return;
        if (fixedTimes.has(shifted.getTime())) return;
        entry.date = shifted;
    });

    /* Pass 2b: apply additive substitute_rule entries.
     * The original date remains a holiday. Collision handling is left to the
     * holiday data because substitutes do not participate in Pass 2.
     */
    /** @type {Array<{date: Date, holiday: HolidayItem}>} */
    const substitutes = [];
    resolved.forEach(function(holidayEntry) {
        const original = holidayEntry.holiday;
        if (!original.substitute_rule) return;

        const shifter = compileShiftRule(original.substitute_rule);
        const substituteDate = shifter(holidayEntry.date);
        if (substituteDate.getTime() === holidayEntry.date.getTime()) return;

        const substitute = { ...original };
        if (original.substitute_name) {
            substitute.name = original.substitute_name;
        }
        delete substitute.substitute_rule;
        delete substitute.substitute_name;

        substitutes.push({ date: substituteDate, holiday: substitute });
    });
    resolved.push(...substitutes);

    /* Pass 3: apply addDays uniformly and sort. */
    const sortedHolidays = resolved.map(function(entry) {
        const date = addDays
            ? new Date(entry.date.getFullYear(), entry.date.getMonth(), entry.date.getDate() + addDays)
            : entry.date;
        return /** @type {[Date, string]} */ ([date, entry.holiday.name]);
    });

    return sortedHolidays.sort(function(left, right) {
        return left[0].getTime() - right[0].getTime();
    });
}
