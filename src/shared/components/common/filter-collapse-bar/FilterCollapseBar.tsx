import { Children, useState, type ComponentProps, type ReactNode, type Ref } from "react";
import {
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import Button, { type ButtonProps } from "@/shared/components/ui/button";
import { filterCollapseBarVariants } from "./filter-collapse-bar.variants";
import type {
  FilterCollapseBarActionsProps,
  FilterCollapseBarContentProps,
  FilterCollapseBarProps,
  FilterCollapseBarToggleProps,
} from "./filter-collapse-bar.types";

/**
 * تعیین واریانت دکمه جستجو متناسب با تم کادر
 */
function resolveSearchButtonVariant(
  containerVariant: FilterCollapseBarProps["variant"],
  customButtonVariant?: ButtonProps["variant"]
): ButtonProps["variant"] {
  if (customButtonVariant) {
    return customButtonVariant;
  }

  switch (containerVariant) {
    case "destructive":
      return "destructive";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "secondary":
      return "secondary";
    case "lightPrimary":
    case "muted":
    case "ghost":
    case "primary":
    case "default":
    default:
      return "primary";
  }
}

/**
 * تعیین رنگ آیکون هدر متناسب با واریانت کادر
 */
function getHeaderIconColor(variant: FilterCollapseBarProps["variant"]): string {
  switch (variant) {
    case "destructive":
      return "text-destructive";
    case "success":
      return "text-success-600";
    case "warning":
      return "text-warning-600";
    case "secondary":
      return "text-secondary-foreground";
    default:
      return "text-primary";
  }
}

/**
 * مپ کردن سایز کانتینر به سایز دکمه‌های جستجو و پاک‌سازی
 */
function resolveButtonSize(
  containerSize: FilterCollapseBarProps["size"],
  customSize?: ButtonProps["size"]
): ButtonProps["size"] {
  if (customSize) return customSize;

  switch (containerSize) {
    case "sm":
      return "sm";
    case "lg":
      return "lg";
    case "default":
    default:
      return "default";
  }
}

/**
 * مپ کردن سایز کانتینر به سایز مناسب دکمه تاگل فیلترهای بیشتر/کمتر
 */
function resolveToggleSize(
  containerSize: FilterCollapseBarProps["size"]
): ButtonProps["size"] {
  switch (containerSize) {
    case "sm":
      return "xs";
    case "lg":
      return "default";
    case "default":
    default:
      return "sm";
  }
}

/**
 * زیرکامپوننت دکمه تغییر حالت (بیشتر / کمتر)
 */
export function FilterCollapseBarToggle({
  isExpanded,
  onToggle,
  dir = "rtl",
  size = "default",
  expandText = "فیلترهای بیشتر",
  collapseText = "فیلترهای کمتر",
  countBadge,
  className,
  ...props
}: FilterCollapseBarToggleProps) {
  const toggleButtonSize = resolveToggleSize(size);

  return (
    <Button
      type="button"
      variant="ghost"
      dir={dir}
      size={toggleButtonSize}
      onClick={onToggle}
      className={cn(
        "text-muted-foreground hover:text-foreground gap-1.5 transition-colors select-none",
        size === "sm" ? "text-[11px]" : size === "lg" ? "text-sm" : "text-xs",
        className
      )}
      iconEnd={
        <ChevronDown
          className={cn(
            "transition-transform duration-200",
            size === "sm" ? "size-3" : size === "lg" ? "size-4" : "size-3.5",
            isExpanded && "rotate-180"
          )}
        />
      }
      {...props}
    >
      <span className="px-1">{isExpanded ? collapseText : expandText}</span>
      {typeof countBadge === "number" && countBadge > 0 && !isExpanded && (
        <span
          className={cn(
            "inline-flex items-center justify-center bg-primary-100 text-primary-700 font-bold rounded-full leading-none",
            size === "sm"
              ? "text-[9px] px-1 py-0.5 min-w-3.5 h-3.5"
              : "text-[10px] px-1.5 py-0.5 min-w-4 h-4"
          )}
        >
          +{countBadge}
        </span>
      )}
    </Button>
  );
}

/**
 * کانتینر گرید فیلدها
 */
export function FilterCollapseBarContent({
  children,
  className,
  ...props
}: FilterCollapseBarContentProps) {
  return (
    <div
      className={cn("filter-grid grid items-start w-full", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * نگهدارنده اکشن‌ها (دکمه‌های جستجو، پاک‌سازی و المان‌های اختصاصی)
 */
export function FilterCollapseBarActions({
  children,
  className,
  ...props
}: FilterCollapseBarActionsProps) {
  return (
    <div
      className={cn(
        "filter-actions flex flex-wrap items-center justify-between gap-3",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * کامپوننت فیلد تکی با لیبل برای نظم دادن در گرید (اختیاری)
 */
export function FilterCollapseBarField({
  label,
  children,
  className,
  ...props
}: ComponentProps<"div"> & { label?: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)} {...props}>
      {label && (
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * کامپوننت چیدمان فیلترهای جستجو با قابلیت جمع‌شدن فیلدهای اضافی
 */
export function FilterCollapseBar({
  ref,
  children,
  title,
  titleIcon,
  dir = "rtl",
  initialVisibleCount = 3,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  actionsStyle = "whitespace",
  showSearchButton = true,
  searchText = "جستجو",
  searchButtonVariant,
  isLoading = false,
  searchButtonType = "submit",
  onSearch,
  showResetButton = true,
  resetText = "پاک‌سازی",
  resetButtonVariant = "secondary",
  actionButtonsSize,
  onReset,
  extraActions,
  showToggleButton = true,
  expandText = "فیلترهای بیشتر",
  collapseText = "فیلترهای کمتر",
  variant = "default",
  columns = 3,
  size = "default",
  className,
  ...props
}: FilterCollapseBarProps & { ref?: Ref<HTMLDivElement> }) {
  const [uncontrolledExpanded, setUncontrolledExpanded] =
    useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? uncontrolledExpanded;

  const handleToggle = () => {
    const nextState = !isExpanded;
    if (controlledExpanded === undefined) {
      setUncontrolledExpanded(nextState);
    }
    onExpandedChange?.(nextState);
  };

  const childArray = Children.toArray(children).filter(Boolean);
  const totalCount = childArray.length;
  const hasMore = totalCount > initialVisibleCount;
  const hiddenCount = totalCount - initialVisibleCount;

  const visibleChildren = isExpanded
    ? childArray
    : childArray.slice(0, initialVisibleCount);

  const finalSearchVariant = resolveSearchButtonVariant(
    variant,
    searchButtonVariant
  );

  const finalButtonsSize = resolveButtonSize(size, actionButtonsSize);

  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(
        filterCollapseBarVariants({ variant, columns, size, actionsStyle }),
        className
      )}
      {...props}
    >
      {/* هدر تایتل اختیاری */}
      {title && (
        <div className="filter-header flex items-center gap-2 border-b border-border/60 text-foreground font-semibold">
          {titleIcon ?? (
            <SlidersHorizontal
              className={cn(
                size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4",
                getHeaderIconColor(variant)
              )}
            />
          )}
          <span>{title}</span>
        </div>
      )}

      {/* گرید فیلدها */}
      <FilterCollapseBarContent>
        {visibleChildren}
      </FilterCollapseBarContent>

      {/* نوار پایین فرم: اکشن‌ها و تاگل */}
      <FilterCollapseBarActions>
        {/* سمت شروع (راست در RTL، چپ در LTR) */}
        <div className="flex items-center gap-2">
          {hasMore && showToggleButton && (
            <FilterCollapseBarToggle
              isExpanded={isExpanded}
              onToggle={handleToggle}
              dir={dir}
              size={size}
              expandText={expandText}
              collapseText={collapseText}
              countBadge={hiddenCount}
            />
          )}
        </div>

        {/* سمت پایان (چپ در RTL، راست در LTR) با ms-auto */}
        <div className="flex flex-wrap items-center gap-2 ms-auto">
          {extraActions}

          {showResetButton && (
            <Button
              type="button"
              dir={dir}
              variant={resetButtonVariant}
              size={finalButtonsSize}
              onClick={onReset}
              disabled={isLoading}
              iconStart={
                <RotateCcw
                  className={
                    size === "sm"
                      ? "size-3"
                      : size === "lg"
                      ? "size-4"
                      : "size-3.5"
                  }
                />
              }
            >
              {resetText}
            </Button>
          )}

          {showSearchButton && (
            <Button
              type={searchButtonType}
              dir={dir}
              variant={finalSearchVariant}
              size={finalButtonsSize}
              loading={isLoading}
              onClick={onSearch}
              iconStart={
                <Search
                  className={
                    size === "sm"
                      ? "size-3.5"
                      : size === "lg"
                      ? "size-4.5"
                      : "size-4"
                  }
                />
              }
            >
              {searchText}
            </Button>
          )}
        </div>
      </FilterCollapseBarActions>
    </div>
  );
}

FilterCollapseBar.Content = FilterCollapseBarContent;
FilterCollapseBar.Actions = FilterCollapseBarActions;
FilterCollapseBar.Toggle = FilterCollapseBarToggle;
FilterCollapseBar.Field = FilterCollapseBarField;

export default FilterCollapseBar;
