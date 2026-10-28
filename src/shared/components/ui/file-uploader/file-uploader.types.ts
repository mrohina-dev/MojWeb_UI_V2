import * as React from "react";
import type { ButtonVariantProps } from "@/shared/components/ui/button";

export type ComponentVariant =
  | "default"
  | "primary"
  | "secondary"
  | "ghost"
  | "lightPrimary"
  | "destructive"
  | "success"
  | "warning"
  | "muted";

export type FileUploaderSize = "xs" | "sm" | "default" | "lg" | "xl" | "full";

export type FileUploaderDisplayMode = "input" | "button";

/**
 * نحوه نمایش لیست فایل‌های انتخاب‌شده در حالت چندتایی:
 * - none: فقط بج تک‌خطی +N با تولتیپ
 * - dialog: باز شدن دیالوگ کامل فایل‌ها با کلیک روی +N یا دکمه لیست
 * - bottom: نمایش لیست کارت‌های فایل در زیر اینپوت
 * - side: نمایش لیست کارت‌های فایل در کنار اینپوت
 */
export type FileUploaderFileListMode = "none" | "dialog" | "bottom" | "side";

export interface FileValidationError {
  file: File;
  type: "maxSize" | "accept" | "maxFiles";
  message: string;
}

export interface FileUploaderProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "value" | "defaultValue" | "type"
  > {
  /**
 * جهت‌گیری متن و المان‌ها (RTL یا LTR)
 * @default 'rtl'
 */
  dir?: "rtl" | "ltr";
  /**
   * حالت نمایش کامپوننت: به شکل اینپوت یا فقط دکمه بارگذاری
   * @default 'input'
   */
  displayMode?: FileUploaderDisplayMode;
  /**
   * حالت نمایش لیست فایل‌های چندتایی با امکان حذف و پیش‌نمایش تکی
   * @default 'none'
   */
  fileListMode?: FileUploaderFileListMode;
  /**
   * واریانت رنگی استایل کانتینر فیلد آپلودر
   * @default 'primary'
   */
  variant?: ComponentVariant;
  /**
   * فایل‌های انتخاب‌شده (حالت کنترل‌شده)
   */
  value?: File[];
  /**
   * فایل‌های اولیه (حالت غیرکنترل‌شده)
   */
  defaultValue?: File[];
  /**
   * کال‌بک تغییر لیست فایل‌ها
   */
  onValueChange?: (files: File[]) => void;
  /**
   * برچسب بالای فیلد
   */
  label?: React.ReactNode;
  /**
   * متن راهنما در زیر فیلد
   */
  helperText?: React.ReactNode;
  /**
   * پیام خطا
   */
  error?: string;
  /**
   * متن پیش‌فرض داخل اینپوت
   * @default 'انتخاب یا رها کردن فایل...'
   */
  placeholder?: string;
  /**
   * عنوان دکمه انتخاب فایل
   * @default 'انتخاب فایل'
   */
  buttonText?: string;
  /**
   * واریانت دکمه انتخاب فایل مطابق با کامپوننت Button
   */
  buttonVariant?: NonNullable<ButtonVariantProps["variant"]>;
  /**
   * سایز المان فیلد آپلودر
   * @default 'default'
   */
  size?: FileUploaderSize;
  /**
   * امکان انتخاب همزمان چند فایل
   * @default false
   */
  multiple?: boolean;
  /**
   * حداکثر تعداد فایل‌های مجاز
   */
  maxFiles?: number;
  /**
   * حداکثر حجم مجاز هر فایل به بایت
   */
  maxSize?: number;
  /**
   * فعال‌سازی امکان کشیدن و رها کردن فایل‌ها (Drag & Drop)
   * @default true
   */
  enableDragDrop?: boolean;
  /**
   * نمایش دکمه حذف فایل‌ها
   * @default true
   */
  showClearButton?: boolean;
  /**
   * نمایش دکمه پیش‌نمایش در صورت انتخاب فایل‌های تصویری یا PDF
   * @default true
   */
  showPreviewButton?: boolean;
  /**
   * آیکون ابتدایی سفارشی
   */
  iconStart?: React.ReactNode;
  /**
   * اسلات اکشن برای تزریق دکمه‌های دلخواه (مانند دکمه ارسال به سرور)
   */
  actionSlot?: React.ReactNode | ((files: File[], currentFile?: File) => React.ReactNode);
  /**
   * رندر خالص بدون برچسب و پیام خطای بیرونی
   * @default false
   */
  plain?: boolean;
  /**
   * کلاس سفارشی برای کانتینر کلی
   */
  wrapperClassName?: string;
  /**
   * کال‌بک زمان بروز خطای اعتبارسنجی فایل‌ها
   */
  onValidationError?: (errors: FileValidationError[]) => void;
}

export interface FileUploaderPreviewDialogProps {
  files?: File[];
  file?: File | null;
  initialIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dir?: "rtl" | "ltr";
}

export interface FileUploaderFilesListDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  files: File[];
  onRemoveFile: (index: number) => void;
  onPreviewFile: (file: File) => void;
  showPreviewButton?: boolean;
  showClearButton?: boolean;
  actionSlot?: React.ReactNode | ((files: File[], currentFile?: File) => React.ReactNode);
  disabled?: boolean;
}

export interface FileUploaderItemListProps {
  files: File[];
  onRemoveFile: (index: number, e?: React.MouseEvent) => void;
  onPreviewFile: (file: File, e?: React.MouseEvent) => void;
  showPreviewButton?: boolean;
  showClearButton?: boolean;
  actionSlot?: React.ReactNode | ((files: File[], currentFile?: File) => React.ReactNode);
  disabled?: boolean;
  className?: string;
}