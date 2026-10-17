import * as React from 'react';

export type SidebarState = 'expanded' | 'collapsed';
export type SidebarVariant = 'default' | 'primary';
export type SidebarCollapseMode = 'mini' | 'hidden';
/**
 * استایل تفکیک آیتم‌های تودرتو (زیرمنو):
 * - line: خط راهنمای عمودی در سمت راست/چپ
 * - card: کانتینر کارتی با سایه ملایم و پس‌زمینه ظریف
 */
export type SidebarSubGroupStyle = 'line' | 'card';

export interface SidebarContextValue {
  state: SidebarState;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean | ((prev: boolean) => boolean)) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
  collapseMode: SidebarCollapseMode;
  subGroupStyle?: SidebarSubGroupStyle;
}

export interface SidebarProviderProps {
  defaultCollapsed?: boolean;
  isCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseMode?: SidebarCollapseMode;
  storageKey?: string;
  subGroupStyle?: SidebarSubGroupStyle;
  children: React.ReactNode;
}

export interface SidebarNavItem {
  id: string;
  title: string;
  icon?: React.ReactNode;
  path?: string;
  badge?: string | number | React.ReactNode;
  badgeVariant?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'destructive'
    | 'outline'
    | 'primary-subtle'
    | 'secondary-subtle';
  disabled?: boolean;
  children?: SidebarNavItem[];
}

export interface SidebarNavGroup {
  id: string;
  /** عنوان گروه (در صورت خالی بودن، آیتم‌ها به صورت فلت و بدون هدر رندر می‌شوند) */
  title?: string;
  items: SidebarNavItem[];
}

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SidebarVariant;
  collapseMode?: SidebarCollapseMode;
  /** استایل تفکیک زیرمنوها (خط عمودی یا کانتینر سایه‌دار کارتی) */
  subGroupStyle?: SidebarSubGroupStyle;
  /** کنترل نمایش دکمه تاگل داخلی سایدبار */
  showToggle?: boolean;
  headerTitle?: string;
  headerIcon?: React.ReactNode;
  headerExtra?: React.ReactNode;
  /** کامپوننت یا محتوای فوتر سایدبار (مانند SidebarFooterDropdown) */
  footer?: React.ReactNode;
  /** کلاس سفارشی برای کانتینر دربرگیرنده فوتر */
  footerClassName?: string;
  groups?: SidebarNavGroup[];
  currentPath?: string;
  onNavigate?: (item: SidebarNavItem) => void;
}

export interface SidebarToggleProps {
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'menu';
}

export interface SidebarNavItemRowProps {
  item: SidebarNavItem;
  variant?: SidebarVariant;
  subGroupStyle?: SidebarSubGroupStyle;
  currentPath?: string;
  onNavigate?: (item: SidebarNavItem) => void;
  level?: number;
}
