import { useCallback, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  FileBarChart2,
  Files,
  Hash,
  Home,
  Landmark,
  LayoutGrid,
  MessageSquare,
  Network,
  Upload,
} from 'lucide-react';

import AppShell from '../AppShell';
import { SidebarProvider } from '../sidebar/SidebarProvider';
import { Sidebar } from '../sidebar/Sidebar';
import { SidebarFooterDropdown } from '../sidebar/SidebarFooterDropdown';
import type { SidebarGridAppItem } from '../sidebar/SidebarFooterDropdown.types';
import type { SidebarIconMap } from '../sidebar/sidebar-icons.constants';

import Breadcrumbs from '@/shared/components/ui/breadcrumbs/Breadcrumbs';
import { useRouteMetadata } from '@/shared/hooks/useRouteMetadata';
import { userService } from '@/features/auth/api/user.service';
import { HOME_MODULES } from '@/shared/constants/home.constants';
import {
  getModuleNavigationConfig,
  type DynamicBadgesMap,
} from '@/shared/constants/navigation.constants';
import type { SidebarNavItem } from '../sidebar/Sidebar.types';
import type { ModuleLayoutProps } from './ModuleLayout.type';
import { colorVariants } from '../../common/module-card/module-card.variant';

const LOGIN_ROUTE = '/login';

const MODULE_SIDEBAR_ICON_MAP = {
  Landmark,
  MessageSquare,
  Bell,
  Files,
  Upload,
  FileBarChart2,
  Network,
  Hash,
} satisfies SidebarIconMap;

export function ModuleLayout({
  moduleKey,
  showBreadcrumbs = true,
}: ModuleLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { breadcrumbs } = useRouteMetadata(moduleKey);

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = useCallback(async () => {
    try {
      setIsLoggingOut(true);
      await userService.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoggingOut(false);
      navigate(LOGIN_ROUTE, { replace: true });
    }
  }, [navigate]);

  const dynamicBadges: DynamicBadgesMap = useMemo(() => ({}), []);

  const moduleConfig = useMemo(
    () => getModuleNavigationConfig(moduleKey, dynamicBadges),
    [moduleKey, dynamicBadges]
  );

  const handleSidebarNavigate = useCallback(
    (item: SidebarNavItem) => {
      if (item.path) navigate(item.path);
    },
    [navigate]
  );

  const gridAppItems: SidebarGridAppItem[] = useMemo(
    () =>
      HOME_MODULES.map((mod) => ({
        id: mod.id,
        title: mod.shortTitle ?? mod.title,
        icon: mod.icon,
        iconClassName:
          colorVariants[mod.iconBgColor].bg +
          ' ' +
          colorVariants[mod.iconBgColor].text,
        onClick: () => navigate(mod.route),
      })),
    [navigate]
  );

  const shouldRenderBreadcrumbs = showBreadcrumbs && breadcrumbs.length > 0;

  return (
    <SidebarProvider>
      <AppShell
        showSidebarToggle
        isLoggingOut={isLoggingOut}
        onLogout={handleLogout}
        sidebar={
          <Sidebar
            rawConfig={moduleConfig}
            headerTitle={moduleConfig.title}
            headerIcon={moduleConfig.icon}
            customIconMap={MODULE_SIDEBAR_ICON_MAP}
            currentPath={location.pathname}
            onNavigate={handleSidebarNavigate}
            showToggle={false}
            footer={
              <SidebarFooterDropdown
                layout="grid"
                label="سایر سامانه‌ها"
                sublabel="دسترسی سریع به ماژول‌ها"
                icon={<LayoutGrid className="size-4 text-primary" />}
                gridTitle="انتخاب سامانه"
                gridApps={gridAppItems}
                gridFooterAction={{
                  label: 'بازگشت به صفحه اصلی',
                  icon: <Home className="size-4 text-primary" />,
                  onClick: () => navigate('/SelectOptions'),
                }}
              />
            }
          />
        }
      >
        <div className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
          {shouldRenderBreadcrumbs && (
            <div className="mb-4">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
          <Outlet />
        </div>
      </AppShell>
    </SidebarProvider>
  );
}

export default ModuleLayout;
