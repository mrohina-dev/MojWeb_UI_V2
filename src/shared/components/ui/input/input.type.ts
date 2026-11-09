import type { ComponentProps, ReactNode } from "react";
import { type VariantProps } from "class-variance-authority";
import { inputVariants } from "./input.variants";

export interface InputProps
  extends Omit<ComponentProps<"input">, "size">,
    VariantProps<typeof inputVariants> {
  /**
   * جهت چیدمان (پیش‌فرض rtl با پشتیبانی کامل از ltr)
   * @default "rtl"
   */
  dir?: "rtl" | "ltr";
  /**
   * برچسب ورودی در فرم‌ها
   */
  label?: string;
  /**
   * متن راهنما در زیر فیلد
   */
  helperText?: string;
  /**
   * متن خطای اعتبارسنجی
   */
  error?: string;
  /**
   * آیکون در سمت شروع (در RTL سمت راست، در LTR سمت چپ)
   */
  iconStart?: ReactNode;
  /**
   * آیکون در سمت پایان (در RTL سمت چپ، در LTR سمت راست)
   */
  iconEnd?: ReactNode;
  /**
   * حذف Wrapper، Label و پیام‌های زیرین برای سلول‌های جدول و فیلترها
   */
  plain?: boolean;
  /**
   * استایل شبیه اکسل برای ویرایش مستقیم درون سلول‌های جدول
   */
  isTableInline?: boolean;
  /**
   * کلاس سفارشی برای Wrapper بیرونی
   */
  wrapperClassName?: string;
}
