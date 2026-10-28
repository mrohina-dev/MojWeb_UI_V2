import { cn } from '@/shared/lib/utils';
import { useSidebar } from './useSidebar';
import { SidebarToggle } from './SidebarToggle';
import { SidebarNavItemRow } from './SidebarNavItemRow';
import { SidebarIconRenderer } from './SidebarIconRenderer';
import { parseRawSidebarConfig } from './sidebar-json.util';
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
  groups: propGroups,
  rawConfig,
  activeModuleKey,
  customIconMap,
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

  // ادغام هوشمند گروه‌ها: اگر rawConfig داده شده باشد، از آن پارس می‌کند؛ وگرنه از propGroups استفاده می‌کند
  const resolvedGroups = rawConfig
    ? parseRawSidebarConfig(rawConfig, activeModuleKey)
    : (propGroups ?? []);

  const hasNamedGroups = resolvedGroups.some((group) => Boolean(group.title));

  const renderNavList = () => (
    <div className={cn('overflow-x-hidden', hasNamedGroups ? 'space-y-4' : 'space-y-1')}>
      {resolvedGroups.map((group) => (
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
              customIconMap={customIconMap}
            />
          ))}
        </div>
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <>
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
          <div className="flex h-16 shrink-0 items-center justify-between px-4">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {headerIcon && <SidebarIconRenderer icon={headerIcon} customIconMap={customIconMap} className="size-5 shrink-0" />}
              {headerTitle && <span className="font-bold text-sm truncate">{headerTitle}</span>}
            </div>
            {showToggle && <SidebarToggle variant="menu" sidebarVariant={variant} />}
          </div>

          <div className={sidebarHeaderDividerVariants({ variant, isCollapsed: false })} aria-hidden="true" />

          <div className="flex-1 overflow-y-auto px-3 py-4">
            {renderNavList()}
          </div>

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
      {showToggle && (effectiveCollapseMode !== 'hidden' || !isCollapsed) && (
        <SidebarToggle sidebarVariant={variant} />
      )}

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
            {headerIcon && <SidebarIconRenderer icon={headerIcon} customIconMap={customIconMap} className="size-5 shrink-0" />}
            {!isCollapsed && headerTitle && (
              <span className="font-bold text-sm truncate leading-none">{headerTitle}</span>
            )}
          </div>
        )}

        {!isCollapsed && headerExtra && (
          <div className="flex items-center gap-1 shrink-0">
            {headerExtra}
          </div>
        )}
      </div>

      {effectiveCollapseMode !== 'hidden' || !isCollapsed ? (
        <div
          className={sidebarHeaderDividerVariants({
            variant,
            isCollapsed: isMiniCollapsed,
          })}
          aria-hidden="true"
        />
      ) : null}

      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2.5 py-3 custom-scrollbar">
        {renderNavList()}
      </div>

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
