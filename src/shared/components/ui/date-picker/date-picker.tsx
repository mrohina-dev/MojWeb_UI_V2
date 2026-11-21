import {
  useId,
  useRef,
  useState,
} from 'react';

import {
  CalendarDays,
  Check,
  X,
} from 'lucide-react';

import { cn } from '@/shared/lib/utils';

import { Input } from '../input';
import { Label } from '../label';
import { Button } from '../button';
import { SimpleTooltip } from '../tooltip';

import {
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
} from '../popover';

import {
  CalendarRoot,
  CalendarHeader,
  CalendarGrid,
  CalendarFooter,
} from './calendar';

import {
  assertValidConstraints,
  assertValidDate,
  assertValidRange,
  cloneRange,
  copyDate,
  EMPTY_DATE_RANGE,
  formatDisplayDate,
  getDefaultLabels,
  isDateUnavailable,
} from './date-picker.utils';

import type {
  CalendarBaseProps,
  DatePickerProps,
  DateRange,
} from './date-picker.types';

import {
  calendarControlSizes,
} from './date-picker.variants';

export function DatePicker(props: DatePickerProps) {
  const {
    id,
    name,
    label,
    helperText,
    error,
    required,
    disabled = false,
    readOnly = false,
    calendar = 'persian',
    dir = 'rtl',
    size = 'default',
    className,
    wrapperClassName,
    contentClassName,
    plain = false,
    isTableInline = false,
    iconStart,
    iconEnd,
    displayFormat = 'YYYY/MM/DD',
    clearable = true,
    showToday = true,
    showSelectToday = false,
    showClose = false,
    requireConfirmation = false,
    defaultOpen = false,
    onOpenChange,
    onBlur,
    onFocus,
    ref,
  } = props;

  const controls = calendarControlSizes[size];

  assertValidConstraints(props);

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const [internalOpen, setInternalOpen] =
    useState(defaultOpen);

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

  const singleValue =
    props.mode !== 'range'
      ? props.value !== undefined
        ? props.value
        : internalDate
      : null;

  const rangeValue =
    props.mode === 'range'
      ? props.value !== undefined
        ? props.value
        : internalRange
      : EMPTY_DATE_RANGE;

  if (props.mode === 'range') {
    assertValidRange(rangeValue);
  } else if (singleValue) {
    assertValidDate(
      singleValue,
      'Invalid selected date.',
    );
  }

  const [draftDate, setDraftDate] =
    useState<Date | null>(() =>
      singleValue ? copyDate(singleValue) : null,
    );

  const [draftRange, setDraftRange] =
    useState<DateRange>(() => cloneRange(rangeValue));

  const open =
    !disabled &&
    !readOnly &&
    (props.open ?? internalOpen);

  const [previousOpen, setPreviousOpen] =
    useState(open);

  /**
   * تغییر شرطی state همین کامپوننت:
   * بازشدن کنترل‌شده و غیرکنترل‌شده یک نشست تازه می‌سازند.
   */
  if (previousOpen !== open) {
    setPreviousOpen(open);

    if (open) {
      setDraftDate(
        singleValue ? copyDate(singleValue) : null,
      );
      setDraftRange(cloneRange(rangeValue));
    }
  }

  const labels = {
    ...getDefaultLabels(calendar),
    ...props.labels,
  };

  const formatDisplay = (date: Date) =>
    formatDisplayDate(date, {
      calendar,
      format: displayFormat,
    });

  const displayValue =
    props.mode === 'range'
      ? [
          rangeValue.from
            ? formatDisplay(rangeValue.from)
            : '',
          rangeValue.to
            ? formatDisplay(rangeValue.to)
            : '',
        ]
          .filter(Boolean)
          .join(' — ')
      : singleValue
        ? formatDisplay(singleValue)
        : '';

  const placeholder =
    props.placeholder ??
    (props.mode === 'range'
      ? labels.chooseRange
      : labels.chooseDate);

  const describedBy =
    [
      props['aria-describedby'],
      !plain && error
        ? errorId
        : !plain && helperText
          ? helperId
          : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined;

  const changeOpen = (nextOpen: boolean) => {
    if (nextOpen && (disabled || readOnly)) {
      return;
    }

    if (nextOpen && !open) {
      setDraftDate(
        singleValue ? copyDate(singleValue) : null,
      );
      setDraftRange(cloneRange(rangeValue));
    }

    if (props.open === undefined) {
      setInternalOpen(nextOpen);
    }

    if (!nextOpen && open) {
      onBlur?.();
    }

    onOpenChange?.(nextOpen);
  };

  const commitSingle = (next: Date | null) => {
    if (
      props.mode === 'range' ||
      disabled ||
      readOnly
    ) {
      return;
    }

    if (props.value === undefined) {
      setInternalDate(next ? copyDate(next) : null);
    }

    props.onChange?.(next ? copyDate(next) : null);
  };

  const commitRange = (next: DateRange) => {
    if (
      props.mode !== 'range' ||
      disabled ||
      readOnly
    ) {
      return;
    }

    assertValidRange(next);

    if (props.value === undefined) {
      setInternalRange(cloneRange(next));
    }

    props.onChange?.(cloneRange(next));
  };

  const changeSingle = (next: Date | null) => {
    if (requireConfirmation) {
      setDraftDate(next ? copyDate(next) : null);
      return;
    }

    commitSingle(next);
    changeOpen(false);
  };

  const changeRange = (next: DateRange) => {
    assertValidRange(next);

    if (requireConfirmation) {
      setDraftRange(cloneRange(next));
      return;
    }

    commitRange(next);

    const isEmpty = !next.from && !next.to;
    const isComplete = Boolean(next.from && next.to);

    if (isEmpty || isComplete) {
      changeOpen(false);
    }
  };

  const canConfirm =
    !disabled &&
    !readOnly &&
    (props.mode === 'range'
      ? !draftRange.from && !draftRange.to
        ? true
        : Boolean(
            draftRange.from &&
              draftRange.to &&
              !isDateUnavailable(draftRange.from, props) &&
              !isDateUnavailable(draftRange.to, props),
          )
      : !draftDate ||
        !isDateUnavailable(draftDate, props));

  const confirm = () => {
    if (!canConfirm) {
      return;
    }

    if (props.mode === 'range') {
      commitRange(draftRange);
    } else {
      commitSingle(draftDate);
    }

    changeOpen(false);
  };

  const calendarBaseProps = {
    calendar,
    dir,
    size,
    disabled,
    readOnly,
    minDate: props.minDate,
    maxDate: props.maxDate,
    isDateDisabled: props.isDateDisabled,
    labels: props.labels,
    defaultVisibleDate: props.defaultVisibleDate,
    renderDay: props.renderDay,
    getDayMetadata: props.getDayMetadata,
    weekStartsOn: props.weekStartsOn,
    weekendDays: props.weekendDays,
    showPersianHolidays: props.showPersianHolidays,
    getHolidays: props.getHolidays,
    outsideMonthDays: props.outsideMonthDays,
    rangePreview: props.rangePreview,
    showMonthYearSelectors: props.showMonthYearSelectors,
  } satisfies CalendarBaseProps;

  const calendarContent = (
    <>
      <CalendarHeader
        actions={
          showClose ? (
            <SimpleTooltip
              content={labels.close}
              side="top"
              size="sm"
            >
              <Button
                type="button"
                variant="ghost"
                size={controls.buttonSize}
                iconOnly
                shape="square"
                aria-label={labels.close}
                className="text-muted-foreground hover:text-foreground"
                onClick={() => changeOpen(false)}
              >
                <X />
              </Button>
            </SimpleTooltip>
          ) : undefined
        }
      />

      <CalendarGrid />

      <CalendarFooter
        showToday={showToday}
        showSelectToday={showSelectToday}
        clearable={clearable}
        actions={
          requireConfirmation ? (
            <Button
              type="button"
              variant="primary"
              size={controls.buttonSize}
              className="gap-1 px-2 shadow-none"
              disabled={!canConfirm}
              iconStart={<Check />}
              onClick={confirm}
            >
              {labels.confirm}
            </Button>
          ) : undefined
        }
      />
    </>
  );

  const inputSize = size === 'xl' ? 'lg' : size;

  const field = (
    <PopoverRoot
      open={open}
      onOpenChange={changeOpen}
    >
      <div
        dir={dir}
        className="relative w-full"
      >
        <Input
          ref={ref}
          id={inputId}
          name={name}
          value={displayValue}
          type="text"
          readOnly
          disabled={disabled}
          plain
          size={inputSize}
          dir={dir}
          isTableInline={isTableInline}
          error={error}
          placeholder={placeholder}
          tabIndex={-1}
          aria-label={
            props['aria-label'] ?? label ?? placeholder
          }
          aria-describedby={describedBy}
          aria-required={required}
          aria-invalid={Boolean(error)}
          iconStart={iconStart}
          iconEnd={
            iconEnd ?? <CalendarDays className="size-4" />
          }
          className={cn(
            'cursor-pointer caret-transparent',
            size === 'xl' &&
              'h-14 rounded-xl px-5 text-lg',
            readOnly && 'cursor-default',
            className,
          )}
          onFocus={() => {
            triggerRef.current?.focus();
          }}
        />

        <PopoverTrigger
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={
            [
              props['aria-label'] ?? label ?? placeholder,
              displayValue,
            ]
              .filter(Boolean)
              .join(': ')
          }
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={cn(
            'absolute inset-0 z-10 w-full rounded-lg',
            'focus-visible:ring-2 focus-visible:ring-ring',
            'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            readOnly && 'cursor-default',
          )}
          onFocus={onFocus}
          onBlur={(event) => {
            if (
              !open &&
              !popupRef.current?.contains(event.relatedTarget)
            ) {
              onBlur?.();
            }
          }}
        />
      </div>

      <PopoverContent
        ref={popupRef}
        dir={dir}
        size="auto"
        align="start"
        className={cn(
          'box-border w-max min-w-0',
          'max-w-[calc(100vw-1rem)]',
          'p-2 text-start',
          contentClassName,
        )}
      >
        <PopoverTitle className="sr-only">
          {props.mode === 'range'
            ? labels.chooseRange
            : labels.chooseDate}
        </PopoverTitle>

        {open && (
          props.mode === 'range' ? (
            <CalendarRoot
              key={`range-${calendar}`}
              {...calendarBaseProps}
              mode="range"
              value={
                requireConfirmation
                  ? draftRange
                  : rangeValue
              }
              onChange={changeRange}
            >
              {calendarContent}
            </CalendarRoot>
          ) : (
            <CalendarRoot
              key={`single-${calendar}`}
              {...calendarBaseProps}
              mode="single"
              value={
                requireConfirmation
                  ? draftDate
                  : singleValue
              }
              onChange={changeSingle}
            >
              {calendarContent}
            </CalendarRoot>
          )
        )}
      </PopoverContent>
    </PopoverRoot>
  );

  if (plain) {
    return field;
  }

  return (
    <div
      dir={dir}
      className={cn(
        'flex w-full flex-col gap-1.5 text-start',
        wrapperClassName,
      )}
    >
      {label && (
        <Label
          htmlFor={inputId}
          disabled={disabled}
          hasError={Boolean(error)}
          required={required}
          onClick={() => {
            triggerRef.current?.focus();
          }}
        >
          {label}
        </Label>
      )}

      {field}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-start text-xs font-medium text-destructive"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={helperId}
          className="text-start text-xs text-muted-foreground"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export default DatePicker;
