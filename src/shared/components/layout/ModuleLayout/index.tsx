import { useCallback, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell, FileBarChart2, Files, Hash, Home, 
  Landmark, LayoutGrid, MessageSquare, Network, Upload,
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
import { getModuleNavigationConfig } from '@/shared/constants/navigation.constants';
import type { SidebarNavItem } from '../sidebar/Sidebar.types';
import type { ModuleLayoutProps } from './ModuleLayout.type';
import { colorVariants } from '../../common/module-card/module-card.variant';

const LOGIN_ROUTE = '/login';

// انتقال به خارج از کامپوننت: این دیکشنری هرگز تغییر نمی‌کند.
const MODULE_SIDEBAR_ICON_MAP = {
  Landmark, MessageSquare, Bell, Files, Upload, FileBarChart2, Network, Hash, Home
} satisfies SidebarIconMap;

// تعریف استاتیک آیکون‌ها برای جلوگیری از خلق شیء جدید در هر رندر
const LAYOUT_GRID_ICON = <LayoutGrid className="size-4 text-primary" />;
const HOME_ICON = <Home className="size-4 text-primary" />;

export function ModuleLayout({ moduleKey, showBreadcrumbs = true }: ModuleLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { breadcrumbs } = useRouteMetadata(moduleKey);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // در صورتی که dynamicBadges فعلاً استفاده نمی‌شود، می‌توانیم آن را حذف کنیم 
  // یا به عنوان یک مقدار دیفالت در Hook تعریف کنیم.
  const moduleConfig = useMemo(
    () => getModuleNavigationConfig(moduleKey, {}), 
    [moduleKey]
  );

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

  const handleSidebarNavigate = useCallback(
    (item: SidebarNavItem) => {
      if (item.path) navigate(item.path);
    },
    [navigate]
  );

  const gridAppItems: SidebarGridAppItem[] = useMemo(
    () => HOME_MODULES.map((mod) => ({
      id: mod.id,
      title: mod.shortTitle ?? mod.title,
      icon: mod.icon,
      iconClassName: `${colorVariants[mod.iconBgColor].bg} ${colorVariants[mod.iconBgColor].text}`,
      onClick: () => navigate(mod.route),
    })),
    [navigate]
  );

  return (
    <SidebarProvider>
      <AppShell
        showSidebarToggle
        isLoggingOut={isLoggingOut}
        onLogout={handleLogout}
        sidebar={
          <Sidebar
            rawConfig={moduleConfig}
            variant='primary'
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
                variant='primary'
                sublabel="دسترسی سریع به ماژول‌ها"
                icon={LAYOUT_GRID_ICON} // از شیء استاتیک استفاده شد
                gridTitle="انتخاب سامانه"
                gridApps={gridAppItems}
                gridFooterAction={{
                  label: 'بازگشت به صفحه اصلی',
                  icon: HOME_ICON, // از شیء استاتیک استفاده شد
                  onClick: () => navigate('/SelectOptions'),
                }}
              />
            }
          />
        }
      >
        <div className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
          {showBreadcrumbs && breadcrumbs.length > 0 && (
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
