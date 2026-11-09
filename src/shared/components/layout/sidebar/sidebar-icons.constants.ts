import type { ComponentType } from 'react';

export type SidebarIconComponent = ComponentType<{ className?: string }>;
export type SidebarIconMap = Record<string, SidebarIconComponent>;

/**
 * نقشه پیش‌فرض خالی است تا هیچ ایمپورت ناخواسته‌ای به باندل تحمیل نشود.
 * هر پروژه یا ماژول فقط آیکون‌های مصرفی خود را پاس می‌دهد.
 */
export const DEFAULT_SIDEBAR_ICON_MAP: SidebarIconMap = {};
