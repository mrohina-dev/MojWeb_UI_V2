import type { ReactNode } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { headerVariants } from './Header.variants';

export interface HeaderLogo {
  src: string;
  alt: string;
  /** فقط برای لوگوهای تک‌رنگ؛ رنگ لوگو از متن هدر گرفته می‌شود. */
  monochrome?: boolean;
}

export interface HeaderActions {
  themeToggle?: boolean;
  notifications?: boolean;
  messages?: boolean;
  logout?: boolean;
}

export interface HeaderProps extends VariantProps<typeof headerVariants> {
  className?: string;
  title?: ReactNode;
  /** با null می‌توان لوگو را مخفی کرد. */
  logo?: HeaderLogo | null;
  /** اگر مشخص نشود، جهت از layout به ارث می‌رسد. */
  dir?: 'rtl' | 'ltr';
  /** هر اکشن به‌صورت پیش‌فرض نمایش داده می‌شود. */
  actions?: HeaderActions;
  showSidebarToggle?: boolean;
  hasSidebar?: boolean;
  unreadNotificationsCount?: number;
  unreadMessagesCount?: number;
  onSidebarToggle?: () => void;
  onNotificationsClick?: () => void;
  onMessagesClick?: () => void;
  onLogout?: () => void;
}
