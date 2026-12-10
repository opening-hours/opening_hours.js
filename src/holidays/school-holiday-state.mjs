// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

/** @typedef {import('./holiday-definitions.d.ts').SchoolHolidayItem} SchoolHolidayItem */
/** @typedef {{fromMonth: number, fromDay: number, toMonth: number, toDay: number, name: string}} SchoolHolidayRange */

/**
 * @param {SchoolHolidayItem} schoolHoliday School holiday definition.
 * @param {number} year Calendar year.
 * @returns {number[]|undefined} Flattened date ranges for the year or fallback.
 */
function getSchoolHolidayDatesForYear(schoolHoliday, year) {
    let holiday = schoolHoliday[year];
    if (holiday === undefined) {
        holiday = schoolHoliday.default;
    }
    if (holiday === undefined) {
        return undefined;
    }
    if (!Array.isArray(holiday)
        || holiday.length % 4 !== 0
        || !holiday.every(monthOrDay => typeof monthOrDay === 'number')) {
        throw new TypeError('Invalid school holiday definition.');
    }
    return holiday;
}

/**
 * @param {number} month One-based month.
 * @param {number} day Day of month.
 * @returns {number} Comparable month/day value.
 */
function getMonthDayNumber(month, day) {
    return (month - 1) * 100 + day;
}

/**
 * @param {SchoolHolidayItem[]} applyingHolidays School holiday definitions.
 * @param {number} year Calendar year.
 * @returns {SchoolHolidayRange[]} Named ranges for the year.
 */
function collectSchoolHolidayRanges(applyingHolidays, year) {
    const ranges = [];
    for (const schoolHoliday of applyingHolidays) {
        const dates = getSchoolHolidayDatesForYear(schoolHoliday, year);
        if (dates === undefined) {
            continue;
        }
        for (let index = 0; index < dates.length; index += 4) {
            ranges.push({
                fromMonth: dates[index],
                fromDay: dates[index + 1],
                toMonth: dates[index + 2],
                toDay: dates[index + 3],
                name: schoolHoliday.name,
            });
        }
    }
    return ranges;
}

/**
 * @param {Array<{fromMonth: number, fromDay: number}>} ranges Ranges to sort.
 * @returns {void} The ranges are sorted in-place.
 */
function sortRangesByStartDate(ranges) {
    ranges.sort(function(left, right) {
        const leftStart = getMonthDayNumber(left.fromMonth, left.fromDay);
        const rightStart = getMonthDayNumber(right.fromMonth, right.fromDay);
        return leftStart - rightStart;
    });
}

/**
 * @param {SchoolHolidayItem[]} applyingHolidays School holiday definitions.
 * @param {Date} date Date to inspect.
 * @returns {{isHoliday: true, name: string, next: Date}|{isHoliday: false, next: Date}|undefined}
 *     Holiday state and the next state transition.
 */
export function getSchoolHolidayState(applyingHolidays, date) {
    const year = date.getFullYear();
    const dateNumber = getMonthDayNumber(date.getMonth() + 1, date.getDate());

    for (const schoolHoliday of applyingHolidays) {
        const dates = getSchoolHolidayDatesForYear(schoolHoliday, year - 1);
        if (dates === undefined) {
            continue;
        }
        for (let index = 0; index < dates.length; index += 4) {
            const from = getMonthDayNumber(dates[index], dates[index + 1]);
            const to = getMonthDayNumber(dates[index + 2], dates[index + 3]);
            if (from > to && dateNumber <= to) {
                return {
                    isHoliday: true,
                    name: schoolHoliday.name,
                    next: new Date(year, dates[index + 2] - 1, dates[index + 3] + 1),
                };
            }
        }
    }

    const ranges = collectSchoolHolidayRanges(applyingHolidays, year);
    sortRangesByStartDate(ranges);
    for (const range of ranges) {
        const from = getMonthDayNumber(range.fromMonth, range.fromDay);
        const to = getMonthDayNumber(range.toMonth, range.toDay);
        if (from <= dateNumber && (dateNumber <= to || to < from)) {
            return {
                isHoliday: true,
                name: range.name,
                next: new Date(year + Number(to < from), range.toMonth - 1, range.toDay + 1),
            };
        }
        if (dateNumber < from) {
            return {
                isHoliday: false,
                next: new Date(year, range.fromMonth - 1, range.fromDay),
            };
        }
    }

    const nextYearRanges = collectSchoolHolidayRanges(applyingHolidays, year + 1);
    if (nextYearRanges.length === 0) {
        return undefined;
    }
    sortRangesByStartDate(nextYearRanges);
    const next = nextYearRanges[0];
    return {
        isHoliday: false,
        next: new Date(year + 1, next.fromMonth - 1, next.fromDay),
    };
}
