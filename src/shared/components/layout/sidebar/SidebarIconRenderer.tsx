import { isValidElement, type ComponentType, type ReactNode } from 'react';
import { Circle } from 'lucide-react';
import { DEFAULT_SIDEBAR_ICON_MAP } from './sidebar-icons.constants';
import type { SidebarIconType } from './Sidebar.types';

export interface SidebarIconRendererProps {
  icon?: SidebarIconType;
  className?: string;
  customIconMap?: Record<string, ComponentType<{ className?: string }>>;
}

/**
 * رندر کننده کامپوننت آیکون با قابلیت تطبیق خودکار:
 * ۱. اگر المنت React / SVG باشد: مستقیماً نمایش می‌دهد.
 * ۲. اگر رشته باشد: نام آن را در customIconMap یا کل پکیج Lucide جستجو می‌کند.
 * ۳. اگر کامپوننت ری‌اکت باشد: آن را رندر می‌کند.
 */
export function SidebarIconRenderer({
  icon,
  className = 'size-4 shrink-0',
  customIconMap,
}: SidebarIconRendererProps) {
  if (!icon) return null;

  // ۱. اگر یک المنت React یا SVG معتبر از قبل رندر شده باشد (ReactNode / JSX)
  if (isValidElement(icon)) {
    return <span className={className}>{icon}</span>;
  }

  // ۲. اگر نام آیکون به صورت رشته از بک‌اند آمده باشد (مثل 'FileText', 'UserCheck', 'Shield', ...)
  if (typeof icon === 'string') {
    const iconName = icon.trim();
    
    // الف) اولویت با دیکشنری سفارشی پروژه
    // ب) جستجو در کل مجموعه آیکون‌های لوسید (با حالت‌های مختلف Capitalization)
    const ResolvedComponent =
      customIconMap?.[iconName] ??
      DEFAULT_SIDEBAR_ICON_MAP[iconName] ??
      DEFAULT_SIDEBAR_ICON_MAP[
        iconName.charAt(0).toUpperCase() + iconName.slice(1)
      ];

    if (ResolvedComponent) {
      return <ResolvedComponent className={className} />;
    }

    // اگر آیکون در لوسید پیدا نشد، یک دایره مینیمال فال‌بک رندر می‌شود تا لی‌اوت نشکند
    return <Circle className="size-2 opacity-50 shrink-0" />;
  }

  // ۳. اگر یک کامپوننت ری‌اکت باشد (مثل Hash یا Landmark پاس داده شده در کد)
  if (typeof icon === 'function') {
    const Component = icon as ComponentType<{ className?: string }>;
    return <Component className={className} />;
  }

  return <span className={className}>{icon as ReactNode}</span>;
}

export default SidebarIconRenderer;
