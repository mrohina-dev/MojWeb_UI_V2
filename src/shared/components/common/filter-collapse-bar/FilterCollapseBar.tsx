import { Children, useState, type ComponentProps, type ReactNode, type Ref } from "react";
import {
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import Button, { type ButtonProps } from "@/shared/components/ui/button";
import Badge from "@/shared/components/ui/badge"; // Assuming Badge component is available
import { filterCollapseBarVariants } from "./filter-collapse-bar.variants";
import type {
  FilterCollapseBarActionsProps,
  FilterCollapseBarContentProps,
  FilterCollapseBarProps,
  FilterCollapseBarToggleProps,
} from "./filter-collapse-bar.types";

/**
 *تعیین واریانت دکمه جستجو متناسب با تم کادر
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
 *تعیین رنگ آیکون هدر متناسب با واریانت کادر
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
 * تعیین واریانت دکمه تاگل متناسب با تم اصلی کادر
 */
function resolveToggleButtonVariant(
  containerVariant: FilterCollapseBarProps["variant"]
): ButtonProps["variant"] {
  switch (containerVariant) {
    case "destructive":
      return "destructive";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "secondary":
      return "secondary";
    case "muted":
      return "muted";
    case "lightPrimary":
      return "lightPrimary";
    case "ghost":
      return "secondary";
    case "primary":
    case "default":
    default:
      return "primary";
  }
}

/**
 * تعیین رنگ ملایم بج متناسب با واریانت کادر
 */
function resolveBadgeVariant(
  containerVariant: FilterCollapseBarProps["variant"]
): NonNullable<ComponentProps<typeof Badge>["variant"]> {
  switch (containerVariant) {
    case "primary":
    case "lightPrimary":
      return "primary-subtle";
    case "secondary":
      return "secondary-subtle";
    case "success":
      return "success-subtle";
    case "warning":
      return "warning-subtle";
    case "destructive":
      return "destructive-subtle";
    case "muted":
    case "ghost":
    case "default":
    default:
      return "muted";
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
  containerVariant = "default",
  position = "inline",
  expandText = "فیلترهای بیشتر",
  collapseText = "فیلترهای کمتر",
  showBadge = false,
  countBadge,
  className,
  ...props
}: FilterCollapseBarToggleProps) {
  const buttonVariant = resolveToggleButtonVariant(containerVariant);
  const badgeVariant = resolveBadgeVariant(containerVariant);

  const buttonSize: ButtonProps["size"] =
    size === "sm" ? "xs" : "sm";

  return (
    <Button
      type="button"
      dir={dir}
      variant={buttonVariant}
      outline
      size={buttonSize}
      shape="circle"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className={cn(
        "group/toggle relative whitespace-nowrap font-medium transition-all duration-200",
        position === "floating" &&
          "bg-card ring-4 ring-card shadow-2xs hover:shadow-xs",
        size === "sm" && "text-[11px]",
        size === "default" && "text-xs",
        size === "lg" && "text-sm",
        className
      )}
      iconEnd={
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "transition-transform duration-200",
            isExpanded && "rotate-180"
          )}
        />
      }
      {...props}
    >
      <span>{isExpanded ? collapseText : expandText}</span>

      {showBadge &&
        !isExpanded &&
        typeof countBadge === "number" &&
        countBadge > 0 && (
          <Badge
            variant={badgeVariant}
            size="counter"
            dir="ltr"
            className="ms-1.5"
          >
            +{countBadge}
          </Badge>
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
  showHiddenCountBadge = false, // New prop to control badge visibility
  expandText = "فیلترهای بیشتر",
  collapseText = "فیلترهای کمتر",
  variant = "default",
  columns = 3,
  size = "default",
  togglePosition = "floating",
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

  // تعریف المان تاگل و پاس دادن دقیق containerVariant و position
  const toggleAffordance = hasMore && showToggleButton && (
    <FilterCollapseBarToggle
      isExpanded={isExpanded}
      onToggle={handleToggle}
      dir={dir}
      size={size}
      containerVariant={variant}
      position={togglePosition}
      expandText={expandText}
      collapseText={collapseText}
      showBadge={showHiddenCountBadge} // Pass the new prop to Toggle
      countBadge={hiddenCount}
      className={cn(
        togglePosition === "floating" &&
          "absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-10"
      )}
    />
  );

  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(
        "relative",
        togglePosition === "floating" && hasMore && showToggleButton && "mb-3.5",
        filterCollapseBarVariants({ variant, columns, size, actionsStyle }),
        togglePosition === "floating" ? "overflow-visible" : "overflow-hidden",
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
        {/* اگر حالت inline بود، دکمه اینجا قرار می‌گیرد */}
        <div className="flex items-center gap-2">
          {togglePosition === "inline" && toggleAffordance}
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

      {/* اگر حالت floating بود، شناور روی مرز پایینی رندر می‌شود */}
      {togglePosition === "floating" && toggleAffordance}
    </div>
  );
}

FilterCollapseBar.Content = FilterCollapseBarContent;
FilterCollapseBar.Actions = FilterCollapseBarActions;
FilterCollapseBar.Toggle = FilterCollapseBarToggle;
FilterCollapseBar.Field = FilterCollapseBarField;

export default FilterCollapseBar;
