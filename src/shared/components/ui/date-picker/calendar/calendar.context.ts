import {
  createContext,
  useContext,
} from 'react';

import type {
  CalendarContextValue,
} from './calendar.types';

export const CalendarContext =
  createContext<CalendarContextValue | null>(null);

export function useCalendarContext(): CalendarContextValue {
  const context = useContext(CalendarContext);

  if (!context) {
    throw new Error(
      'Calendar subcomponents must be rendered inside CalendarRoot.',
    );
  }

  return context;
}
