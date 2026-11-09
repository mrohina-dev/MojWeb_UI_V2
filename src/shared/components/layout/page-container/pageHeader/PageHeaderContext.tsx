import { createContext, useContext } from 'react';
import type { PageHeaderContextType } from './PageHeader.type';

export const PageHeaderContext = createContext<PageHeaderContextType | null>(null);

export function usePageHeader(): PageHeaderContextType {
  const context = useContext(PageHeaderContext);
  if (!context) {
    throw new Error('usePageHeader must be used within a PageHeaderProvider');
  }
  return context;
}
