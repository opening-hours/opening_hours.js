// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

/** @typedef {Array<[Date, string]>} DatedPublicHolidays */

/**
 * @param {Date} date Date to normalize.
 * @returns {Date} Midnight of the same calendar day.
 */
function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Find the earliest public holiday on or after a day.
 *
 * A shift and a substitute can each move a holiday by up to seven days.
 * The day offset can move it further across a year boundary.
 * @param {Date} day Start of the day to search from.
 * @param {number} dayOffset Day offset from the public holiday.
 * @param {(year: number) => DatedPublicHolidays} getHolidaysForYear Resolves holidays for one year.
 * @returns {[Date, string]|undefined} Holiday date and name, if one is known.
 */
function findNextHoliday(day, dayOffset, getHolidaysForYear) {
    const year = day.getFullYear();
    const maxShift = 14 + Math.abs(dayOffset);
    const lastPreviousYearDay = new Date(year, 0, maxShift);
    const firstNextYearDay = new Date(year + 1, 0, 1 - maxShift);
    const firstYear = day <= lastPreviousYearDay ? year - 1 : year;
    /** @type {[Date, string]|undefined} */
    let earliest;

    for (let searchYear = firstYear; searchYear <= year + 1; searchYear++) {
        if (searchYear > year && earliest && startOfDay(earliest[0]) < firstNextYearDay) {
            break;
        }

        const holiday = getHolidaysForYear(searchYear)
            .find(([holidayDate]) => startOfDay(holidayDate) >= day);
        if (holiday && (!earliest || holiday[0] < earliest[0])) {
            earliest = holiday;
        }
    }
    return earliest;
}

/**
 * @param {number} dayOffset Offset from the public holiday.
 * @param {string} holidayName Public holiday name.
 * @returns {string} Display name for the offset holiday.
 */
function formatOffsetName(dayOffset, holidayName) {
    if (dayOffset === 0) {
        return holidayName;
    }

    const amount = Math.abs(dayOffset);
    const days = amount === 1 ? 'Day' : `${amount} days`;
    const direction = dayOffset > 0 ? 'after' : 'before';
    return `${days} ${direction} ${holidayName}`;
}

/**
 * @param {Date} date Date to inspect.
 * @param {number} dayOffset Day offset from the public holiday.
 * @param {(year: number) => DatedPublicHolidays} getHolidaysForYear Resolves holidays for one year.
 * @returns {{isHoliday: true, name: string, next: Date}|{isHoliday: false, next: Date}}
 *     Holiday state and next date to re-evaluate.
 */
export function getPublicHolidayState(date, dayOffset, getHolidaysForYear) {
    const day = startOfDay(date);
    const nextHoliday = findNextHoliday(day, dayOffset, getHolidaysForYear);
    const nextYear = new Date(day.getFullYear() + 1, 0, 1);

    // A holiday from a later nominal year might precede a candidate in the next year.
    if (nextHoliday === undefined || nextHoliday[0] >= nextYear) {
        return { isHoliday: false, next: nextYear };
    }

    const [holidayDate, holidayName] = nextHoliday;
    const holidayDay = startOfDay(holidayDate);
    if (holidayDay.getTime() !== day.getTime()) {
        return { isHoliday: false, next: holidayDay };
    }

    return {
        isHoliday: true,
        name: formatOffsetName(dayOffset, holidayName),
        next: new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1),
    };
}
