import navigationJson from './navigation.json';
import type { SidebarNavItem } from '@/shared/components/layout/sidebar/Sidebar.types';

export type AppModuleKey = 'svj' | 'paya' | 'satna';

export type DynamicBadgesMap = Partial<Record<string, string | number>>;

export interface NavigationJsonItem {
  id: string;
  title: string;
  icon?: string; 
  path?: string;
  badge?: string | number;
  badgeVariant?: SidebarNavItem['badgeVariant'];
  disabled?: boolean;
  children?: NavigationJsonItem[];
}

export interface NavigationJsonGroup {
  id: string;
  title?: string;
  items: NavigationJsonItem[];
}

export interface ModuleNavigationJsonConfig {
  title: string;
  icon?: string; 
  groups: NavigationJsonGroup[];
}

export type NavigationJsonMap = Record<AppModuleKey, ModuleNavigationJsonConfig>;

const BASE_CONFIGS = navigationJson as unknown as NavigationJsonMap;

function injectDynamicBadgesIntoItems(
  items: NavigationJsonItem[],
  dynamicBadges: DynamicBadgesMap
): NavigationJsonItem[] {
  return items.map((item) => ({
    ...item,
    badge: dynamicBadges[item.id] ?? item.badge,
    children: item.children
      ? injectDynamicBadgesIntoItems(item.children, dynamicBadges)
      : undefined,
  }));
}

export function getModuleNavigationConfig(
  moduleKey: AppModuleKey,
  dynamicBadges: DynamicBadgesMap = {}
): ModuleNavigationJsonConfig {
  const base = BASE_CONFIGS[moduleKey];

  return {
    ...base,
    groups: base.groups.map((g) => ({
      ...g,
      items: injectDynamicBadgesIntoItems(g.items, dynamicBadges),
    })),
  };
}
