import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import type DateObject from 'react-date-object';

import { cn } from '@/shared/lib/utils';

import {
  calendarVariants,
  calendarChromeVariants,
} from '../date-picker.variants';

import {
  assertValidConstraints,
  assertValidDate,
  assertValidRange,
  clampCalendarDate,
  cloneRange,
  compareCalendarDates,
  copyDate,
  createToday,
  dayNumber,
  EMPTY_DATE_RANGE,
  getDefaultLabels,
  isDateUnavailable,
  monthIntersectsBounds,
  sameCalendarDate,
  startOfCalendarMonth,
  toCalendarDate,
  toNativeDate,
} from '../date-picker.utils';

import type {
  CalendarLabels,
  CalendarProps,
  DateRange,
} from '../date-picker.types';

import { CalendarContext } from './calendar.context';
import { CalendarHeader } from './calendar-header';
import { CalendarGrid } from './calendar-grid';
import { CalendarFooter } from './calendar-footer';

import {
  getSelectionAnchor,
} from './calendar.utils';

import type {
  CalendarContextValue,
} from './calendar.types';

export function CalendarRoot(props: CalendarProps) {
  const {
    calendar = 'persian',
    dir = 'rtl',
    size = 'default',
    variant = 'default',
    disabled = false,
    readOnly = false,
    defaultVisibleDate,
    labels: customLabels,
    className,
    children,
    renderDay,
    getDayMetadata,
    showPersianHolidays = true,
    getHolidays,
    outsideMonthDays = 'muted',
    rangePreview = true,
    showMonthYearSelectors = true,
    weekStartsOn = calendar === 'persian' ? 6 : 0,
    weekendDays = calendar === 'persian' ? [5] : [0, 6],
    mode = 'single'
  } = props;

  assertValidConstraints(props);

  if (defaultVisibleDate) {
    assertValidDate(
      defaultVisibleDate,
      'Invalid default visible date.',
    );
  }

  const [internalDate, setInternalDate] =
    useState<Date | null>(() =>
      props.mode !== 'range' && props.defaultValue
        ? copyDate(props.defaultValue)
        : null,
    );

  const [internalRange, setInternalRange] =
    useState<DateRange>(() =>
      props.mode === 'range'
        ? cloneRange(
            props.defaultValue ?? EMPTY_DATE_RANGE,
          )
        : cloneRange(EMPTY_DATE_RANGE),
    );

  const [visibleDate, setVisibleDate] = useState(() =>
    toCalendarDate(
      clampCalendarDate(
        toCalendarDate(
          defaultVisibleDate ??
            getSelectionAnchor(props) ??
            createToday(),
          calendar,
        ),
        props,
      ),
      calendar,
    ),
  );

  const [focusedDate, setFocusedDate] = useState(() =>
    toCalendarDate(visibleDate, calendar),
  );

  const [previewDate, setPreviewDateState] =
    useState<DateObject | null>(null);

  const gridRef = useRef<HTMLTableElement>(null);

  const dayRefs = useRef(
    new Map<number, HTMLButtonElement>(),
  );

  const pendingFocus = useRef<number | null>(null);
  const headingId = useId();

  const selectedDate =
    props.mode !== 'range'
      ? props.value !== undefined
        ? props.value
        : internalDate
      : null;

  const selectedRange =
    props.mode === 'range'
      ? props.value !== undefined
        ? props.value
        : internalRange
      : EMPTY_DATE_RANGE;

  if (props.mode === 'range') {
    assertValidRange(selectedRange);
  } else if (selectedDate) {
    assertValidDate(
      selectedDate,
      'Invalid selected date.',
    );
  }

  const month = startOfCalendarMonth(
    toCalendarDate(
      clampCalendarDate(visibleDate, props),
      calendar,
    ),
  );

  const today = toCalendarDate(
    createToday(),
    calendar,
  );

  const labels: CalendarLabels = {
    ...getDefaultLabels(calendar),
    ...customLabels,
  };

  const canPreview =
    mode === 'range' &&
    rangePreview &&
    !disabled &&
    !readOnly &&
    Boolean(selectedRange.from) &&
    !selectedRange.to;

  const isUnavailable = (date: DateObject) =>
    disabled ||
    isDateUnavailable(toNativeDate(date), props);

  const canNavigateMonth = (date: DateObject) =>
    !disabled &&
    monthIntersectsBounds(
      toCalendarDate(date, calendar),
      props,
    );

  const registerDay = (
    key: number,
    node: HTMLButtonElement | null,
  ) => {
    if (node) {
      dayRefs.current.set(key, node);
    } else {
      dayRefs.current.delete(key);
    }
  };

  useLayoutEffect(() => {
    const key = pendingFocus.current;

    if (key === null) {
      return;
    }

    const node = dayRefs.current.get(key);

    if (node && !node.disabled) {
      node.focus();
    }

    pendingFocus.current = null;
  });

  const setPreviewDate = (
    date: DateObject | null,
  ) => {
    if (date && !canPreview) {
      return;
    }

    const next = date
      ? toCalendarDate(date, calendar)
      : null;

    setPreviewDateState((previous) => {
      if (!previous && !next) {
        return previous;
      }

      if (
        previous &&
        next &&
        sameCalendarDate(previous, next)
      ) {
        return previous;
      }

      return next;
    });
  };

  const changeMonth = (date: DateObject) => {
    if (!canNavigateMonth(date)) {
      return;
    }

    const next = toCalendarDate(
      clampCalendarDate(date, props),
      calendar,
    );

    setVisibleDate(next);
    setFocusedDate(toCalendarDate(next));
    setPreviewDateState(null);
  };

  const moveFocus = (date: DateObject) => {
    if (isUnavailable(date)) {
      return;
    }

    const next = toCalendarDate(date, calendar);

    pendingFocus.current =
      dayNumber(toNativeDate(next));

    setVisibleDate(next);
    setFocusedDate(toCalendarDate(next));
    setPreviewDate(next);
  };

  const goToToday = () => {
    if (disabled) {
      return;
    }

    const target = toCalendarDate(
      clampCalendarDate(today, props),
      calendar,
    );

    if (!isUnavailable(target)) {
      moveFocus(target);
    } else {
      changeMonth(target);
    }
  };

  const selectDate = (date: DateObject) => {
    if (
      disabled ||
      readOnly ||
      isUnavailable(date)
    ) {
      return;
    }

    const next = toCalendarDate(date, calendar);
    const nativeDate = toNativeDate(next);

    setFocusedDate(toCalendarDate(next));
    setVisibleDate(toCalendarDate(next));
    setPreviewDateState(null);

    if (props.mode === 'range') {
      const nextRange: DateRange =
        !selectedRange.from ||
        selectedRange.to ||
        compareCalendarDates(
          next,
          selectedRange.from,
        ) <= 0
          ? {
              from: nativeDate,
              to: null,
            }
          : {
              from: copyDate(selectedRange.from),
              to: nativeDate,
            };

      if (props.value === undefined) {
        setInternalRange(cloneRange(nextRange));
      }

      props.onChange?.(cloneRange(nextRange));
      return;
    }

    if (props.value === undefined) {
      setInternalDate(copyDate(nativeDate));
    }

    props.onChange?.(copyDate(nativeDate));
  };

  const clear = () => {
    if (disabled || readOnly) {
      return;
    }

    setPreviewDateState(null);

    if (props.mode === 'range') {
      if (props.value === undefined) {
        setInternalRange(cloneRange(EMPTY_DATE_RANGE));
      }

      props.onChange?.(cloneRange(EMPTY_DATE_RANGE));
      return;
    }

    if (props.value === undefined) {
      setInternalDate(null);
    }

    props.onChange?.(null);
  };

  const context: CalendarContextValue = {
    calendar,
    dir,
    size,
    variant,
    labels,
    month,
    focusedDate: toCalendarDate(focusedDate, calendar),
    today,
    selectedDate,
    selectedRange,
    previewDate: canPreview ? previewDate : null,
    mode,
    disabled,
    readOnly,
    rangePreview,
    showMonthYearSelectors,
    weekStartsOn,
    weekendDays,
    showPersianHolidays,
    getHolidays,
    outsideMonthDays,
    constraints: {
      minDate: props.minDate,
      maxDate: props.maxDate,
      isDateDisabled: props.isDateDisabled,
    },
    headingId,
    gridRef,
    registerDay,
    isUnavailable,
    canNavigateMonth,
    changeMonth,
    moveFocus,
    goToToday,
    setPreviewDate,
    selectDate,
    clear,
    renderDay,
    getDayMetadata,
  };

  return (
    <CalendarContext.Provider value={context}>
      <div
        dir={dir}
        aria-disabled={disabled || undefined}
        className={cn(
          calendarVariants({ size }),
          calendarChromeVariants({ variant }),
          className,
        )}
      >
        {children ?? (
          <>
            <CalendarHeader />
            <CalendarGrid />
            <CalendarFooter />
          </>
        )}
      </div>
    </CalendarContext.Provider>
  );
}

export function Calendar(props: CalendarProps) {
  return <CalendarRoot {...props} />;
}

export default Calendar;
