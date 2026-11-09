import {
  isValidElement,
  type ComponentType,
  type ReactNode,
} from 'react';
import { Circle } from 'lucide-react';

import type { SidebarIconType } from './Sidebar.types';
import type { SidebarIconMap } from './sidebar-icons.constants';

export interface SidebarIconRendererProps {
  icon?: SidebarIconType;
  className?: string;
  customIconMap?: SidebarIconMap;
}

export function SidebarIconRenderer({
  icon,
  className = 'size-4 shrink-0',
  customIconMap,
}: SidebarIconRendererProps) {
  if (!icon) return null;

  if (isValidElement(icon)) {
    return <span className={className}>{icon}</span>;
  }

  if (typeof icon === 'function') {
    const IconComponent = icon as ComponentType<{ className?: string }>;
    return <IconComponent className={className} />;
  }

  if (typeof icon === 'string') {
    const iconName = icon.trim();
    const normalizedName =
      iconName.charAt(0).toUpperCase() + iconName.slice(1);

    const IconComponent =
      customIconMap?.[iconName] ?? customIconMap?.[normalizedName];

    if (IconComponent) {
      return <IconComponent className={className} />;
    }

    return (
      <Circle
        aria-hidden="true"
        className="size-2 shrink-0 opacity-50"
      />
    );
  }

  return <span className={className}>{icon as ReactNode}</span>;
}

export default SidebarIconRenderer;
