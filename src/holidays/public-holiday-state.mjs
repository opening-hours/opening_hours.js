// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: LGPL-3.0-only

/** @typedef {Array<[Date, string]>} DatedPublicHolidays */

/**
 * @param {Date} date Date to convert.
 * @param {boolean} [includeYear] Whether to include the year.
 * @returns {number} Numeric value for comparison without the time.
 */
function getDateNumber(date, includeYear) {
    return (includeYear ? (date.getFullYear() * 10000) : 0)
        + (date.getMonth() * 100)
        + date.getDate();
}

/**
 * @param {Date} date Date to inspect.
 * @param {[number, number]} addDays Day offset and parser-token count.
 * @param {(year: number) => DatedPublicHolidays} getHolidaysForYear Resolves holidays for one year.
 * @returns {{isHoliday: true, name: string, next: Date}|{isHoliday: false, next: Date}}
 *     Holiday state and the next state transition.
 */
export function getPublicHolidayState(date, addDays, getHolidaysForYear) {
    const year = date.getFullYear();
    const holidays = getHolidaysForYear(year);
    const dateNumber = getDateNumber(date, true);

    for (const holiday of holidays) {
        const holidayDate = holiday[0];
        const holidayDateNumber = getDateNumber(holidayDate, true);
        if (dateNumber < holidayDateNumber) {
            if (addDays[0] > 0) {
                const lastYearHolidays = getHolidaysForYear(year - 1);
                const lastHoliday = lastYearHolidays[lastYearHolidays.length - 1];
                const lastHolidayDateNumber = getDateNumber(lastHoliday[0], true);
                if (dateNumber < lastHolidayDateNumber) {
                    return {
                        isHoliday: false,
                        next: lastHoliday[0],
                    };
                }
                if (dateNumber === lastHolidayDateNumber) {
                    return {
                        isHoliday: true,
                        name: 'Day after ' + lastHoliday[1],
                        next: new Date(
                            lastHoliday[0].getFullYear(),
                            lastHoliday[0].getMonth(),
                            lastHoliday[0].getDate() + 1
                        ),
                    };
                }
            }
            return {
                isHoliday: false,
                next: holidayDate,
            };
        }
        if (dateNumber === holidayDateNumber) {
            return {
                isHoliday: true,
                name: (addDays[0] > 0 ? 'Day after ' : (addDays[0] < 0 ? 'Day before ' : ''))
                    + holiday[1],
                next: new Date(year, date.getMonth(), date.getDate() + 1),
            };
        }
    }

    if (addDays[0] < 0) {
        const nextYearHolidays = getHolidaysForYear(year + 1);
        const firstHoliday = nextYearHolidays[0];
        if (dateNumber === getDateNumber(firstHoliday[0], true)) {
            return {
                isHoliday: true,
                name: 'Day before ' + firstHoliday[1],
                next: new Date(
                    firstHoliday[0].getFullYear(),
                    firstHoliday[0].getMonth(),
                    firstHoliday[0].getDate() + 1
                ),
            };
        }
    }

    return {
        isHoliday: false,
        next: new Date(
            holidays[0][0].getFullYear() + 1,
            holidays[0][0].getMonth(),
            holidays[0][0].getDate()
        ),
    };
}
