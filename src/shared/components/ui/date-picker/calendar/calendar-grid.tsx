import type {
  KeyboardEvent,
} from 'react';

import type DateObject from 'react-date-object';

import { cn } from '@/shared/lib/utils';

import {
  calendarControlSizes,
} from '../date-picker.variants';

import {
  clampCalendarDate,
  compareCalendarDates,
  copyDate,
  dayNumber,
  sameCalendarDate,
  shiftCalendarDate,
  toCalendarDate,
  toNativeDate,
} from '../date-picker.utils';

import {
  getPersianFixedHolidays,
} from '../date-picker.holidays';

import type {
  CalendarDayState,
  CalendarGridProps,
} from '../date-picker.types';

import {
  useCalendarContext,
} from './calendar.context';

import { CalendarDay } from './calendar-day';

import {
  CALENDAR_WEEK_COUNT,
  CALENDAR_WEEK_LENGTH,
  createCalendarDays,
  getHolidayTitles,
  isSameCalendarMonth,
} from './calendar.utils';

export function CalendarGrid({
  className,
  onPointerLeave,
  onBlur,
  ...props
}: CalendarGridProps) {
  const {
    calendar,
    dir,
    size,
    month,
    focusedDate,
    today,
    selectedDate,
    selectedRange,
    previewDate,
    mode,
    headingId,
    gridRef,
    readOnly,
    disabled,
    rangePreview,
    weekStartsOn,
    weekendDays,
    showPersianHolidays,
    getHolidays,
    outsideMonthDays,
    constraints,
    isUnavailable,
    moveFocus,
    setPreviewDate,
  } = useCalendarContext();

  const controls = calendarControlSizes[size];

  const dates = createCalendarDays(
    month,
    weekStartsOn,
  );

  const headings = dates
    .slice(0, CALENDAR_WEEK_LENGTH)
    .map((date) => ({
      short: date.format('ddd'),
      full: date.format('dddd'),
    }));

  const visibleMonthDates = dates.filter((date) =>
    isSameCalendarMonth(date, month),
  );

  const focusableDates =
    outsideMonthDays === 'hidden'
      ? visibleMonthDates
      : dates;

  const focusTarget =
    focusableDates.find(
      (date) =>
        sameCalendarDate(date, focusedDate) &&
        !isUnavailable(date),
    ) ??
    visibleMonthDates.find(
      (date) => !isUnavailable(date),
    );

  const validPreview =
    mode === 'range' &&
    rangePreview &&
    !readOnly &&
    !disabled &&
    selectedRange.from &&
    !selectedRange.to &&
    previewDate &&
    !isUnavailable(previewDate) &&
    compareCalendarDates(
      previewDate,
      selectedRange.from,
    ) > 0
      ? previewDate
      : null;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    date: DateObject,
  ) => {
    if (disabled) {
      return;
    }

    let next: DateObject;
    let direction = 1;

    let lowerBoundary: DateObject | undefined;
    let upperBoundary: DateObject | undefined;

    switch (event.key) {
      case 'ArrowRight':
        direction = dir === 'rtl' ? -1 : 1;
        next = toCalendarDate(date).add(direction, 'day');
        break;

      case 'ArrowLeft':
        direction = dir === 'rtl' ? 1 : -1;
        next = toCalendarDate(date).add(direction, 'day');
        break;

      case 'ArrowDown':
        next = toCalendarDate(date).add(7, 'day');
        break;

      case 'ArrowUp':
        direction = -1;
        next = toCalendarDate(date).subtract(7, 'day');
        break;

      case 'PageDown':
        next = shiftCalendarDate(
          date,
          1,
          event.shiftKey ? 'year' : 'month',
        );
        break;

      case 'PageUp':
        direction = -1;
        next = shiftCalendarDate(
          date,
          -1,
          event.shiftKey ? 'year' : 'month',
        );
        break;

      case 'Home': {
        const distance =
          (
            toNativeDate(date).getDay() -
            weekStartsOn +
            7
          ) % 7;

        next = toCalendarDate(date)
          .subtract(distance, 'day');

        upperBoundary = toCalendarDate(next)
          .add(6, 'day');

        break;
      }

      case 'End': {
        const distance =
          (
            toNativeDate(date).getDay() -
            weekStartsOn +
            7
          ) % 7;

        direction = -1;

        next = toCalendarDate(date)
          .add(6 - distance, 'day');

        lowerBoundary = toCalendarDate(next)
          .subtract(6, 'day');

        break;
      }

      default:
        // Enter و Space رفتار native دکمه را دارند.
        return;
    }

    event.preventDefault();

    next = toCalendarDate(
      clampCalendarDate(next, constraints),
      calendar,
    );

    /**
     * سقف جست‌وجو برای جلوگیری از حلقه‌ی بی‌نهایت
     * در شرایطی مانند disabled بودن تمام روزها.
     */
    for (let attempt = 0; attempt < 3660; attempt += 1) {
      if (
        (constraints.minDate &&
          compareCalendarDates(
            next,
            constraints.minDate,
          ) < 0) ||
        (constraints.maxDate &&
          compareCalendarDates(
            next,
            constraints.maxDate,
          ) > 0) ||
        (lowerBoundary &&
          compareCalendarDates(next, lowerBoundary) < 0) ||
        (upperBoundary &&
          compareCalendarDates(next, upperBoundary) > 0)
      ) {
        return;
      }

      if (!isUnavailable(next)) {
        moveFocus(next);
        return;
      }

      next = toCalendarDate(next).add(direction, 'day');
    }
  };

  return (
    <table
      {...props}
      ref={gridRef}
      role="grid"
      aria-labelledby={headingId}
      aria-multiselectable={
        mode === 'range' ? true : undefined
      }
      aria-readonly={readOnly}
      aria-disabled={disabled || undefined}
      tabIndex={focusTarget ? undefined : 0}
      onPointerLeave={(event) => {
        setPreviewDate(null);
        onPointerLeave?.(event);
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setPreviewDate(null);
        }

        onBlur?.(event);
      }}
      className={cn(
        'w-full table-fixed border-collapse',
        className,
      )}
    >
      <thead>
        <tr>
          {headings.map((heading, index) => (
            <th
              key={index}
              scope="col"
              aria-label={heading.full}
              className={cn(
                'font-medium text-muted-foreground',
                controls.weekdayClassName,
              )}
            >
              {heading.short}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {Array.from(
          { length: CALENDAR_WEEK_COUNT },
          (_, week) => (
            <tr key={week}>
              {dates
                .slice(
                  week * CALENDAR_WEEK_LENGTH,
                  (week + 1) * CALENDAR_WEEK_LENGTH,
                )
                .map((date) => {
                  const nativeDate = toNativeDate(date);
                  const key = dayNumber(nativeDate);

                  const outsideMonth =
                    !isSameCalendarMonth(date, month);

                  if (
                    outsideMonth &&
                    outsideMonthDays === 'hidden'
                  ) {
                    return (
                      <td
                        key={key}
                        role="gridcell"
                        className="px-0.5 py-px"
                      >
                        <span
                          aria-hidden="true"
                          className="block h-(--calendar-day-size)"
                        />
                      </td>
                    );
                  }

                  const fixedHolidays =
                    showPersianHolidays
                      ? getPersianFixedHolidays(nativeDate)
                      : [];

                  const additionalHolidays =
                    getHolidays?.(copyDate(nativeDate)) ?? [];

                  const holidayTitles = getHolidayTitles([
                    ...fixedHolidays,
                    ...additionalHolidays,
                  ]);

                  const rangeStart =
                    mode === 'range' &&
                    sameCalendarDate(date, selectedRange.from);

                  const rangeEnd =
                    mode === 'range' &&
                    sameCalendarDate(date, selectedRange.to);

                  const inRange = Boolean(
                    mode === 'range' &&
                      selectedRange.from &&
                      selectedRange.to &&
                      compareCalendarDates(
                        date,
                        selectedRange.from,
                      ) > 0 &&
                      compareCalendarDates(
                        date,
                        selectedRange.to,
                      ) < 0,
                  );

                  const preview = Boolean(
                    validPreview &&
                      selectedRange.from &&
                      compareCalendarDates(
                        date,
                        selectedRange.from,
                      ) >= 0 &&
                      compareCalendarDates(
                        date,
                        validPreview,
                      ) <= 0,
                  );

                  const selected =
                    mode === 'single'
                      ? sameCalendarDate(date, selectedDate)
                      : rangeStart || rangeEnd;

                  const state: CalendarDayState = {
                    selected,
                    inRange,
                    rangeStart,
                    rangeEnd,
                    preview,
                    previewStart: preview && rangeStart,
                    previewEnd:
                      preview &&
                      sameCalendarDate(date, validPreview),
                    today: sameCalendarDate(date, today),
                    disabled: isUnavailable(date),
                    outsideMonth,
                    holiday: holidayTitles.length > 0,
                    holidayTitles,
                    weekend: weekendDays.some(
                      (weekday) =>
                        weekday === nativeDate.getDay(),
                    ),
                  };

                  return (
                    <CalendarDay
                      key={key}
                      date={date}
                      state={state}
                      tabStop={Boolean(
                        focusTarget &&
                          sameCalendarDate(date, focusTarget),
                      )}
                      onKeyDown={handleKeyDown}
                    />
                  );
                })}
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}
