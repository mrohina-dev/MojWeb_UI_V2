import { cn } from '@/shared/lib/utils';

import {
  calendarCellVariants,
  calendarDayVariants,
} from '../date-picker.variants';

import {
  copyDate,
  dayNumber,
  toNativeDate,
} from '../date-picker.utils';

import {
  useCalendarContext,
} from './calendar.context';

import {
  getDayDescription,
} from './calendar.utils';

import type {
  CalendarDayProps,
} from './calendar.types';

export function CalendarDay({
  date,
  state,
  tabStop,
  onKeyDown,
}: CalendarDayProps) {
  const {
    headingId,
    readOnly,
    registerDay,
    selectDate,
    setPreviewDate,
    renderDay,
    getDayMetadata,
  } = useCalendarContext();

  const nativeDate = toNativeDate(date);
  const key = dayNumber(nativeDate);

  const metadata = getDayMetadata?.(
    copyDate(nativeDate),
    {
      ...state,
      holidayTitles: [...state.holidayTitles],
    },
  );

  const description = getDayDescription(
    state.holidayTitles,
    metadata?.description,
  );

  const descriptionId =
    `${headingId}-day-${key}-description`;

  return (
    <td
      role="gridcell"
      aria-selected={state.selected || state.inRange}
      aria-disabled={state.disabled || undefined}
      className={calendarCellVariants({
        inRange: state.inRange,
        rangeStart: state.rangeStart,
        rangeEnd: state.rangeEnd,
        preview: state.preview,
        previewStart: state.previewStart,
        previewEnd: state.previewEnd,
      })}
    >
      <button
        ref={(node) => {
          registerDay(key, node);
        }}
        type="button"
        data-day={key}
        data-preview={state.preview || undefined}
        data-weekend={state.weekend || undefined}
        data-holiday={state.holiday || undefined}
        data-outside-month={state.outsideMonth || undefined}
        tabIndex={tabStop ? 0 : -1}
        disabled={state.disabled}
        aria-disabled={readOnly || undefined}
        aria-label={date.format('dddd D MMMM YYYY')}
        aria-describedby={
          description ? descriptionId : undefined
        }
        aria-current={state.today ? 'date' : undefined}
        className={cn(
          calendarDayVariants({
            selected: state.selected,
            today: state.today,
            outsideMonth: state.outsideMonth,
            weekend: state.weekend && !state.selected,
            holiday: state.holiday && !state.selected,
            preview: state.preview,
          }),
          metadata?.className,
        )}
        onClick={() => selectDate(date)}
        onFocus={() => setPreviewDate(date)}
        onPointerEnter={(event) => {
          if (event.pointerType !== 'touch') {
            setPreviewDate(date);
          }
        }}
        onKeyDown={(event) => onKeyDown(event, date)}
        title={description || undefined}
      >
        {renderDay
          ? renderDay(
              copyDate(nativeDate),
              {
                ...state,
                holidayTitles: [...state.holidayTitles],
              },
            )
          : date.format('D')}

        {metadata?.marker != null && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0.5 flex justify-center"
          >
            {metadata.marker}
          </span>
        )}
      </button>

      {description && (
        <span
          id={descriptionId}
          className="sr-only"
        >
          {description}
        </span>
      )}
    </td>
  );
}
