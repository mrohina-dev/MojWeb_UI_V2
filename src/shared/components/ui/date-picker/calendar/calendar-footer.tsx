import { Eraser } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

import { Button } from '@/shared/components/ui/button';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';

import {
  calendarControlSizes,
} from '../date-picker.variants';

import type {
  CalendarFooterProps,
} from '../date-picker.types';

import {
  useCalendarContext,
} from './calendar.context';

export function CalendarFooter({
  className,
  showToday = true,
  showSelectToday = false,
  clearable = true,
  actions,
  children,
  ...props
}: CalendarFooterProps) {
  const {
    size,
    labels,
    today,
    disabled,
    readOnly,
    mode,
    selectedDate,
    selectedRange,
    isUnavailable,
    clear,
    goToToday,
    selectDate,
  } = useCalendarContext();

  const controls = calendarControlSizes[size];

  const hasSelection =
    mode === 'range'
      ? Boolean(selectedRange.from || selectedRange.to)
      : Boolean(selectedDate);

  const hasCustomContent =
    actions != null || children != null;

  if (
    !showToday &&
    !showSelectToday &&
    !clearable &&
    !hasCustomContent
  ) {
    return null;
  }

  return (
    <div
      {...props}
      className={cn(
        'mt-1.5 flex flex-wrap items-center gap-1 border-t pt-1.5',
        className,
      )}
    >
      {showToday && (
        <Button
          type="button"
          variant="lightPrimary"
          outline
          size={controls.buttonSize}
          className="px-2 shadow-none"
          disabled={disabled}
          onClick={goToToday}
        >
          {labels.today}
        </Button>
      )}

      {showSelectToday && (
        <Button
          type="button"
          variant="secondary"
          size={controls.buttonSize}
          className="px-2 shadow-none"
          disabled={
            disabled ||
            readOnly ||
            isUnavailable(today)
          }
          onClick={() => selectDate(today)}
        >
          {labels.selectToday}
        </Button>
      )}

      <div className="ms-auto flex shrink-0 items-center gap-1">
        {clearable && (
          <SimpleTooltip
            content={labels.clear}
            side="top"
            size="sm"
          >
            <Button
              type="button"
              variant="destructive"
              size={controls.buttonSize}
              iconOnly
              shape="square"
              aria-label={labels.clear}
              disabled={
                disabled ||
                readOnly ||
                !hasSelection
              }
              onClick={clear}
            >
              <Eraser />
            </Button>
          </SimpleTooltip>
        )}

        {actions}
      </div>

      {children}
    </div>
  );
}
