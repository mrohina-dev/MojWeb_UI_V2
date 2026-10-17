import * as React from 'react';
import type {
  DropdownMenuItemConfig,
  DropdownMenuGroupConfig,
  DropdownMenuVariant,
  ComponentSize,
} from '@/shared/components/ui/dropdown-menu/dropdown-menu.types';
import type { SidebarFooterDropdownVariantsProps } from './SidebarFooterDropdown.variants';

export interface SidebarGridAppItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconClassName?: string;
  badge?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface SidebarFooterDropdownProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
    SidebarFooterDropdownVariantsProps {
  /**
   * نوع چیدمان محتوای منو
   * @default 'list'
   */
  layout?: 'list' | 'grid';

  /** آیکون یا آواتار دکمه‌ی تریگر */
  icon?: React.ReactNode;

  /** عنوان اصلی تریگر */
  label?: React.ReactNode;

  /** توضیح تکمیلی تریگر */
  sublabel?: React.ReactNode;

  /** آیکون انتهای تریگر؛ پیش‌فرض ChevronsUpDown */
  endIcon?: React.ReactNode;

  /** آیتم‌های حالت لیستی */
  items?: (DropdownMenuItemConfig | DropdownMenuGroupConfig)[];

  /** آیتم‌های حالت گرید */
  gridApps?: SidebarGridAppItem[];

  /** عنوان بالای پنل گرید */
  gridTitle?: string;

  /** اکشن پایین پنل گرید */
  gridFooterAction?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  };

  /** محتوای سفارشی در صورت استفاده از layout="list" */
  children?: React.ReactNode;

  /** سایز منوی لیستی */
  menuSize?: ComponentSize;

  /** تم منوی DropdownMenu */
  menuVariant?: DropdownMenuVariant;

  /** جهت باز شدن پاپ‌آپ */
  side?: 'top' | 'right' | 'bottom' | 'left';

  /** تراز پاپ‌آپ */
  align?: 'start' | 'center' | 'end';

  /** فاصله‌ی پاپ‌آپ از تریگر */
  sideOffset?: number;

  /** غیرفعال‌کردن تریگر */
  disabled?: boolean;

  /** override وضعیت مینی بودن سایدبار */
  isCollapsed?: boolean;
  
  /** کلاس سفارشی تریگر */
  triggerClassName?: string;

  /** کلاس سفارشی محتوای پاپ‌آپ */
  contentClassName?: string;
}
