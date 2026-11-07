import type { ComponentProps, ReactNode } from "react";
import type { ButtonProps } from "@/shared/components/ui/button";
import type { FilterCollapseBarVariantProps } from "./filter-collapse-bar.variants";

/**
 * سبک‌های مختلف تفکیک بخش دکمه‌های اکشن از فیلدهای فرم
 */
export type FilterCollapseBarActionsStyle =
  | "whitespace"
  | "background"
  | "divider";

/**
 * موقعیت قرارگیری دکمه تاگل فیلترهای بیشتر/کمتر
 */
export type FilterCollapseBarTogglePosition = "floating" | "inline";

export interface FilterCollapseBarProps
  extends Omit<ComponentProps<"div">, "title">,
    FilterCollapseBarVariantProps {
  /**
   * جهت چیدمان کامپوننت
   * @default "rtl"
   */
  dir?: "rtl" | "ltr";

  /**
   * محل قرارگیری دکمه تاگل فیلترهای بیشتر
   * @default "floating"
   */
  togglePosition?: FilterCollapseBarTogglePosition;

  /**
   * فیلدهای فرم (Input, Select, DatePicker و ...)
   */
  children?: ReactNode;

  /**
   * عنوان کادر فیلتر
   */
  title?: ReactNode;

  /**
   * آیکون عنوان فیلتر
   */
  titleIcon?: ReactNode;

  /**
   * استایل بصری بخش اکشن‌ها
   * @default "whitespace"
   */
  actionsStyle?: FilterCollapseBarActionsStyle;

  /**
   * واریانت دکمه جستجو
   */
  searchButtonVariant?: ButtonProps["variant"];

  /**
   * واریانت دکمه پاک‌سازی
   * @default "secondary"
   */
  resetButtonVariant?: ButtonProps["variant"];

  /**
   * سایز دکمه‌های اکشن
   */
  actionButtonsSize?: ButtonProps["size"];

  /**
   * تعداد فیلدهای قابل مشاهده در حالت اولیه/بسته
   * @default 3
   */
  initialVisibleCount?: number;

  /**
   * وضعیت باز/بسته بودن فیلترها (حالت کنترل‌شده)
   */
  expanded?: boolean;

  /**
   * مقدار اولیه باز بودن فیلترها (حالت غیرکنترل‌شده)
   * @default false
   */
  defaultExpanded?: boolean;

  /**
   * رویداد تغییر حالت باز/بسته شدن فیلترها
   */
  onExpandedChange?: (expanded: boolean) => void;

  /**
   * نمایش دکمه جستجو
   * @default true
   */
  showSearchButton?: boolean;

  /**
   * متن دکمه جستجو
   * @default "جستجو"
   */
  searchText?: string;

  /**
   * لودینگ دکمه جستجو
   * @default false
   */
  isLoading?: boolean;

  /**
   * نوع دکمه جستجو
   * @default "submit"
   */
  searchButtonType?: "submit" | "button";

  /**
   * رویداد کلیک دکمه جستجو
   */
  onSearch?: () => void;

  /**
   * نمایش دکمه پاک‌سازی
   * @default true
   */
  showResetButton?: boolean;

  /**
   * متن دکمه پاک‌سازی
   * @default "پاک‌سازی"
   */
  resetText?: string;

  /**
   * رویداد کلیک دکمه پاک‌سازی
   */
  onReset?: () => void;

  /**
   * المان‌ها و اکشن‌های اضافه
   */
  extraActions?: ReactNode;

  /**
   * نمایش دکمه باز/بسته کردن فیلترها
   * @default true
   */
  showToggleButton?: boolean;

  /**
   * نمایش بج تعداد فیلدهای پنهان روی دکمه تاگل
   * @default false
   */
  showHiddenCountBadge?: boolean;

  /**
   * متن دکمه فیلترهای بیشتر
   * @default "فیلترهای بیشتر"
   */
  expandText?: string;

  /**
   * متن دکمه فیلترهای کمتر
   * @default "فیلترهای کمتر"
   */
  collapseText?: string;
}

export interface FilterCollapseBarContentProps extends ComponentProps<"div"> {
  children?: ReactNode;
}

export interface FilterCollapseBarActionsProps extends ComponentProps<"div"> {
  children?: ReactNode;
  actionsStyle?: FilterCollapseBarActionsStyle;
  size?: FilterCollapseBarProps["size"];
}

export interface FilterCollapseBarToggleProps
  extends Omit<ButtonProps, "children" | "variant" | "size" | "onClick"> {
  isExpanded: boolean;
  onToggle: () => void;
  dir?: "rtl" | "ltr";
  size?: FilterCollapseBarProps["size"];

  /**
   * واریانت کانتینر اصلی جهت ست شدن رنگ بردر و متن دکمه تاگل
   */
  containerVariant?: FilterCollapseBarProps["variant"];

  /**
   * موقعیت نمایش تاگل (شناور روی لبه یا هم‌ردیف با اکشن‌ها)
   */
  position?: FilterCollapseBarTogglePosition;

  expandText?: string;
  collapseText?: string;
  showBadge?: boolean; // Added to control badge visibility
  countBadge?: number;
}
