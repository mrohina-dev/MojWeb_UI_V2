import type { ComponentPropsWithRef, ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { CheckboxVariantProps } from "./checkbox.variants";

export type CheckboxSize = NonNullable<CheckboxVariantProps["size"]>;
export type CheckboxVariant = NonNullable<CheckboxVariantProps["variant"]>;

export interface CheckboxProps
  extends Omit<
      ComponentPropsWithRef<typeof BaseCheckbox.Root>,
      "size"
    >,
    CheckboxVariantProps {
  /** متن یا المان لیبل کنار چک‌باکس */
  label?: ReactNode;

  /** متن توضیحات کمکی زیر لیبل */
  description?: ReactNode;

  /** وضعیت خطا؛ بر رنگ variant اولویت دارد */
  hasError?: boolean;

  /** جلوگیری از انتشار کلیک به والد، مانند سطر جدول */
  stopPropagation?: boolean;

  /** کلاس اضافی برای نشانگر تیک/منفی */
  indicatorClassName?: string;

  /** کلاس اضافی برای کانتینر لیبل و توضیحات */
  labelWrapperClassName?: string;

  /** کلاس اضافی برای خود لیبل */
  labelClassName?: string;

  /** کلاس اضافی برای متن توضیحات */
  descriptionClassName?: string;
}
