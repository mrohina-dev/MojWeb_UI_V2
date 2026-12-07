import { cva } from 'class-variance-authority';

import type { DatePickerVariant } from './date-picker.types';

const chromeColors = {
  default: '',
  primary: '[--date-picker-border:var(--color-primary-200)] [--date-picker-ring:var(--color-primary)]',
  secondary: '[--date-picker-border:var(--color-secondary-200)] [--date-picker-ring:var(--color-secondary-600)]',
  ghost: '[--date-picker-border:transparent]',
  lightPrimary: '[--date-picker-border:var(--color-primary-200)] [--date-picker-ring:var(--color-primary)]',
  destructive: '[--date-picker-border:var(--color-destructive-200)] [--date-picker-ring:var(--color-destructive)]',
  success: '[--date-picker-border:var(--color-success-200)] [--date-picker-ring:var(--color-success-600)]',
  warning: '[--date-picker-border:var(--color-warning-200)] [--date-picker-ring:var(--color-warning-600)]',
  muted: '[--date-picker-border:var(--color-input)]',
} satisfies Record<DatePickerVariant, string>;

const chromeVariants = { variant: chromeColors };
const chromeDefaults = { variant: 'default' } as const;
const chromeBorder = 'border-[color:var(--date-picker-border,var(--color-border))]';
const chromeFocus = 'focus-visible:ring-[color:var(--date-picker-ring,var(--color-ring))]';

export const calendarChromeVariants = cva('', {
  variants: chromeVariants,
  defaultVariants: chromeDefaults,
});

export const datePickerInputVariants = cva('caret-transparent', {
  variants: {
    size: {
      xs: '',
      sm: '',
      default: '',
      lg: '',
      xl: 'h-14 rounded-xl px-5 text-lg',
    },
    readOnly: { true: 'cursor-default', false: 'cursor-pointer' },
  },
  defaultVariants: { size: 'default', readOnly: false },
});

export const datePickerTriggerVariants = cva(
  [
    'absolute inset-0 z-10 w-full rounded-lg',
    'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    chromeFocus,
  ],
  {
    variants: {
      ...chromeVariants,
      readOnly: { true: 'cursor-default', false: '' },
    },
    defaultVariants: { ...chromeDefaults, readOnly: false },
  },
);

export const datePickerPopupVariants = cva(
  ['box-border w-max min-w-0 max-w-[calc(100vw-1rem)] p-2 text-start', chromeBorder],
  { variants: chromeVariants, defaultVariants: chromeDefaults },
);

export const calendarHeaderActionsVariants = cva([
  'ms-0.5 flex shrink-0 items-center border-s ps-1',
  chromeBorder,
]);

export const calendarFooterVariants = cva([
  'mt-1.5 flex flex-wrap items-center gap-1 border-t pt-1.5',
  chromeBorder,
]);

export const calendarYearNavigationVariants = cva(
  ['flex shrink-0 items-center justify-between gap-1 border-b p-1', chromeBorder],
  { variants: chromeVariants, defaultVariants: chromeDefaults },
);

export const calendarVariants = cva(
  [
    'w-[calc(var(--calendar-cell-size)*7)] max-w-full',
    'select-none text-start text-foreground',
  ],
  {
    variants: {
      size: {
        xs: [
          'text-xs',
          '[--calendar-day-size:1.75rem]',
          '[--calendar-cell-size:2rem]',
        ],
        sm: [
          'text-xs',
          '[--calendar-day-size:1.875rem]',
          '[--calendar-cell-size:2.125rem]',
        ],
        default: [
          'text-sm',
          '[--calendar-day-size:2rem]',
          '[--calendar-cell-size:2.25rem]',
        ],
        lg: [
          'text-sm',
          '[--calendar-day-size:2.25rem]',
          '[--calendar-cell-size:2.5rem]',
        ],
        xl: [
          'text-base',
          '[--calendar-day-size:2.5rem]',
          '[--calendar-cell-size:2.75rem]',
        ],
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
);

export const calendarDayVariants = cva(
  [
    'relative mx-auto flex h-[var(--calendar-day-size)]',
    'w-full max-w-[var(--calendar-day-size)] min-w-0',
    'items-center justify-center rounded-md text-inherit',
    'outline-none transition-colors',
    'focus-visible:z-10 focus-visible:ring-2',
    chromeFocus,
    'disabled:cursor-not-allowed disabled:opacity-35',
    'enabled:cursor-pointer',
  ],
  {
    variants: {
      selected: {
        true: 'bg-primary text-primary-foreground',
        false: 'enabled:hover:bg-accent',
      },
      today: {
        true: 'font-bold ring-1 ring-inset ring-primary',
        false: '',
      },
      outsideMonth: {
        true: 'text-muted-foreground opacity-30',
        false: '',
      },
      weekend: {
        true: 'text-destructive',
        false: '',
      },
      holiday: {
        true: 'text-destructive',
        false: '',
      },
      preview: {
        true: 'bg-primary/10',
        false: '',
      },
    },
    compoundVariants: [
      {
        selected: true,
        weekend: true,
        className: 'text-primary-foreground',
      },
      {
        selected: true,
        preview: true,
        className: 'bg-primary',
      },
      {
        selected: true,
        holiday: true,
        className: 'text-primary-foreground',
      },
    ],
    defaultVariants: {
      selected: false,
      today: false,
      outsideMonth: false,
      weekend: false,
      preview: false,
      holiday: false,
    },
  },
);

export const calendarCellVariants = cva(
  'px-0.5 py-px',
  {
    variants: {
      inRange: {
        true: 'bg-primary/10',
        false: '',
      },
      rangeStart: {
        true: 'rounded-s-md bg-primary/10',
        false: '',
      },
      rangeEnd: {
        true: 'rounded-e-md bg-primary/10',
        false: '',
      },
      preview: {
        true: 'bg-primary/5',
        false: '',
      },
      previewStart: {
        true: 'rounded-s-md',
        false: '',
      },
      previewEnd: {
        true: 'rounded-e-md',
        false: '',
      },
    },
  },
);

/**
 * کنترل‌های داخلی از ورودی اصلی جمع‌وجورترند.
 */
export const calendarControlSizes = {
  xs: {
    buttonSize: 'xs',
    selectSize: 'sm',
    selectTriggerClassName:
      'h-6 gap-0.5 px-1 text-[10px] [&_svg]:size-3',
    headingClassName: 'text-[11px]',
    weekdayClassName: 'h-5 text-[10px]',
  },
  sm: {
    buttonSize: 'xs',
    selectSize: 'sm',
    selectTriggerClassName:
      'h-7 gap-0.5 px-1.5 text-[11px] [&_svg]:size-3',
    headingClassName: 'text-xs',
    weekdayClassName: 'h-5 text-[10px]',
  },
  default: {
    buttonSize: 'sm',
    selectSize: 'sm',
    selectTriggerClassName:
      'h-8 gap-1 px-1.5 text-xs [&_svg]:size-3.5',
    headingClassName: 'text-xs',
    weekdayClassName: 'h-6 text-[11px]',
  },
  lg: {
    buttonSize: 'md',
    selectSize: 'default',
    selectTriggerClassName:
      'h-9 gap-1 px-2 text-sm [&_svg]:size-3.5',
    headingClassName: 'text-sm',
    weekdayClassName: 'h-7 text-xs',
  },
  xl: {
    buttonSize: 'default',
    selectSize: 'default',
    selectTriggerClassName:
      'h-10 gap-1 px-2 text-sm [&_svg]:size-4',
    headingClassName: 'text-base',
    weekdayClassName: 'h-8 text-xs',
  },
} as const;