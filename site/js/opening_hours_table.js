/**
 * SPDX-FileCopyrightText: © 2013 Robin Schneider <ypid@riseup.net>
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */
// Import dependencies
import i18next from 'i18next';

export const OpeningHoursTable = {

    // JS functions for generating the table {{{
    // In English. Localization is done somewhere else (above).
    months:   ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
    weekdays: ['su', 'mo', 'tu', 'we', 'th', 'fr', 'sa'],

    getLocalizedWeekday(date) {
        return date.toLocaleString(i18next.language, { weekday: 'short' });
    },

    // Returns a date's local time as a percentage of the day (0–100).
    dayPercent(date) {
        return (date.getHours() * 60 + date.getMinutes()) / 1440 * 100;
    },

    // Formats a date's local time as "HH:MM".
    formatHM(date) {
        return date.toLocaleString('en', { hourCycle: 'h23', hour: '2-digit', minute: '2-digit' });
    },

    formatDate (now, nextChange, from) {
        // Compare local calendar fields without DST offsets. Durations below use elapsed time.
        const nowDayStart = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const changeTime = Date.UTC(
            nextChange.getFullYear(), nextChange.getMonth(), nextChange.getDate(),
            nextChange.getHours(), nextChange.getMinutes(), nextChange.getSeconds(), nextChange.getMilliseconds()
        );
        const nextDays = (changeTime - nowDayStart) / (24 * 60 * 60 * 1000);

        let timeDiff = '';

        let delta = Math.floor((nextChange.getTime() - now.getTime()) / 1000 / 60); // delta is minutes
        if (delta < 60) {
            timeDiff = `${i18next.t('words.in duration')} ${delta} ${this.plural(delta, 'words.time.minute')}`;
        }

        const deltaMinutes = delta % 60;
        delta = Math.floor(delta / 60); // delta is now hours

        if (delta < 48 && timeDiff === '') {
            timeDiff =
                `${i18next.t('words.in duration')} `
                + `${delta} `
                + `${this.plural(delta, 'words.time.hour')} `
                + `${i18next.t('words.time.hours minutes sep')}`
                + `${this.pad(deltaMinutes)} `
                + `${this.plural(deltaMinutes, 'words.time.minute')}`;
        }

        const deltaHours = delta % 24;
        delta = Math.floor(delta / 24); // delta is now days

        if (delta < 14 && timeDiff === '') {
            timeDiff = `${i18next.t('words.in duration')} ${delta} ${this.plural(delta, 'words.time.day')
            } ${deltaHours} ${this.plural(deltaHours, 'words.time.hour')}`;
        } else if (timeDiff === '') {
            timeDiff = `${i18next.t('words.in duration')} ${delta} ${this.plural(delta, 'words.time.day')}`;
        }
        let atDay = '';
        if (from ? (nextDays < 1) : (nextDays <= 1)) {
            atDay = i18next.t('words.today');
        } else if (from ? (nextDays < 2) : (nextDays <= 2)) {
            atDay = i18next.t('words.tomorrow');
        } else if (from ? (nextDays < 7) : (nextDays <= 7)) {
            if (i18next.exists(`weekdays.days next week.${this.weekdays[nextChange.getDay()]}`)) {
                atDay = i18next.t(`weekdays.days next week.${this.weekdays[nextChange.getDay()]}`, {
                    day: nextChange.toLocaleString(i18next.language, {weekday: 'long'})
                });
            } else {
                atDay = i18next.t('weekdays.day next week', {
                    day: nextChange.toLocaleString(i18next.language, {weekday: 'long'})
                });
            }
        }

        let monthName = nextChange.toLocaleString(i18next.language, {month: 'long'});
        const monthNameMatch = monthName.match(/\(([^|]+?)\|.*\)/);
        if (monthNameMatch && typeof monthNameMatch[1] === 'string') {
            /* The language has multiple words for the month (nominative, subjective).
             * Use the first one.
             * https://github.com/opening-hours/opening_hours_map/issues/41
             */
            monthName = monthNameMatch[1];
        }

        const atDate = `${nextChange.getDate()} ${monthName}`;
        const res = [];

        if (atDay !== '') res.push(atDay);
        if (atDate !== '') res.push(atDate);
        if (timeDiff !== '') res.push(timeDiff);

        return res.join(', ');
    },

    pad (n) { return n < 10 ? `0${n}` : n; },

    plural (n, trans_base) {
        // i18next plural function call
        return i18next.t(trans_base, {count: n});
    },

    toISODateString (date) {
        // ISO 8601: https://xkcd.com/1179/
        return `${date.getFullYear()}-${
            this.pad(date.getMonth() + 1)}-${
            this.pad(date.getDate())}`;
    },

    printTime (date) {
        // return date.toLocaleTimeString('de');
        return `${this.pad(date.getHours())}:${
            this.pad(date.getMinutes())}:${
            this.pad(date.getSeconds())}`;
    },

    drawTable (it, date_today, has_next_change, evalDate) {
        date_today = new Date(date_today);
        const sunday = date_today.getDate() - date_today.getDay();
        const dayStart = row => new Date(date_today.getFullYear(), date_today.getMonth(), sunday + row);

        // Calculate current time position for "now" marker (percentage of day)
        // Use evalDate instead of new Date() to show the evaluation time, not browser time
        const now = evalDate || new Date();
        const nowPercent = this.dayPercent(now);

        const tableData = [];

        for (let row = 0; row < 7; row++) {
            const date = dayStart(row);
            const nextDay = dayStart(row + 1);

            it.setDate(date);
            let prevDate = date;

            const rowData = {
                date: new Date(date),
                times: [],
                text: [],
                isToday: date.getDay() === date_today.getDay()
            };

            while (prevDate < nextDay) {
                const stateClass = it.getStateString(true);
                // advance() excludes its limit. Fill the rest of the day when there is no earlier change.
                const crossesMidnight = !it.advance(nextDay);
                // No change after the evaluation time still allows changes earlier in the day.
                if (!has_next_change && crossesMidnight && prevDate === date) break;

                const curDate = crossesMidnight ? nextDay : it.getDate();
                const from = this.dayPercent(prevDate);
                const to = crossesMidnight ? 100 : this.dayPercent(curDate);
                if (to <= from) continue; // A repeated clock time has already been drawn.

                // Leave a gap on the clock scale if the day starts after midnight.
                if (prevDate === date && from > 0) {
                    rowData.times.push(`<div aria-hidden="true" style="width:${from}%"></div>`);
                }

                const timeFrom = this.formatHM(prevDate);
                const timeTo = crossesMidnight ? '24:00' : this.formatHM(curDate);
                const state = i18next.t(`words.${stateClass}`);
                const tooltip = `${state}: ${timeFrom} - ${timeTo}`;

                rowData.times.push(
                    `<div class="timebar ${stateClass}" style="width:${to - from}%" title="${tooltip}"></div>`
                );

                if (stateClass !== 'closed') {
                    const text = `${state} ${i18next.t('words.from')} ${timeFrom} ${i18next.t('words.to')} ${timeTo}`;
                    rowData.text.push(text);
                }

                prevDate = curDate;
            }

            if (rowData.times.length === 0) { // 24/7
                const stateClass = it.getStateString(true);
                const is_open = it.getState();
                const tooltip = is_open ? `${i18next.t('words.open')}: 00:00 - 24:00` : '';
                rowData.times.push(
                    `<div class="timebar ${stateClass}" style="width:100%" title="${tooltip}"></div>`
                );
                if (is_open) {
                    rowData.text.push(`${i18next.t('words.open')} 00:00 ${i18next.t('words.to')} 24:00`);
                }
            }

            tableData.push(rowData);
        }

        // Build table HTML
        const headerRow = `
            <tr class="time-scale">
                <td></td>
                <td>
                    <div class="scale-labels">
                        <span>0h</span>
                        <span>6h</span>
                        <span>12h</span>
                        <span>18h</span>
                        <span>24h</span>
                    </div>
                </td>
                <td></td>
            </tr>`;

        const rows = tableData.map(row => {
            const isToday = row.date.getDay() === date_today.getDay();
            const isEndWeek = (row.date.getDay() + 1) % 7 === date_today.getDay();
            const rowClass = isToday ? ' class="today"' : (isEndWeek ? ' class="end-week"' : '');
            const dayClass = row.date.getDay() % 6 === 0 ? 'weekend' : 'workday';
            const weekdayName = this.getLocalizedWeekday(row.date);

            // Add "now" marker for today
            const nowMarker = isToday
                ? `<div class="now-marker" style="left:${nowPercent}%" title="${i18next.t('words.time.now')}"></div>`
                : '';

            return `<tr${rowClass}>
                <td class="day ${dayClass}">
                    <span class="weekday">${weekdayName}</span>
                    <span class="date">${this.toISODateString(row.date)}</span>
                </td>
                <td class="times">
                    ${row.times.join('')}
                    ${nowMarker}
                </td>
                <td class="description">${row.text.join(', ') || '&nbsp;'}</td>
            </tr>`;
        }).join('');

        return `<table class="opening-hours-table">${headerRow}${rows}</table>`;
    },

    drawTableAndComments (oh, it, evalDate, warnings = [], publicHolidayContext = {}) {
        const prevDate          = it.getDate();
        const unknown           = it.getUnknown();
        const currentState      = it.getState();
        const state_string_past = it.getStateString(true);
        const comment           = it.getComment();
        const has_next_change   = it.advance();
        const hasPublicHolidayWarning = warnings.some(
            warning => warning.type === 'public_holiday');
        const hasPublicHolidayWarningForDate = publicHolidayContext.isHoliday
            && hasPublicHolidayWarning;

        let output = '';

        // 1. Current status
        output += `<p class="${state_string_past} status-info">${
            i18next.t(`texts.${state_string_past} ${has_next_change ? 'now' : 'always'}`)}`;
        if (unknown) {
            output += i18next.t('texts.depends on', {comment: `"${comment}"`});
        }
        if (hasPublicHolidayWarningForDate) {
            output += `<span class="public-holiday-status">${i18next.t('texts.public holiday status context')}</span>`;
        }
        output += '</p>';

        // 2. Show reason (comment) if present and not unknown
        if (typeof comment !== 'undefined' && !unknown) {
            output += `<p class="status-reason">↳ ${i18next.t('texts.reason')}: ${comment}</p>`;
        }

        // 3. Find next REAL state change (not just interval boundary)
        if (has_next_change) {
            let nextRealChangeDate = null;
            let nextRealStateString = null;
            let time_diff = 0;

            // Check if immediate next change is a real state change
            if (it.getState() !== currentState) {
                nextRealChangeDate = it.getDate();
                nextRealStateString = it.getStateString(false);
                time_diff = (nextRealChangeDate.getTime() - prevDate.getTime()) / 1000 + 60;
            } else {
                // Keep advancing until we find a real state change
                // Limit iterations to prevent infinite loops with complex values
                const maxIterations = 1000;
                let iterations = 0;
                while (it.advance() && iterations < maxIterations) {
                    iterations++;
                    if (it.getState() !== currentState) {
                        nextRealChangeDate = it.getDate();
                        nextRealStateString = it.getStateString(false);
                        time_diff = (nextRealChangeDate.getTime() - prevDate.getTime()) / 1000 + 60;
                        break;
                    }
                }
            }

            if (nextRealChangeDate) {
                const timeString = this.formatDate(prevDate, nextRealChangeDate, true);
                // Use "opens again" or "closes again" based on what will happen
                const translationKey = nextRealStateString === 'open' ? 'texts.opens again' : 'texts.closes again';
                const statusText = i18next.t(translationKey);
                const buttonText = i18next.t('texts.jump to time');

                const nextStateClass = nextRealStateString === 'open' ? 'opened' : 'closed';
                output += `<p class="${nextStateClass} status-info next-change">
                    ${statusText}: ${timeString}
                    <a href="#" class="time-jump-btn" data-offset="${time_diff}" title="${buttonText}">
                        ${buttonText}
                    </a>
                </p>`;
            }
        }

        // Add upcoming changes timeline
        const upcomingChanges = this.generateUpcomingChanges(oh, evalDate, 5);
        output += this.generateUpcomingChangesHTML(upcomingChanges, evalDate);

        output += this.drawTable(it, prevDate, has_next_change, evalDate);

        if (oh.isWeekStable()) {
            output += `<p><b>${i18next.t('texts.week stable')}</b></p>`;
        } else {
            output += `<p><b>${i18next.t('texts.not week stable')}</b></p>`;
        }

        return output;
    },

    // Generate upcoming changes timeline {{{
    generateUpcomingChanges(oh, currentDate, maxChanges = 5) {
        const changes = [];
        const it = oh.getIterator(currentDate);
        const currentState = it.getState();
        let previousState = currentState;

        // Collect next changes (all interval boundaries, not just state changes)
        let count = 0;
        while (count < maxChanges && it.advance()) {
            const changeDate = it.getDate();
            const newState = it.getState();
            const comment = it.getComment();
            const stateString = it.getStateString(true); // Use past form for consistency

            changes.push({
                date: changeDate,
                state: newState,
                stateString: stateString,
                comment: comment,
                isActualStateChange: previousState !== newState
            });

            previousState = newState;
            count++;
        }

        return changes;
    },

    formatUpcomingChangeTime(currentDate, changeDate) {
        const nowDayStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
        const changeDayStart = new Date(changeDate.getFullYear(), changeDate.getMonth(), changeDate.getDate());
        const daysDiff = Math.round((changeDayStart.getTime() - nowDayStart.getTime()) / (1000 * 60 * 60 * 24));

        const timeStr = this.formatHM(changeDate);

        if (daysDiff === 0) {
            return `${i18next.t('words.today')} ${timeStr}`;
        } else if (daysDiff === 1) {
            return `${i18next.t('words.tomorrow')} ${timeStr}`;
        } else if (daysDiff === -1) {
            return `${i18next.t('words.yesterday')} ${timeStr}`;
        } else {
            // For dates further away, show date + time
            const dateStr = this.toISODateString(changeDate);
            return `${dateStr} ${timeStr}`;
        }
    },

    generateUpcomingChangesHTML(changes, currentDate) {
        if (changes.length === 0) return '';

        let html = `<details class="upcoming-changes">
            <summary>${i18next.t('texts.interval boundaries')}</summary>
            <p class="timeline-hint">${i18next.t('texts.interval boundaries hint')}</p>
            <ul class="timeline">`;

        for (const change of changes) {
            const timeStr = this.formatUpcomingChangeTime(currentDate, change.date);
            const stateClass = change.state ? 'opened' : 'closed';
            // Visual distinction: filled circle for real changes, empty for boundaries
            const changeIcon = change.isActualStateChange ? '●' : '○';
            const changeType = change.isActualStateChange ? 'state-change' : 'boundary-only';
            const stateText = i18next.t(`words.${change.stateString}`);
            const commentText = typeof change.comment === 'string'
                ? ` <span class="timeline-comment">(${change.comment})</span>`
                : '';

            html += `<li class="timeline-item ${stateClass} ${changeType}">
                <span class="timeline-icon">${changeIcon}</span>
                <span class="timeline-time">${timeStr}</span>
                <span class="timeline-arrow">→</span>
                <span class="timeline-state">${stateText}</span>${commentText}
            </li>`;
        }

        html += '</ul></details>';
        return html;
    },
    // }}}
    // }}}
};
