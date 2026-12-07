import type DateObject from 'react-date-object';

import {
  toCalendarDate,
} from '../date-picker.utils';

import type {
  CalendarHoliday,
  CalendarProps,
} from '../date-picker.types';

export const CALENDAR_WEEK_LENGTH = 7;
export const CALENDAR_WEEK_COUNT = 6;
export const CALENDAR_CELL_COUNT =
  CALENDAR_WEEK_LENGTH * CALENDAR_WEEK_COUNT;

export const YEAR_PAGE_SIZE = 21;

export function getSelectionAnchor(
  props: CalendarProps,
): Date | null {
  if (props.mode === 'range') {
    const range =
      props.value !== undefined
        ? props.value
        : props.defaultValue;

    return range?.from ?? null;
  }

  return (
    props.value !== undefined
      ? props.value
      : props.defaultValue
  ) ?? null;
}

export function isSameCalendarMonth(
  first: DateObject,
  second: DateObject,
): boolean {
  return (
    first.year === second.year &&
    first.month.number === second.month.number
  );
}

export function createCalendarDays(
  month: DateObject,
  weekStartsOn: number,
): DateObject[] {
  const firstWeekday = month.toDate().getDay();

  const offset =
    (firstWeekday - weekStartsOn + CALENDAR_WEEK_LENGTH) %
    CALENDAR_WEEK_LENGTH;

  const firstCell = toCalendarDate(month)
    .subtract(offset, 'day');

  return Array.from(
    { length: CALENDAR_CELL_COUNT },
    (_, index) =>
      toCalendarDate(firstCell).add(index, 'day'),
  );
}

export function getHolidayTitles(
  holidays: readonly CalendarHoliday[],
): string[] {
  return Array.from(
    new Set(
      holidays
        .map((holiday) => holiday.title.trim())
        .filter((title) => title.length > 0),
    ),
  );
}

export function getDayDescription(
  holidayTitles: readonly string[],
  metadataDescription?: string,
): string {
  return Array.from(
    new Set(
      [...holidayTitles, metadataDescription]
        .filter(
          (value): value is string =>
            typeof value === 'string',
        )
        .map((value) => value.trim())
        .filter((value) => value.length > 0),
    ),
  ).join('، ');
}

export function clampYearPage(
  start: number,
  minYear?: number,
  maxYear?: number,
): number {
  const lower =
    minYear ?? Number.NEGATIVE_INFINITY;

  const upper =
    maxYear === undefined
      ? Number.POSITIVE_INFINITY
      : Math.max(
          lower,
          maxYear - YEAR_PAGE_SIZE + 1,
        );

  return Math.max(
    lower,
    Math.min(start, upper),
  );
}
