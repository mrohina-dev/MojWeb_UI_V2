import { ChevronsUpDown, LayoutGrid } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { DropdownMenu } from '@/shared/components/ui/dropdown-menu';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';
import { useSidebar } from './useSidebar';
import {
  sidebarFooterDropdownTriggerVariants,
  sidebarFooterLabelVariants,
  sidebarFooterSublabelVariants,
  sidebarFooterEndIconVariants,
} from './SidebarFooterDropdown.variants';
import type { SidebarFooterDropdownProps } from './SidebarFooterDropdown.types';

function useOptionalSidebarState() {
  try {
    const sidebar = useSidebar();
    return {
      isCollapsed: sidebar.isCollapsed && sidebar.collapseMode === 'mini',
      isMobile: sidebar.isMobile,
    };
  } catch {
    return {
      isCollapsed: false,
      isMobile: false,
    };
  }
}

export function SidebarFooterDropdown({
  layout = 'list',
  icon,
  label,
  sublabel,
  endIcon,
  items,
  gridApps = [],
  gridTitle = 'انتخاب سامانه',
  gridFooterAction,
  children,
  menuSize = 'default',
  menuVariant = 'default',
  side,
  align,
  sideOffset = 10,
  disabled = false,
  variant = 'default',
  isCollapsed: propIsCollapsed,
  className,
  triggerClassName,
  contentClassName,
  ...props
}: SidebarFooterDropdownProps) {
  const sidebarState = useOptionalSidebarState();

  const effectiveCollapsed = sidebarState.isMobile
    ? false
    : (propIsCollapsed ?? sidebarState.isCollapsed);

  // جهت باز شدن منو: در مینی به سمت چپ (فضای داخل صفحه در RTL)، در حالت باز رو به بالا
  const computedSide: 'top' | 'right' | 'bottom' | 'left' =
    side ?? (effectiveCollapsed ? 'left' : 'top');

  const computedAlign: 'start' | 'center' | 'end' =
    align ?? (effectiveCollapsed ? 'end' : 'start');

  const effectiveIcon =
    icon ?? (layout === 'grid' ? <LayoutGrid className="size-4" /> : null);

  const effectiveLabel =
    label ?? (layout === 'grid' ? 'نمایش برنامه‌ها' : undefined);

  // تریگر دکمه بدون لانه‌گزینی دکمه درون دکمه
  const triggerElement = (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      className={cn(
        sidebarFooterDropdownTriggerVariants({
          variant,
          isCollapsed: effectiveCollapsed,
        }),
        disabled && 'pointer-events-none opacity-50 select-none cursor-not-allowed',
        triggerClassName
      )}
    >
      {effectiveIcon && (
        <span
          className={cn(
            'flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg',
            variant === 'primary' && '[&_svg]:text-inherit'
          )}
        >
          {effectiveIcon}
        </span>
      )}

      {!effectiveCollapsed && (
        <>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5 overflow-hidden text-start">
            {effectiveLabel && (
              <span className={sidebarFooterLabelVariants({ variant })}>
                {effectiveLabel}
              </span>
            )}
            {sublabel && (
              <span className={sidebarFooterSublabelVariants({ variant })}>
                {sublabel}
              </span>
            )}
          </span>

          <span className={sidebarFooterEndIconVariants({ variant })}>
            {endIcon ?? <ChevronsUpDown className="size-4 shrink-0" />}
          </span>
        </>
      )}
    </div>
  );

  const wrappedTrigger =
    effectiveCollapsed && effectiveLabel && !disabled ? (
      <SimpleTooltip content={effectiveLabel} side="left">
        {triggerElement}
      </SimpleTooltip>
    ) : (
      triggerElement
    );

  // رندر گرید ۳ ستونه برنامه‌ها
  const renderGridContent = () => (
    <div className="flex w-full min-w-0 flex-col gap-3 p-3 font-sans">
      {gridTitle && (
        <div className="flex items-center justify-between border-b border-border/60 px-1 pb-2">
          <span className="text-xs font-bold tracking-tight text-foreground">
            {gridTitle}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {gridApps.length} سامانه
          </span>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {gridApps.map((app) => (
          <button
            key={app.id}
            type="button"
            disabled={app.disabled}
            onClick={app.onClick}
            className={cn(
              'group/app-card relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-border/50 bg-background/50 p-2 text-center outline-none transition-all duration-150 hover:border-border hover:bg-accent/70 focus-visible:ring-2 focus-visible:ring-ring cursor-pointer',
              app.disabled && 'pointer-events-none opacity-40 cursor-not-allowed'
            )}
          >
            <span
              className={cn(
                'flex size-10 shrink-0 items-center justify-center rounded-xl shadow-xs transition-transform duration-150 group-hover/app-card:scale-105',
                app.iconClassName ?? 'bg-primary/10 text-primary'
              )}
            >
              {app.icon}
            </span>
            <span className="w-full truncate text-[11px] font-semibold text-foreground">
              {app.title}
            </span>
            {app.badge && (
              <span className="absolute inset-s-1 top-1 size-2 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {gridFooterAction && (
        <button
          type="button"
          onClick={gridFooterAction.onClick}
          className="mt-1 flex w-full min-w-0 items-center justify-center gap-2 rounded-lg border border-border/70 bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent cursor-pointer"
        >
          {gridFooterAction.icon && (
            <span className="size-4 shrink-0">{gridFooterAction.icon}</span>
          )}
          <span className="truncate">{gridFooterAction.label}</span>
        </button>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        'relative flex min-w-0 items-center',
        effectiveCollapsed ? 'w-auto justify-center' : 'w-full',
        className
      )}
      {...props}
    >
      <DropdownMenu
        disabled={disabled}
        trigger={wrappedTrigger}
        items={layout === 'list' ? items : undefined}
        size={menuSize}
        variant={menuVariant}
        side={computedSide}
        align={computedAlign}
        sideOffset={sideOffset}
        triggerClassName={cn(
          'min-w-0 outline-none focus:outline-none',
          effectiveCollapsed ? 'flex w-auto justify-center' : 'flex w-full',
          disabled && 'pointer-events-none'
        )}
        contentClassName={cn(
          'box-border shadow-xl backdrop-blur-md max-w-[calc(100vw-1.5rem)]',
          layout === 'grid'
            ? [
              'p-0 overflow-hidden',
              !effectiveCollapsed && 'w-[var(--anchor-width)] min-w-[var(--anchor-width)] max-w-[var(--anchor-width)]',
              effectiveCollapsed && 'w-72 min-w-72',
            ]
            : effectiveCollapsed
              ? 'w-56'
              : 'w-60 min-w-full',
          contentClassName
        )}
      >
        {layout === 'grid' ? renderGridContent() : children}
      </DropdownMenu>
    </div>
  );
}

export default SidebarFooterDropdown;
