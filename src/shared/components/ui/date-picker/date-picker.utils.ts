import DateObject from 'react-date-object';

import persian from 'react-date-object/calendars/persian';
import gregorian from 'react-date-object/calendars/gregorian';

import persian_fa from 'react-date-object/locales/persian_fa';
import gregorian_en from 'react-date-object/locales/gregorian_en';

import type {
  ApiDateOptions,
  CalendarLabels,
  CalendarSystem,
  CompleteDateRange,
  DateConstraints,
  DateRange,
  DateRangeAnalysis,
  ParsedApiDateOptions,
} from './date-picker.types';

type CalendarDateInput = Date | DateObject;

const MILLISECONDS_PER_DAY = 86_400_000;

export const EMPTY_DATE_RANGE: DateRange = {
  from: null,
  to: null,
};

export function isValidDate(date: Date): boolean {
  return (
    date instanceof Date &&
    Number.isFinite(date.getTime())
  );
}

export function assertValidDate(
  date: Date,
  message = 'Invalid date.',
): void {
  if (!isValidDate(date)) {
    throw new RangeError(message);
  }
}

/**
 * کپی مستقل در ابتدای روز محلی.
 */
export function copyDate(date: Date): Date {
  assertValidDate(date);

  const copy = new Date(date.getTime());
  copy.setHours(0, 0, 0, 0);

  return copy;
}

export function createToday(): Date {
  return copyDate(new Date());
}

/**
 * استفاده از setDate برای مدیریت عبور از ماه و DST.
 */
export function addDays(
  date: Date,
  amount: number,
): Date {
  if (!Number.isInteger(amount)) {
    throw new RangeError(
      'The number of days must be an integer.',
    );
  }

  const result = copyDate(date);
  result.setDate(result.getDate() + amount);

  return copyDate(result);
}

/**
 * شماره‌ی روز بر اساس اجزای تاریخ محلی؛ مستقل از DST.
 */
export function dayNumber(date: Date): number {
  assertValidDate(date);

  const utc = new Date(0);

  utc.setUTCHours(0, 0, 0, 0);
  utc.setUTCFullYear(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  return Math.floor(
    utc.getTime() / MILLISECONDS_PER_DAY,
  );
}

export function compareDates(
  first: Date,
  second: Date,
): number {
  return dayNumber(first) - dayNumber(second);
}

export function sameDate(
  first: Date | null | undefined,
  second: Date | null | undefined,
): boolean {
  return Boolean(
    first &&
      second &&
      compareDates(first, second) === 0,
  );
}

export function cloneRange(
  range: DateRange,
): DateRange {
  return {
    from: range.from ? copyDate(range.from) : null,
    to: range.to ? copyDate(range.to) : null,
  };
}

export function assertValidRange(
  range: DateRange,
): void {
  if (range.to && !range.from) {
    throw new RangeError(
      'A date range cannot have an end date without a start date.',
    );
  }

  if (range.from) {
    assertValidDate(
      range.from,
      'Invalid range start date.',
    );
  }

  if (range.to) {
    assertValidDate(
      range.to,
      'Invalid range end date.',
    );
  }

  if (
    range.from &&
    range.to &&
    compareDates(range.to, range.from) < 0
  ) {
    throw new RangeError(
      'The range end date must be strictly after its start date.',
    );
  }
}

export function assertValidConstraints(
  constraints: DateConstraints,
): void {
  const { minDate, maxDate } = constraints;

  if (minDate) {
    assertValidDate(minDate, 'Invalid minimum date.');
  }

  if (maxDate) {
    assertValidDate(maxDate, 'Invalid maximum date.');
  }

  if (
    minDate &&
    maxDate &&
    compareDates(minDate, maxDate) > 0
  ) {
    throw new RangeError(
      'The minimum date must not be after the maximum date.',
    );
  }
}

export function clampDate(
  date: Date,
  constraints: Pick<DateConstraints, 'minDate' | 'maxDate'>,
): Date {
  if (
    constraints.minDate &&
    compareDates(date, constraints.minDate) < 0
  ) {
    return copyDate(constraints.minDate);
  }

  if (
    constraints.maxDate &&
    compareDates(date, constraints.maxDate) > 0
  ) {
    return copyDate(constraints.maxDate);
  }

  return copyDate(date);
}

export function isDateUnavailable(
  date: Date,
  constraints: DateConstraints,
): boolean {
  if (!isValidDate(date)) {
    return true;
  }

  if (
    constraints.minDate &&
    compareDates(date, constraints.minDate) < 0
  ) {
    return true;
  }

  if (
    constraints.maxDate &&
    compareDates(date, constraints.maxDate) > 0
  ) {
    return true;
  }

  return (
    constraints.isDateDisabled?.(copyDate(date)) ??
    false
  );
}

export function getDefaultLabels(
  calendar: CalendarSystem,
): CalendarLabels {
  if (calendar === 'gregorian') {
    return {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      previousYears: 'Earlier years',
      nextYears: 'Later years',
      month: 'Month',
      year: 'Year',
      today: 'Go to today',
      selectToday: 'Select today',
      clear: 'Clear',
      confirm: 'Confirm',
      close: 'Close',
      chooseDate: 'Choose a date',
      chooseRange: 'Choose a date range',
      startDate: 'Start date',
      endDate: 'End date',
    };
  }

  return {
    previousMonth: 'ماه قبل',
    nextMonth: 'ماه بعد',
    previousYears: 'سال‌های قبل',
    nextYears: 'سال‌های بعد',
    month: 'ماه',
    year: 'سال',
    today: 'رفتن به امروز',
    selectToday: 'انتخاب امروز',
    clear: 'پاک کردن',
    confirm: 'تأیید',
    close: 'بستن',
    chooseDate: 'انتخاب تاریخ',
    chooseRange: 'انتخاب بازهٔ تاریخ',
    startDate: 'تاریخ شروع',
    endDate: 'تاریخ پایان',
  };
}

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)),
    );
}

