import {
  useRef,
  useState,
} from 'react';

import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { cn } from '@/shared/lib/utils';

import { Button } from '@/shared/components/ui/button';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';

import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/shared/components/ui/select';

import {
  calendarControlSizes,
  calendarYearNavigationVariants,
} from '../date-picker.variants';

import {
  clampYearPage,
  YEAR_PAGE_SIZE,
} from './calendar.utils';

import type {
  CalendarMonthSelectProps,
  CalendarYearSelectProps,
} from './calendar.types';

export function CalendarMonthSelect({
  value,
  options,
  onValueChange,
  ariaLabel,
  dir = 'rtl',
  size = 'default',
  variant = 'default',
  disabled = false,
  className,
}: CalendarMonthSelectProps) {
  const controls = calendarControlSizes[size];

  const selectedOption = options.find(
    (option) => option.value === value,
  );

  return (
    <SelectRoot
      value={String(value)}
      disabled={disabled}
      size={controls.selectSize}
      variant={variant}
      onValueChange={(nextValue) => {
        if (typeof nextValue !== 'string') {
          return;
        }

        const number = Number(nextValue);

        const option = options.find(
          (item) => item.value === number,
        );

        if (
          Number.isInteger(number) &&
          option &&
          !option.disabled
        ) {
          onValueChange(number);
        }
      }}
    >
      <SelectTrigger
        fullWidth
        dir={dir}
        aria-label={ariaLabel}
        className={cn(
          'min-w-0 text-start',
          controls.selectTriggerClassName,
          className,
        )}
      >
        <SelectValue>
          {selectedOption?.label ?? String(value)}
        </SelectValue>
      </SelectTrigger>

      <SelectContent dir={dir}>
        <div className="min-h-0 overflow-y-auto p-1">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={String(option.value)}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </SelectRoot>
  );
}

export function CalendarYearSelect({
  value,
  onValueChange,
  formatYear = String,
  minYear,
  maxYear,
  ariaLabel,
  previousYearsLabel,
  nextYearsLabel,
  dir = 'rtl',
  size = 'default',
  variant = 'default',
  disabled = false,
  className,
}: CalendarYearSelectProps) {
  const controls = calendarControlSizes[size];

  const [yearPageStart, setYearPageStart] =
    useState<number | null>(null);

  const yearListRef = useRef<HTMLDivElement>(null);

  if (
    !Number.isInteger(value) ||
    (minYear !== undefined && !Number.isInteger(minYear)) ||
    (maxYear !== undefined && !Number.isInteger(maxYear))
  ) {
    throw new RangeError(
      'The selected year and year bounds must be integers.',
    );
  }

  if (
    minYear !== undefined &&
    maxYear !== undefined &&
    minYear > maxYear
  ) {
    throw new RangeError(
      'The minimum year must not be after the maximum year.',
    );
  }

  const pageStart = clampYearPage(
    yearPageStart ??
      value - Math.floor(YEAR_PAGE_SIZE / 2),
    minYear,
    maxYear,
  );

  const years = Array.from(
    { length: YEAR_PAGE_SIZE },
    (_, index) => pageStart + index,
  ).filter(
    (year) =>
      (minYear === undefined || year >= minYear) &&
      (maxYear === undefined || year <= maxYear),
  );

  const pageEnd = years[years.length - 1] ?? pageStart;

  const canShowPreviousYears =
    minYear === undefined || pageStart > minYear;

  const canShowNextYears =
    maxYear === undefined || pageEnd < maxYear;

  const PreviousIcon =
    dir === 'rtl' ? ChevronRight : ChevronLeft;

  const NextIcon =
    dir === 'rtl' ? ChevronLeft : ChevronRight;

  const changeYearPage = (direction: -1 | 1) => {
    setYearPageStart(
      clampYearPage(
        pageStart + direction * YEAR_PAGE_SIZE,
        minYear,
        maxYear,
      ),
    );

    if (yearListRef.current) {
      yearListRef.current.scrollTop = 0;
    }
  };

  return (
    <SelectRoot
      value={String(value)}
      disabled={disabled}
      size={controls.selectSize}
      variant={variant}
      onOpenChange={(open) => {
        if (open) {
          setYearPageStart(null);
        }
      }}
      onValueChange={(nextValue) => {
        if (typeof nextValue !== 'string') {
          return;
        }

        const year = Number(nextValue);

        if (
          !Number.isInteger(year) ||
          (minYear !== undefined && year < minYear) ||
          (maxYear !== undefined && year > maxYear)
        ) {
          return;
        }

        onValueChange(year);
        setYearPageStart(null);
      }}
    >
      <SelectTrigger
        fullWidth
        dir={dir}
        aria-label={ariaLabel}
        className={cn(
          'min-w-0 text-start',
          controls.selectTriggerClassName,
          className,
        )}
      >
        <SelectValue>
          {formatYear(value)}
        </SelectValue>
      </SelectTrigger>

      <SelectContent dir={dir}>
        <div className={calendarYearNavigationVariants({ variant })}>
          <SimpleTooltip
            content={previousYearsLabel}
            side="top"
            size="sm"
          >
            <Button
              type="button"
              variant="ghost"
              size={controls.buttonSize}
              iconOnly
              shape="square"
              aria-label={previousYearsLabel}
              disabled={disabled || !canShowPreviousYears}
              onClick={() => changeYearPage(-1)}
            >
              <PreviousIcon />
            </Button>
          </SimpleTooltip>

          <span
            aria-live="polite"
            aria-atomic="true"
            className="whitespace-nowrap px-1 text-center tabular-nums"
          >
            {formatYear(pageStart)}
            {' — '}
            {formatYear(pageEnd)}
          </span>

          <SimpleTooltip
            content={nextYearsLabel}
            side="top"
            size="sm"
          >
            <Button
              type="button"
              variant="ghost"
              size={controls.buttonSize}
              iconOnly
              shape="square"
              aria-label={nextYearsLabel}
              disabled={disabled || !canShowNextYears}
              onClick={() => changeYearPage(1)}
            >
              <NextIcon />
            </Button>
          </SimpleTooltip>
        </div>

        <div
          ref={yearListRef}
          className="min-h-0 overflow-y-auto p-1"
        >
          {years.map((year) => (
            <SelectItem
              key={year}
              value={String(year)}
            >
              {formatYear(year)}
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </SelectRoot>
  );
}
