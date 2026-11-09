import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode, RefObject } from 'react';
import type { Dialog as BaseUIDialog } from '@base-ui/react/dialog';
import type { VariantProps } from 'class-variance-authority';
import type {
  sheetContentVariants,
  sheetDescriptionVariants,
  sheetHeaderVariants,
  sheetTitleVariants,
} from './sheet.variants';

export type SheetSide = 'right' | 'left' | 'top' | 'bottom';
export type SheetSize = 'sm' | 'default' | 'lg' | 'xl' | 'full';
export type SheetVariant = 'default' | 'primary';

export type BaseSheetProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Root>;
export type SheetTriggerProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Trigger>;
export type SheetPortalProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Portal>;
export type SheetCloseProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Close>;
export type SheetBackdropProps = ComponentPropsWithoutRef<typeof BaseUIDialog.Backdrop>;

export interface SheetContentProps
  extends ComponentPropsWithoutRef<typeof BaseUIDialog.Popup>,
    VariantProps<typeof sheetContentVariants> {
  showCloseButton?: boolean;
  container?: HTMLElement | null | RefObject<HTMLElement | null>;
}

export interface SheetHeaderProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sheetHeaderVariants> {}

export type SheetFooterProps = HTMLAttributes<HTMLDivElement>;

export interface SheetTitleProps
  extends ComponentPropsWithoutRef<typeof BaseUIDialog.Title>,
    VariantProps<typeof sheetTitleVariants> {}

export interface SheetDescriptionProps
  extends ComponentPropsWithoutRef<typeof BaseUIDialog.Description>,
    VariantProps<typeof sheetDescriptionVariants> {}

export interface SheetProps extends BaseSheetProps {
  trigger?: ReactNode;
  side?: SheetSide;
  size?: SheetSize;
  variant?: SheetVariant;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  showCloseButton?: boolean;
  contentClassName?: string;
}
