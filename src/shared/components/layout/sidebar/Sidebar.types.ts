import * as React from 'react';

export type SidebarState = 'expanded' | 'collapsed';
export type SidebarVariant = 'default' | 'primary';
export type SidebarCollapseMode = 'mini' | 'hidden';
export type SidebarSubGroupStyle = 'line' | 'card';

/**
 * نوع آیکون‌پذیر در سایدبار:
 * ۱. رشته (مثل 'Files'، 'Upload' یا 'Hash' برای مپ شدن از دیکشنری)
 * ۲. کامپوننت ری‌اکت (مثل Landmark)
 * ۳. المنت/ReactNode ساخته‌شده (مثل <svg> یا JSX)
 */
export type SidebarIconType =
  | string
  | React.ComponentType<{ className?: string }>
  | React.ReactNode;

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
  icon?: SidebarIconType;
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
  title?: string;
  items: SidebarNavItem[];
}

/** ساختار خام JSON دریافتی از بک‌اند */
export interface SidebarRawModuleConfig {
  title: string;
  icon?: SidebarIconType;
  groups: SidebarNavGroup[];
}

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SidebarVariant;
  collapseMode?: SidebarCollapseMode;
  subGroupStyle?: SidebarSubGroupStyle;
  showToggle?: boolean;
  headerTitle?: string;
  headerIcon?: SidebarIconType;
  headerExtra?: React.ReactNode;
  footer?: React.ReactNode;
  footerClassName?: string;
  groups?: SidebarNavGroup[];
  /** پشتیبانی مستقیم از JSON خام بک‌اند */
  rawConfig?: SidebarRawModuleConfig | Record<string, SidebarRawModuleConfig>;
  activeModuleKey?: string;
  /** دیکشنری سفارشی آیکون‌ها برای مپ کردن رشته‌ها */
  customIconMap?: Record<string, React.ComponentType<{ className?: string }>>;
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
  customIconMap?: Record<string, React.ComponentType<{ className?: string }>>;
}
