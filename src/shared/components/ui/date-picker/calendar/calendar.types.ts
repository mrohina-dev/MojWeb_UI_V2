import type {
  KeyboardEvent,
  RefObject,
} from 'react';

import type DateObject from 'react-date-object';

import type {
  CalendarBaseProps,
  CalendarDayState,
  CalendarLabels,
  CalendarProps,
  CalendarSystem,
  CalendarWeekday,
  DateConstraints,
  DatePickerDirection,
  DatePickerSize,
  DatePickerVariant,
  DateRange,
  OutsideMonthDays,
} from '../date-picker.types';

export interface CalendarMonthOption {
  value: number;
  label: string;
  disabled?: boolean;
}

export interface CalendarMonthSelectProps {
  value: number;
  options: readonly CalendarMonthOption[];
  onValueChange: (month: number) => void;

  ariaLabel: string;
  dir?: DatePickerDirection;
  size?: DatePickerSize;
  variant?: DatePickerVariant;
  disabled?: boolean;
  className?: string;
}

export type CalendarDaySelectProps = Omit<
  CalendarMonthSelectProps,
  'value' | 'options' | 'onValueChange'
> & {
  value: number | null;
  onValueChange: (day: number) => void;
  /** تعداد روزهای ماه؛ پیش‌فرض ۳۱. */
  maxDay?: 28 | 29 | 30 | 31;
  formatDay?: (day: number) => string;
  placeholder?: string;
};

export interface CalendarYearSelectProps {
  value: number;
  onValueChange: (year: number) => void;
  formatYear?: (year: number) => string;

  minYear?: number;
  maxYear?: number;

  ariaLabel: string;
  previousYearsLabel: string;
  nextYearsLabel: string;

  dir?: DatePickerDirection;
  size?: DatePickerSize;
  variant?: DatePickerVariant;
  disabled?: boolean;
  className?: string;
}

export interface CalendarDayProps {
  date: DateObject;
  state: CalendarDayState;
  tabStop: boolean;

  onKeyDown: (
    event: KeyboardEvent<HTMLButtonElement>,
    date: DateObject,
  ) => void;
}

export interface CalendarContextValue {
  calendar: CalendarSystem;
  dir: DatePickerDirection;
  labels: CalendarLabels;
  size: DatePickerSize;
  variant: DatePickerVariant;

  month: DateObject;
  focusedDate: DateObject;
  today: DateObject;

  selectedDate: Date | null;
  selectedRange: DateRange;
  previewDate: DateObject | null;

  mode: 'single' | 'range';
  disabled: boolean;
  readOnly: boolean;
  rangePreview: boolean;
  showMonthYearSelectors: boolean;

  weekStartsOn: CalendarWeekday;
  weekendDays: readonly CalendarWeekday[];
  showPersianHolidays: boolean;
  outsideMonthDays: OutsideMonthDays;
  getHolidays: CalendarBaseProps['getHolidays'];

  constraints: DateConstraints;

  headingId: string;
  gridRef: RefObject<HTMLTableElement | null>;

  registerDay: (
    key: number,
    node: HTMLButtonElement | null,
  ) => void;

  isUnavailable: (date: DateObject) => boolean;
  canNavigateMonth: (date: DateObject) => boolean;
  changeMonth: (date: DateObject) => void;
  moveFocus: (date: DateObject) => void;
  goToToday: () => void;
  setPreviewDate: (date: DateObject | null) => void;
  selectDate: (date: DateObject) => void;
  clear: () => void;

  renderDay: CalendarProps['renderDay'];
  getDayMetadata: CalendarProps['getDayMetadata'];
}