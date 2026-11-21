import {
  toCalendarDate,
} from './date-picker.utils';

import type {
  CalendarHoliday,
  PersianFixedHoliday,
} from './date-picker.types';

/**
 * تعطیلات با تاریخ ثابت شمسی.
 *
 * شامل تعطیلات قمری یا تعطیلی‌های موردی نیست.
 * برای کاربرد رسمی، با تقویم معتبر همان سال تطبیق داده شود.
 *
 * سابقه‌ی تاریخی تغییر تعطیلات مدل نشده است.
 */
export const PERSIAN_FIXED_HOLIDAYS:
  readonly PersianFixedHoliday[] = [
    {
      month: 1,
      day: 1,
      title: 'عید نوروز',
    },
    {
      month: 1,
      day: 2,
      title: 'عید نوروز',
    },
    {
      month: 1,
      day: 3,
      title: 'عید نوروز',
    },
    {
      month: 1,
      day: 4,
      title: 'عید نوروز',
    },
    {
      month: 1,
      day: 12,
      title: 'روز جمهوری اسلامی',
    },
    {
      month: 1,
      day: 13,
      title: 'روز طبیعت',
    },
    {
      month: 3,
      day: 14,
      title: 'رحلت امام خمینی',
    },
    {
      month: 3,
      day: 15,
      title: 'قیام ۱۵ خرداد',
    },
    {
      month: 11,
      day: 22,
      title: 'پیروزی انقلاب اسلامی',
    },
    {
      month: 12,
      day: 29,
      title: 'روز ملی شدن صنعت نفت ایران',
    },
  ];

const EMPTY_HOLIDAYS: readonly CalendarHoliday[] = [];

const holidaysByMonthDay =
  new Map<string, readonly CalendarHoliday[]>();

for (const holiday of PERSIAN_FIXED_HOLIDAYS) {
  const key = `${holiday.month}-${holiday.day}`;

  const existing =
    holidaysByMonthDay.get(key) ?? EMPTY_HOLIDAYS;

  holidaysByMonthDay.set(key, [
    ...existing,
    {
      title: holiday.title,
    },
  ]);
}

/**
 * مستقل از تقویم نمایشی، تاریخ واقعی را به شمسی تبدیل می‌کند.
 */
export function getPersianFixedHolidays(
  date: Date,
): readonly CalendarHoliday[] {
  const persianDate = toCalendarDate(date, 'persian');

  const key =
    `${persianDate.month.number}-${persianDate.day}`;

  return holidaysByMonthDay.get(key) ?? EMPTY_HOLIDAYS;
}
