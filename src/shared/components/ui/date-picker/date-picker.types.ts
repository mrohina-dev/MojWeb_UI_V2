import type {
  ComponentPropsWithoutRef,
  ReactNode,
  Ref,
} from 'react';

import type { ComponentVariant } from '@/shared/types/ui.types';

export type DatePickerVariant = ComponentVariant;

export type CalendarSystem = 'persian' | 'gregorian';

export type DatePickerDirection = 'rtl' | 'ltr';

export type DatePickerSize =
  | 'xs'
  | 'sm'
  | 'default'
  | 'lg'
  | 'xl';

export type OutsideMonthDays = 'hidden' | 'muted';

export interface CalendarHoliday {
  title: string;
}

export interface PersianFixedHoliday extends CalendarHoliday {
  month: number;
  day: number;
}

/**
 * مطابق Date#getDay:
 * Sunday=0 ... Saturday=6
 */
export type CalendarWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface CompleteDateRange {
  from: Date;
  to: Date;
}

export interface DateConstraints {
  minDate?: Date;
  maxDate?: Date;

  /**
   * تاریخ ورودی، کپی مستقل و ابتدای روز محلی است.
   *
   * در انتخاب بازه، محدودیت فقط روی ابتدا و انتها اعمال می‌شود.
   */
  isDateDisabled?: (date: Date) => boolean;
}

export interface CalendarLabels {
  previousMonth: string;
  nextMonth: string;
  previousYears: string;
  nextYears: string;
  month: string;
  year: string;
  today: string;
  selectToday: string;
  clear: string;
  confirm: string;
  close: string;
  chooseDate: string;
  chooseRange: string;
  startDate: string;
  endDate: string;
}

export type DateSelectionProps =
  | {
      mode?: 'single';
      value?: Date | null;
      defaultValue?: Date | null;
      onChange?: (value: Date | null) => void;
    }
  | {
      mode: 'range';
      value?: DateRange;
      defaultValue?: DateRange;
      onChange?: (value: DateRange) => void;
    };

export interface CalendarDayState {
  selected: boolean;
  inRange: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
  preview: boolean;
  previewStart: boolean;
  previewEnd: boolean;
  today: boolean;
  disabled: boolean;
  outsideMonth: boolean;
  weekend: boolean;
  holiday: boolean;
  holidayTitles: readonly string[];
}

/**
 * امکان override کردن رفتار انتخاب، disabled،
 * tabIndex و aria-selected وجود ندارد.
 */
export interface CalendarDayMetadata {
  className?: string;
  marker?: ReactNode;
  description?: string;
}

export interface CalendarBaseProps extends DateConstraints {
  calendar?: CalendarSystem;
  dir?: DatePickerDirection;
  size?: DatePickerSize;
  variant?: DatePickerVariant;
  disabled?: boolean;
  readOnly?: boolean;

  /**
   * اولویت ماه اولیه:
   * defaultVisibleDate -> selected date -> today
   *
   * مقدار انتخاب‌شده ایجاد نمی‌کند.
   */
  defaultVisibleDate?: Date;

  /**
   * Persian: Saturday
   * Gregorian: Sunday
   */
  weekStartsOn?: CalendarWeekday;

  /**
   * صرفاً نمایشی؛ آخر هفته به معنی disabled بودن نیست.
   */
  weekendDays?: readonly CalendarWeekday[];

  /**
   * نمایش تعطیلات ثابت شمسی در هر دو تقویم.
   *
   * @default true
   */
  showPersianHolidays?: boolean;

  /**
   * callback همگام برای تعطیلات تکمیلی.
   *
   * دریافت داده از API باید بیرون از Calendar انجام شود.
   * تاریخ ورودی، کپی مستقل و ابتدای روز محلی است.
   */
  getHolidays?: (
    date: Date,
  ) => readonly CalendarHoliday[] | undefined;

  /**
   * hidden: روزهای ماه مجاور مخفی‌اند و جای سلول حفظ می‌شود.
   * muted: روزهای ماه مجاور کم‌رنگ هستند.
   *
   * @default 'muted'
   */
  outsideMonthDays?: OutsideMonthDays;

  rangePreview?: boolean;
  showMonthYearSelectors?: boolean;

  labels?: Partial<CalendarLabels>;
  className?: string;
  children?: ReactNode;

  renderDay?: (
    date: Date,
    state: CalendarDayState,
  ) => ReactNode;

  getDayMetadata?: (
    date: Date,
    state: CalendarDayState,
  ) => CalendarDayMetadata | undefined;
}

export type CalendarProps =
  CalendarBaseProps & DateSelectionProps;

export type CalendarRootProps = CalendarProps;

export interface CalendarHeaderProps
  extends ComponentPropsWithoutRef<'div'> {
  actions?: ReactNode;
}

export type CalendarGridProps =
  ComponentPropsWithoutRef<'table'>;

export interface CalendarFooterProps
  extends ComponentPropsWithoutRef<'div'> {
  showToday?: boolean;
  showSelectToday?: boolean;
  clearable?: boolean;
  actions?: ReactNode;
}

export interface DatePickerBaseProps
  extends Omit<CalendarBaseProps, 'children' | 'className'> {
  id?: string;
  name?: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;

  className?: string;
  wrapperClassName?: string;
  contentClassName?: string;

  plain?: boolean;
  isTableInline?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;

  displayFormat?: string;

  clearable?: boolean;
  showToday?: boolean;
  showSelectToday?: boolean;
  showClose?: boolean;

  /**
   * false: انتخاب فوراً ثبت می‌شود.
   * true: انتخاب فقط با تأیید ثبت می‌شود.
   *
   * بستن بدون تأیید، تغییرات موقت را کنار می‌گذارد.
   */
  requireConfirmation?: boolean;

  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;

  onBlur?: () => void;
  onFocus?: () => void;

  ref?: Ref<HTMLInputElement>;

  'aria-label'?: string;
  'aria-describedby'?: string;
}

export type DatePickerProps =
  DatePickerBaseProps & DateSelectionProps;

export interface ApiDateOptions {
  /**
   * تقویم رشته‌ی API؛ مستقل از تقویم نمایشی.
   */
  calendar?: CalendarSystem;
  format?: string;
}

export type ParsedApiDateOptions = ApiDateOptions;

export interface DateRangeAnalysis {
  disabledDates: Date[];
  selectableRanges: CompleteDateRange[];
}