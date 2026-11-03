import type { ComponentProps, ReactNode } from "react";
import type { ButtonProps } from "@/shared/components/ui/button";
import type { FilterCollapseBarVariantProps } from "./filter-collapse-bar.variants";

/**
 * سبک‌های مختلف تفکیک بخش دکمه‌های اکشن از فیلدهای فرم:
 * - whitespace: تفکیک صرفاً با فاصله بدون هیچ خط یا باکس اضافه (بسیار تمیز و مدرن)
 * - background: تفکیک از طریق نوار پس‌زمینه ملایم و یکپارچه با کادر
 * - divider: خط جداکننده کلاسیک بین فیلدها و دکمه‌ها
 */
export type FilterCollapseBarActionsStyle = "whitespace" | "background" | "divider";

export interface FilterCollapseBarProps
  extends Omit<ComponentProps<"div">, "title">,
    FilterCollapseBarVariantProps {
  /**
   * جهت چیدمان کامپوننت (پیش‌فرض rtl با پشتیبانی کامل از ltr)
   * @default "rtl"
   */
  dir?: "rtl" | "ltr";

  /**
   * المان‌ها و فیلدهای فرم که رندر می‌شوند (Input, Select, DatePicker و ...)
   */
  children?: ReactNode;

  /**
   * عنوان کادر فیلتر (متن یا المان سفارشی React)
   */
  title?: ReactNode;

  /**
   * آیکون عنوان فیلتر
   */
  titleIcon?: ReactNode;

  /**
   * استایل بصری بخش دکمه‌های اکشن
   * @default "whitespace"
   */
  actionsStyle?: FilterCollapseBarActionsStyle;

  /**
   * واریانت دکمه جستجو (در صورت خالی بودن، متناسب با variant کلی کامپوننت ست می‌شود)
   */
  searchButtonVariant?: ButtonProps["variant"];

  /**
   * واریانت دکمه پاک‌سازی
   * @default "secondary"
   */
  resetButtonVariant?: ButtonProps["variant"];

  /**
   * سایز دکمه‌های اکشن (جستجو و ریست)
   * در صورت خالی بودن، به صورت هوشمند بر اساس size کلی کامپوننت هماهنگ می‌شود
   */
  actionButtonsSize?: ButtonProps["size"];

  /**
   * تعداد فیلدهای قابل مشاهده در حالت اولیه/بسته
   * @default 3
   */
  initialVisibleCount?: number;

  /**
   * آیا پنل فیلترها باز است؟ (کنترل از بیرون - اختیاری)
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
   * نمایش وضعیت لودینگ روی دکمه جستجو
   * @default false
   */
  isLoading?: boolean;

  /**
   * نوع دکمه جستجو (برای فرم‌های React Hook Form روی 'submit' تنظیم می‌شود)
   * @default "submit"
   */
  searchButtonType?: "submit" | "button";

  /**
   * رویداد کلیک دکمه جستجو (در صورتی که بیرون از form استفاده شود)
   */
  onSearch?: () => void;

  /**
   * نمایش دکمه پاک‌سازی فیلترها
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
   * دکمه‌ها یا المان‌های اختصاصی دیگر که در کنار دکمه‌های جستجو و ریست قرار می‌گیرند
   */
  extraActions?: ReactNode;

  /**
   * نمایش دکمه باز/بسته کردن فیلترها
   * @default true
   */
  showToggleButton?: boolean;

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
  extends Omit<ComponentProps<"button">, "children"> {
  isExpanded: boolean;
  onToggle: () => void;
  dir?: "rtl" | "ltr";
  size?: FilterCollapseBarProps["size"];
  expandText?: string;
  collapseText?: string;
  countBadge?: number;
}
