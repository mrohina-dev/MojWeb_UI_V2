import { cn } from '@/shared/lib/utils';
import { useSidebar } from './useSidebar';
import { SidebarToggle } from './SidebarToggle';
import { SidebarNavItemRow } from './SidebarNavItemRow';
import {
  sidebarContainerVariants,
  sidebarGroupLabelVariants,
  sidebarHeaderDividerVariants,
  sidebarHeaderVariants,
} from './Sidebar.variants';
import type { SidebarProps } from './Sidebar.types';

export function Sidebar({
  variant = 'default',
  collapseMode: propCollapseMode,
  subGroupStyle = 'line',
  showToggle = true,
  headerTitle,
  headerIcon,
  headerExtra,
  footer,
  footerClassName,
  groups = [],
  currentPath,
  onNavigate,
  className,
  ...props
}: SidebarProps) {
  const {
    state,
    isCollapsed,
    isMobile,
    isMobileOpen,
    setIsMobileOpen,
    collapseMode: contextCollapseMode,
    subGroupStyle: contextSubGroupStyle,
  } = useSidebar();

  const effectiveCollapseMode = propCollapseMode ?? contextCollapseMode;
  const effectiveSubGroupStyle = subGroupStyle ?? contextSubGroupStyle ?? 'line';

  // بررسی اینکه آیا اصلاً گروهی دارای عنوان (title) هست یا نه
  const hasNamedGroups = groups.some((group) => Boolean(group.title));

  // تابع رندر محتوای لیست آیتم‌ها
  const renderNavList = () => (
    <div className={cn('overflow-x-hidden', hasNamedGroups ? 'space-y-4' : 'space-y-1')}>
      {groups.map((group) => (
        <div key={group.id} className="space-y-1">
          {group.title && (
            <div
              className={sidebarGroupLabelVariants({
                variant,
                isCollapsed: isMobile ? false : isCollapsed,
              })}
            >
              {group.title}
            </div>
          )}
          {group.items.map((item) => (
            <SidebarNavItemRow
              key={item.id}
              item={item}
              variant={variant}
              subGroupStyle={effectiveSubGroupStyle}
              currentPath={currentPath}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ))}
    </div>
  );

  /* ------------------------------------------------------------------
     حالت موبایل: نمایش به‌صورت Overlay کشویی
     ------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <>
        {/* Overlay پس‌زمینه */}
        {isMobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
        )}

        <aside
          className={cn(
            'fixed inset-y-0 inset-s-0 z-50 flex w-72 flex-col bg-sidebar text-sidebar-foreground shadow-2xl transition-transform duration-300 ease-in-out',
            isMobileOpen ? 'translate-x-0' : 'rtl:translate-x-full ltr:-translate-x-full',
            className
          )}
          {...props}
        >
          {/* هدر موبایل */}
          <div className="flex h-16 shrink-0 items-center justify-between px-4">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {headerIcon && <span className="size-5 shrink-0">{headerIcon}</span>}
              {headerTitle && <span className="font-bold text-sm truncate">{headerTitle}</span>}
            </div>
            {showToggle && <SidebarToggle variant="menu" sidebarVariant={variant} />}
          </div>

          {/* خط جداکننده تورفته */}
          <div className={sidebarHeaderDividerVariants({ variant, isCollapsed: false })} aria-hidden="true" />

          {/* محتوای اسکرول‌شونده موبایل */}
          <div className="flex-1 overflow-y-auto px-3 py-4">
            {renderNavList()}
          </div>

          {/* فوتر موبایل */}
          {footer && (
            <>
              <div className={sidebarHeaderDividerVariants({ variant, isCollapsed: false })} aria-hidden="true" />
              <div className={cn('shrink-0 p-3 w-full', footerClassName)}>{footer}</div>
            </>
          )}
        </aside>
      </>
    );
  }

  /* ------------------------------------------------------------------
     حالت دسکتاپ
     ------------------------------------------------------------------ */
  const isMiniCollapsed = isCollapsed && effectiveCollapseMode === 'mini';

  return (
    <aside
      className={cn(
        sidebarContainerVariants({
          variant,
          state,
          collapseMode: effectiveCollapseMode,
        }),
        className
      )}
      {...props}
    >
      {/* دکمه تاگل شناور روی لبه بیرونی مرز سایدبار با تم هماهنگ */}
      {showToggle && (effectiveCollapseMode !== 'hidden' || !isCollapsed) && (
        <SidebarToggle sidebarVariant={variant} />
      )}

      {/* هدر سایدبار */}
      <div
        className={cn(
          sidebarHeaderVariants({
            variant,
            isCollapsed: isMiniCollapsed,
          })
        )}
      >
        {(!isCollapsed || effectiveCollapseMode === 'mini') && (
          <div className="flex min-w-0 items-center gap-2.5 overflow-hidden">
            {headerIcon && <span className="size-5 shrink-0">{headerIcon}</span>}
            {!isCollapsed && headerTitle && (
              <span className="font-bold text-sm truncate leading-none">{headerTitle}</span>
            )}
          </div>
        )}

        {/* اکسترا در هدر (در صورت وجود) */}
        {!isCollapsed && headerExtra && (
          <div className="flex items-center gap-1 shrink-0">
            {headerExtra}
          </div>
        )}
      </div>

      {/* خط جداکننده نرم با محوشدگی طرفین */}
      {effectiveCollapseMode !== 'hidden' || !isCollapsed ? (
        <div
          className={sidebarHeaderDividerVariants({
            variant,
            isCollapsed: isMiniCollapsed,
          })}
          aria-hidden="true"
        />
      ) : null}

      {/* محتوای آیتم‌ها و گروه‌ها با اسکرول مستقل */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2.5 py-3 custom-scrollbar">
        {renderNavList()}
      </div>

      {/* فوتر سایدبار */}
      {footer && (!isCollapsed || effectiveCollapseMode === 'mini') && (
        <>
          <div
            className={sidebarHeaderDividerVariants({
              variant,
              isCollapsed: isMiniCollapsed,
            })}
            aria-hidden="true"
          />
          <div
            className={cn(
              'shrink-0 flex items-center',
              isMiniCollapsed ? 'p-2 justify-center w-full' : 'p-2.5 w-full',
              footerClassName
            )}
          >
            {footer}
          </div>
        </>
      )}
    </aside>
  );
}

export default Sidebar;