/**
 * Internal conversion helpers.
 * این توابع از barrel عمومی صادر نمی‌شوند.
 */
export function getCalendarConfig(
  calendar: CalendarSystem,
) {
  return calendar === 'persian'
    ? {
        calendar: persian,
        locale: persian_fa,
      }
    : {
        calendar: gregorian,
        locale: gregorian_en,
      };
}

export function toCalendarDate(
  date: CalendarDateInput,
  calendar?: CalendarSystem,
): DateObject {
  if (date instanceof Date) {
    assertValidDate(date);
  } else if (!date.isValid) {
    throw new RangeError('Invalid calendar date.');
  }

  const result = new DateObject(
    date instanceof Date ? copyDate(date) : date,
  );

  if (calendar) {
    const config = getCalendarConfig(calendar);

    result.convert(config.calendar);
    result.setLocale(config.locale);
  }

  result.set({
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
  });

  return result;
}

export function toNativeDate(
  date: DateObject,
): Date {
  if (!date.isValid) {
    throw new RangeError('Invalid calendar date.');
  }

  return copyDate(date.toDate());
}

export function compareCalendarDates(
  first: CalendarDateInput,
  second: CalendarDateInput,
): number {
  return compareDates(
    first instanceof Date ? first : toNativeDate(first),
    second instanceof Date ? second : toNativeDate(second),
  );
}

export function sameCalendarDate(
  first: CalendarDateInput | null | undefined,
  second: CalendarDateInput | null | undefined,
): boolean {
  return Boolean(
    first &&
      second &&
      compareCalendarDates(first, second) === 0,
  );
}

export function startOfCalendarMonth(
  date: DateObject,
): DateObject {
  return toCalendarDate(date).set({ day: 1 });
}

export function endOfCalendarMonth(
  date: DateObject,
): DateObject {
  return startOfCalendarMonth(date)
    .add(1, 'month')
    .subtract(1, 'day');
}

/**
 * تقویم و locale تاریخ ورودی حفظ می‌شوند.
 */
export function clampCalendarDate(
  date: DateObject,
  constraints: Pick<DateConstraints, 'minDate' | 'maxDate'>,
): DateObject {
  const result = toCalendarDate(date);

  if (
    constraints.minDate &&
    compareCalendarDates(date, constraints.minDate) < 0
  ) {
    return result.setDate(copyDate(constraints.minDate));
  }

  if (
    constraints.maxDate &&
    compareCalendarDates(date, constraints.maxDate) > 0
  ) {
    return result.setDate(copyDate(constraints.maxDate));
  }

  return result;
}

/**
 * day=1 مانع overflow هنگام تغییر ماه یا سال می‌شود.
 */
export function setCalendarMonthYear(
  date: DateObject,
  year: number,
  month: number,
): DateObject {
  const originalDay = date.day;

  const first = toCalendarDate(date).set({
    day: 1,
    year,
    month,
  });

  return first.set({
    day: Math.min(
      originalDay,
      endOfCalendarMonth(first).day,
    ),
  });
}

export function shiftCalendarDate(
  date: DateObject,
  amount: number,
  unit: 'month' | 'year',
): DateObject {
  const first = startOfCalendarMonth(date)
    .add(amount, unit);

  return setCalendarMonthYear(
    date,
    first.year,
    first.month.number,
  );
}

export function monthIntersectsBounds(
  date: DateObject,
  constraints: Pick<DateConstraints, 'minDate' | 'maxDate'>,
): boolean {
  const first = startOfCalendarMonth(date);
  const last = endOfCalendarMonth(date);

  return !(
    (constraints.minDate &&
      compareCalendarDates(last, constraints.minDate) < 0) ||
    (constraints.maxDate &&
      compareCalendarDates(first, constraints.maxDate) > 0)
  );
}

