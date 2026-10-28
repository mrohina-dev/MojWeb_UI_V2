import type { SidebarNavGroup, SidebarRawModuleConfig } from './Sidebar.types';

/**
 * تابع خالص برای تبدیل JSON خام دریافتی از بک‌اند به گروه‌های استاندارد سایدبار
 */
export function parseRawSidebarConfig(
  rawConfig?: SidebarRawModuleConfig | Record<string, SidebarRawModuleConfig>,
  activeModuleKey?: string
): SidebarNavGroup[] {
  if (!rawConfig) return [];

  // حالت ۱: اگر دیکشنری چندماژوله باشد (مثل { satna: {...}, paya: {...} })
  if (!('groups' in rawConfig)) {
    const modularMap = rawConfig as Record<string, SidebarRawModuleConfig>;
    const keys = Object.keys(modularMap);
    if (keys.length === 0) return [];

    const selectedKey =
      activeModuleKey && modularMap[activeModuleKey]
        ? activeModuleKey
        : keys[0];

    const activeModule = modularMap[selectedKey];
    return activeModule?.groups ?? [];
  }

  // حالت ۲: اگر تک‌ماژول مستقیم باشد
  const singleModule = rawConfig as SidebarRawModuleConfig;
  return singleModule.groups ?? [];
}
