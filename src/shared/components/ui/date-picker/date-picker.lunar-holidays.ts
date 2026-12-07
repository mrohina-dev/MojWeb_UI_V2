import DateObject from 'react-date-object';

import arabic from 'react-date-object/calendars/arabic';

import {
  copyDate,
} from './date-picker.utils';

import type {
  CalendarHoliday,
} from './date-picker.types';

export interface LunarFixedHoliday extends CalendarHoliday {
  /**
   * 1: محرم
   * 2: صفر
   * 3: ربیع‌الاول
   * 4: ربیع‌الثانی
   * 5: جمادی‌الاول
   * 6: جمادی‌الثانی
   * 7: رجب
   * 8: شعبان
   * 9: رمضان
   * 10: شوال
   * 11: ذی‌القعده
   * 12: ذی‌الحجه
   */
  month: number;

  /**
   * last برای آخرین روز ماه.
   */
  day: number | 'last';
}

/**
 * قواعد سالانه‌ی قمری بر اساس داده‌ی ارسالی.
 *
 * تبدیل محاسباتی است و ممکن است با تقویم رسمی ایران
 * اختلاف داشته باشد.
 *
 * سابقه‌ی تاریخی تغییر تعطیلات مدل نشده است.
 */
export const LUNAR_FIXED_HOLIDAYS:
  readonly LunarFixedHoliday[] = [
    {
      month: 1,
      day: 9,
      title: 'تاسوعای حسینی',
    },
    {
      month: 1,
      day: 10,
      title: 'عاشورای حسینی',
    },
    {
      month: 2,
      day: 20,
      title: 'اربعین حسینی',
    },
    {
      month: 2,
      day: 28,
      title: 'رحلت پیامبر اکرم و شهادت امام حسن مجتبی',
    },
    {
      month: 2,
      day: 'last',
      title: 'شهادت امام رضا',
    },
    {
      month: 3,
      day: 8,
      title: 'شهادت امام حسن عسکری و آغاز امامت امام زمان',
    },
    {
      month: 3,
      day: 17,
      title: 'میلاد پیامبر اکرم و امام جعفر صادق',
    },
    {
      month: 6,
      day: 2,
      title: 'شهادت حضرت فاطمه زهرا',
    },
    {
      month: 7,
      day: 13,
      title: 'ولادت امام علی',
    },
    {
      month: 7,
      day: 27,
      title: 'مبعث پیامبر اکرم',
    },
    {
      month: 8,
      day: 15,
      title: 'ولادت امام زمان',
    },
    {
      month: 9,
      day: 21,
      title: 'شهادت امام علی',
    },
    {
      month: 10,
      day: 1,
      title: 'عید فطر',
    },
    {
      month: 10,
      day: 2,
      title: 'تعطیل به مناسبت عید فطر',
    },
    {
      month: 10,
      day: 25,
      title: 'شهادت امام جعفر صادق',
    },
    {
      month: 12,
      day: 10,
      title: 'عید قربان',
    },
    {
      month: 12,
      day: 18,
      title: 'عید غدیر خم',
    },
  ];

/**
 * ورودی Date استاندارد در روز محلی است.
 * تاریخ ورودی تغییر داده نمی‌شود.
 */
export function getCalculatedLunarHolidays(
  date: Date,
): readonly CalendarHoliday[] {
  const lunarDate = new DateObject(
    copyDate(date),
  ).convert(arabic);

  const month = lunarDate.month.number;
  const day = lunarDate.day;

  const lastDayOfMonth = new DateObject(lunarDate)
    .set({ day: 1 })
    .add(1, 'month')
    .subtract(1, 'day')
    .day;

  return LUNAR_FIXED_HOLIDAYS
    .filter((holiday) => {
      if (holiday.month !== month) {
        return false;
      }

      const holidayDay =
        holiday.day === 'last'
          ? lastDayOfMonth
          : holiday.day;

      return holidayDay === day;
    })
    .map((holiday) => ({
      title: holiday.title,
    }));
}

/**
 * ساخت Date استاندارد از اجزای تاریخ قمری محاسباتی.
 */
export function createLunarDate(
  year: number,
  month = 1,
  day = 9,
): Date {
  if (!Number.isInteger(year) || year < 1) {
    throw new RangeError(
      'The lunar year must be a positive integer.',
    );
  }

  if (
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    throw new RangeError(
      'The lunar month must be an integer between 1 and 12.',
    );
  }

  if (
    !Number.isInteger(day) ||
    day < 1 ||
    day > 30
  ) {
    throw new RangeError(
      'The lunar day must be an integer between 1 and 30.',
    );
  }

  const date = new DateObject({
    calendar: arabic,
    year,
    month,
    day,
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
  });

  /**
   * کتابخانه ممکن است روز نامعتبر را normalize کند.
   * تطبیق اجزا مانع پذیرش چنین تاریخی می‌شود.
   */
  if (
    !date.isValid ||
    date.year !== year ||
    date.month.number !== month ||
    date.day !== day
  ) {
    throw new RangeError('Invalid lunar date.');
  }

  return copyDate(date.toDate());
}
