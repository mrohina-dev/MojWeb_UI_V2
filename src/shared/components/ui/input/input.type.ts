import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import type { inputVariants } from "./input.variants";

export interface InputProps
  extends Omit<ComponentProps<"input">, "size">,
    VariantProps<typeof inputVariants> {
  /** جهت فیلد و جای‌گیری آیکون‌ها؛ پیش‌فرض rtl. */
  dir?: "rtl" | "ltr";
  /** برچسب ورودی در فرم. */
  label?: string;
  /** متن راهنما در زیر فیلد. */
  helperText?: string;
  /** پیام خطای اعتبارسنجی. */
  error?: string;
  /** آیکون ابتدای فیلد؛ راست در RTL و چپ در LTR. */
  iconStart?: ReactNode;
  /** آیکون انتهای فیلد؛ چپ در RTL و راست در LTR. */
  iconEnd?: ReactNode;
  /** حذف برچسب و پیام‌های زیر فیلد، مثلاً برای جدول یا فیلتر. */
  plain?: boolean;
  /** استایل ویرایش مستقیم در سلول جدول. */
  isTableInline?: boolean;
  /** کلاس سفارشی برای Wrapper بیرونی. */
  wrapperClassName?: string;
}
