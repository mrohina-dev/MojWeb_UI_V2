import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { cn } from '@/shared/lib/utils';

import { Button } from '@/shared/components/ui/button';

import {
  calendarControlSizes,
  calendarHeaderActionsVariants,
} from '../date-picker.variants';

import {
  clampCalendarDate,
  monthIntersectsBounds,
  setCalendarMonthYear,
  toCalendarDate,
} from '../date-picker.utils';

import type {
  CalendarHeaderProps,
} from '../date-picker.types';

import {
  useCalendarContext,
} from './calendar.context';

import {
  CalendarMonthSelect,
  CalendarYearSelect,
} from './calendar-selectors';

export function CalendarHeader({
  className,
  actions,
  ...props
}: CalendarHeaderProps) {
  const {
    month,
    dir,
    size,
    variant,
    labels,
    disabled,
    headingId,
    calendar,
    constraints,
    showMonthYearSelectors,
    canNavigateMonth,
    changeMonth,
  } = useCalendarContext();

  const controls = calendarControlSizes[size];

  const PreviousIcon =
    dir === 'rtl' ? ChevronRight : ChevronLeft;

  const NextIcon =
    dir === 'rtl' ? ChevronLeft : ChevronRight;

  const previousMonth = toCalendarDate(month)
    .subtract(1, 'month');

  const nextMonth = toCalendarDate(month)
    .add(1, 'month');

  const minYear = constraints.minDate
    ? toCalendarDate(constraints.minDate, calendar).year
    : undefined;

  const maxYear = constraints.maxDate
    ? toCalendarDate(constraints.maxDate, calendar).year
    : undefined;

  const monthOptions = Array.from(
    { length: 12 },
    (_, index) => {
      const date = toCalendarDate(month).set({
        day: 1,
        month: index + 1,
      });

      return {
        value: date.month.number,
        label: date.format('MMMM'),
        disabled: !monthIntersectsBounds(date, constraints),
      };
    },
  );

  const changeYear = (year: number) => {
    const target = toCalendarDate(
      clampCalendarDate(
        setCalendarMonthYear(
          month,
          year,
          month.month.number,
        ),
        constraints,
      ),
      calendar,
    );

    changeMonth(target);
  };

  const formatYear = (year: number) =>
    toCalendarDate(month)
      .set({ day: 1, year })
      .format('YYYY');

  return (
    <div
      {...props}
      className={cn(
        'mb-1 flex min-w-0 items-center gap-0.5',
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size={controls.buttonSize}
        iconOnly
        shape="square"
        disabled={!canNavigateMonth(previousMonth)}
        aria-label={labels.previousMonth}
        onClick={() => changeMonth(previousMonth)}
      >
        <PreviousIcon />
      </Button>

      <div className="min-w-0 flex-1">
        <div
          id={headingId}
          aria-live="polite"
          aria-atomic="true"
          className={
            showMonthYearSelectors
              ? 'sr-only'
              : cn(
                  'text-center font-semibold',
                  controls.headingClassName,
                )
          }
        >
          {month.format('MMMM YYYY')}
        </div>

        {showMonthYearSelectors && (
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-1">
            <CalendarMonthSelect
              value={month.month.number}
              options={monthOptions}
              ariaLabel={labels.month}
              dir={dir}
              size={size}
              variant={variant}
              disabled={disabled}
              onValueChange={(nextMonthNumber) => {
                changeMonth(
                  setCalendarMonthYear(
                    month,
                    month.year,
                    nextMonthNumber,
                  ),
                );
              }}
            />

            <CalendarYearSelect
              value={month.year}
              minYear={minYear}
              maxYear={maxYear}
              ariaLabel={labels.year}
              previousYearsLabel={labels.previousYears}
              nextYearsLabel={labels.nextYears}
              formatYear={formatYear}
              dir={dir}
              size={size}
              variant={variant}
              disabled={disabled}
              onValueChange={changeYear}
            />
          </div>
        )}
      </div>

      <Button
        type="button"
        variant="ghost"
        size={controls.buttonSize}
        iconOnly
        shape="square"
        disabled={!canNavigateMonth(nextMonth)}
        aria-label={labels.nextMonth}
        onClick={() => changeMonth(nextMonth)}
      >
        <NextIcon />
      </Button>

      {actions != null && (
        <div className={calendarHeaderActionsVariants()}>
          {actions}
        </div>
      )}
    </div>
  );
}
