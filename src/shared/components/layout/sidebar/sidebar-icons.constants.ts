import type * as React from 'react';
import * as LucideIcons from 'lucide-react';

// دیکشنری پیش‌فرض برای دسترسی سریع (O(1))
export const DEFAULT_SIDEBAR_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  ...LucideIcons, // شامل تمام آیکون‌های lucide-react بدون محدودیت!
} as unknown as Record<string, React.ComponentType<{ className?: string }>>;
