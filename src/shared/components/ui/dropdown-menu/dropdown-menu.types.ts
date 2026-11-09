import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode } from 'react';
import type { Menu as BaseMenu } from '@base-ui/react';
import type { DropdownMenuContentVariantProps } from './dropdown-menu.variants';

export type ComponentSize = 'sm' | 'default' | 'lg' | 'xl' | 'full';

export type DropdownMenuVariant = NonNullable<DropdownMenuContentVariantProps['variant']>;

export type DropdownMenuRootProps = ComponentPropsWithoutRef<typeof BaseMenu.Root>;

export type DropdownMenuTriggerProps = ComponentPropsWithoutRef<typeof BaseMenu.Trigger>;

export interface DropdownMenuContentProps
  extends ComponentPropsWithoutRef<typeof BaseMenu.Popup>,
    DropdownMenuContentVariantProps {
  sideOffset?: number;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
}

export interface DropdownMenuItemProps
  extends ComponentPropsWithoutRef<typeof BaseMenu.Item> {
  inset?: boolean;
  destructive?: boolean;
}

export interface DropdownMenuGroupLabelProps
  extends HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

export type DropdownMenuSeparatorProps = ComponentPropsWithoutRef<typeof BaseMenu.Separator>;

/* --- تایپ‌های تصحیح‌شده ساب‌منو (Submenu) --- */
export type DropdownMenuSubProps = ComponentPropsWithoutRef<typeof BaseMenu.SubmenuRoot>;

export interface DropdownMenuSubTriggerProps
  extends ComponentPropsWithoutRef<typeof BaseMenu.SubmenuTrigger> {
  inset?: boolean;
}

export interface DropdownMenuSubContentProps
  extends ComponentPropsWithoutRef<typeof BaseMenu.Popup>,
    DropdownMenuContentVariantProps {
  sideOffset?: number;
  alignOffset?: number;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
}

export interface DropdownMenuItemConfig {
  id?: string;
  label: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  children?: DropdownMenuItemConfig[];
}

export interface DropdownMenuGroupConfig {
  label?: string;
  items: DropdownMenuItemConfig[];
}

export interface DropdownMenuProps extends DropdownMenuRootProps {
  trigger: ReactNode;
  items?: (DropdownMenuItemConfig | DropdownMenuGroupConfig)[];
  children?: ReactNode;
  size?: ComponentSize;
  variant?: DropdownMenuVariant;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  triggerClassName?: string;
  contentClassName?: string;
}
