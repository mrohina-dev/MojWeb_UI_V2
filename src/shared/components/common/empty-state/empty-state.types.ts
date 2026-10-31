import type { HTMLAttributes, ReactNode } from 'react';

export type ComponentSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl' | 'full';

export type ComponentVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'lightPrimary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'muted';

export type TextVariant =
  | 'default'
  | 'muted'
  | 'primary'
  | 'secondary'
  | 'destructive'
  | 'gradient';

export type EmptyStateAppearance = 'minimal' | 'soft' | 'outlined';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  /** متن اصلی وضعیت خالی */
  message?: ReactNode;
  /** توضیح تکمیلی اختیاری */
  description?: ReactNode;
  /** آیکون دلخواه؛ در صورت عدم ارسال، آیکون Inbox نمایش داده می‌شود */
  icon?: ReactNode;
  /** محتوای اختیاری مثل دکمه */
  action?: ReactNode;
  /** مدل ظاهری کامپوننت */
  appearance?: EmptyStateAppearance;
  /** رنگ پس‌زمینه و آیکون */
  variant?: ComponentVariant;
  /** رنگ متن پیام اصلی */
  textVariant?: TextVariant;
  /** اندازه کامپوننت */
  size?: ComponentSize;
  /** کلاس اضافه برای قاب آیکون */
  iconClassName?: string;
}