export function formatDisplayDate(
  value: Date | null | undefined,
  options: ApiDateOptions = {},
): string {
  if (!value || !isValidDate(value)) {
    return '';
  }

  const {
    calendar = 'persian',
    format = 'YYYY/MM/DD',
  } = options;

  return toCalendarDate(value, calendar).format(format);
}

export function parseApiDate(
  value: string | null | undefined,
  options: ParsedApiDateOptions = {},
): Date | null {
  if (!value?.trim()) {
    return null;
  }

  const {
    calendar = 'gregorian',
    format = 'YYYY-MM-DD',
  } = options;

  const normalized = normalizeDigits(value.trim());

  const parsed = new DateObject({
    date: normalized,
    format,
    ...getCalendarConfig(calendar),
  });

  if (
    !parsed.isValid ||
    normalizeDigits(parsed.format(format)) !== normalized
  ) {
    return null;
  }

  return toNativeDate(parsed);
}

function parseCalendarParts(
  year: number,
  month: number,
  day: number,
  calendar: CalendarSystem,
): Date | null {
  if (
    !Number.isInteger(year) || year < 1 || year > 9999 ||
    !Number.isInteger(month) || month < 1 || month > 12 ||
    !Number.isInteger(day) || day < 1 || day > 31
  ) {
    return null;
  }

  const value = [
    String(year).padStart(4, '0'),
    String(month).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('-');

  return parseApiDate(value, { calendar });
}

/** تعداد روزهای ماه؛ ماه از ۱ شروع می‌شود. */
export function getDaysInCalendarMonth(
  year: number,
  month: number,
  calendar: CalendarSystem = 'persian',
): 28 | 29 | 30 | 31 {
  const first = parseCalendarParts(year, month, 1, calendar);

  if (!first) {
    throw new RangeError('Invalid calendar year or month.');
  }

  const day = endOfCalendarMonth(toCalendarDate(first, calendar)).day;

  if (day !== 28 && day !== 29 && day !== 30 && day !== 31) {
    throw new RangeError('Invalid calendar month length.');
  }

  return day;
}

/** از اجزای تاریخ، Date محلی می‌سازد؛ مقدار ناقص یا نامعتبر null است. */
export function createDateFromParts(
  parts: { year: number; month: number; day: number | null },
  calendar: CalendarSystem = 'persian',
): Date | null {
  const { year, month, day } = parts;

  return day === null ? null : parseCalendarParts(year, month, day, calendar);
}

export function formatApiDate(
  value: Date | null | undefined,
  options: ApiDateOptions = {},
): string | null {
  if (!value || !isValidDate(value)) {
    return null;
  }

  const {
    calendar = 'gregorian',
    format = 'YYYY-MM-DD',
  } = options;

  return toCalendarDate(value, calendar).format(
    format,
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
  );
}

/**
 * بخش‌های تک‌روزه در نتیجه‌ی تحلیل مجاز هستند؛
 * این خروجی مقدار قابل انتخاب range نیست.
 */
export function analyzeDateRange(
  range: CompleteDateRange,
  constraints: DateConstraints = {},
): DateRangeAnalysis {
  assertValidRange(range);
  assertValidConstraints(constraints);

  const disabledDates: Date[] = [];
  const selectableRanges: CompleteDateRange[] = [];

  let segmentStart: Date | null = null;
  let segmentEnd: Date | null = null;
  let cursor = copyDate(range.from);

  while (compareDates(cursor, range.to) <= 0) {
    if (isDateUnavailable(cursor, constraints)) {
      disabledDates.push(copyDate(cursor));

      if (segmentStart && segmentEnd) {
        selectableRanges.push({
          from: segmentStart,
          to: segmentEnd,
        });
      }

      segmentStart = null;
      segmentEnd = null;
    } else {
      segmentStart ??= copyDate(cursor);
      segmentEnd = copyDate(cursor);
    }

    cursor = addDays(cursor, 1);
  }

  if (segmentStart && segmentEnd) {
    selectableRanges.push({
      from: segmentStart,
      to: segmentEnd,
    });
  }

  return {
    disabledDates,
    selectableRanges,
  };
}

const GREGORIAN_DATE_TIME_PATTERN =
  /^(\d{4}-\d{2}-\d{2}) (?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

/**
 * تاریخ را از رشتهٔ میلادی YYYY-MM-DD HH:mm[:ss] استخراج می‌کند.
 * خروجی ابتدای روز محلی است؛ ساعت ورودی فقط اعتبارسنجی می‌شود.
 */
export function parseGregorianDateTimeDay(raw: unknown): Date | null {
  if (typeof raw !== 'string') return null;

  const datePart = GREGORIAN_DATE_TIME_PATTERN.exec(raw.trim())?.[1];

  return datePart
    ? parseApiDate(datePart, { calendar: 'gregorian' })
    : null;
}