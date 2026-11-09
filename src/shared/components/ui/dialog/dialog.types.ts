import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode, RefObject } from 'react';
import type { Dialog as BaseUIDialog } from '@base-ui/react/dialog';
import type { VariantProps } from 'class-variance-authority';
import type { dialogContentVariants } from './dialog.variants';

export type BaseDialogProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Root>;
export type DialogTriggerProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Trigger>;
export type DialogPortalProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Portal>;
export type DialogBackdropProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Backdrop>;
export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>;
export type DialogFooterProps = HTMLAttributes<HTMLDivElement>;
export type DialogTitleProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Title>;
export type DialogDescriptionProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Description>;
export type DialogCloseProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Close>;

export interface DialogContentProps
  extends ComponentPropsWithoutRef<typeof BaseUIDialog.Popup>,
    VariantProps<typeof dialogContentVariants> {
  /**
   * آیا دکمه ضربدر بستن نمایش داده شود؟
   * @default true
   */
  showCloseButton?: boolean;
  /**
   * نمایش دکمه بزرگ‌نمایی / تمام‌صفحه
   * @default false
   */
  showMaximizeButton?: boolean;
  /**
   * وضعیت تمام‌صفحه بودن (کنترل‌شده)
   */
  isMaximized?: boolean;
  /**
   * مقدار اولیه تمام‌صفحه در حالت کنترل‌نشده
   * @default false
   */
  defaultMaximized?: boolean;
  /**
   * رویداد تغییر وضعیت تمام‌صفحه
   */
  onMaximizedChange?: (maximized: boolean) => void;
  /**
   * امکان جابه‌جا کردن دیالوگ با درگ کردن ناحیه هدر / پدینگ
   * @default false
   */
  draggable?: boolean;
  /**
   * کانتینر پورتال سفارشی
   */
  container?: HTMLElement | RefObject<HTMLElement | null> | null;
}

// تایپ کامپوننت اصلی و سطح بالا (Dialog)
export interface DialogProps extends BaseDialogProps {
  /**
   * المنتی که با کلیک روی آن دیالوگ باز می‌شود (اختیاری)
   */
  trigger?: ReactNode;
  /**
   * عنوان دیالوگ
   */
  title?: ReactNode;
  /**
   * توضیحات دیالوگ
   */
  description?: ReactNode;
  /**
   * بخش دکمه‌ها یا محتوای فوتر
   */
  footer?: ReactNode;
  /**
   * محتوای اصلی داخل دیالوگ
   */
  children?: ReactNode;
  /**
   * سایز دیالوگ
   * @default 'default'
   */
  size?: VariantProps<typeof dialogContentVariants>['size'];
  /**
   * آیا دکمه ضربدر بستن نمایش داده شود؟
   * @default true
   */
  showCloseButton?: boolean;
    /**
   * نمایش دکمه تمام‌صفحه / بزرگ‌نمایی در هدر پنجره
   */
  showMaximizeButton?: boolean;
  /**
   * وضعیت کنترل‌شده تمام‌صفحه بودن
   */
  isMaximized?: boolean;
  defaultMaximized?: boolean;
  onMaximizedChange?: (maximized: boolean) => void;
  /**
   * امکان جابه‌جایی دیالوگ با موس
   * @default false
   */
  draggable?: boolean;
  contentClassName?: string;
}
