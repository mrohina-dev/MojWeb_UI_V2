import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { PopoverContentVariantProps } from "./popover.variants";
import { Popover as BasePopover } from "@base-ui/react";

export type PopoverRootProps = ComponentPropsWithoutRef<typeof BasePopover.Root>;
export type PopoverTriggerProps = ComponentPropsWithoutRef<typeof BasePopover.Trigger>;

export type PopoverContentProps = ComponentPropsWithoutRef<typeof BasePopover.Popup> &
  PopoverContentVariantProps & {
    sideOffset?: number;
    side?: "top" | "bottom" | "left" | "right";
    align?: "start" | "center" | "end";
  };

export type PopoverTitleProps = ComponentPropsWithoutRef<typeof BasePopover.Title>;
export type PopoverDescriptionProps = ComponentPropsWithoutRef<typeof BasePopover.Description>;
export type PopoverCloseProps = ComponentPropsWithoutRef<typeof BasePopover.Close>;

/* هلپرهایی که به صورت تابعی در اختیار مصرف‌کننده قرار می‌گیرد */
export type PopoverRenderHelpers = {
  close: () => void;
};

export type PopoverRenderFunction = (helpers: PopoverRenderHelpers) => ReactNode;

export type PopoverChildren = ReactNode | PopoverRenderFunction;

/* با Omit کردن children از PopoverRootProps تداخل با تایپ داخلی Base UI کاملاً حل می‌شود */
export type PopoverProps = Omit<PopoverRootProps, "children"> & {
  trigger: ReactNode;
  children: PopoverChildren;
  title?: ReactNode;
  description?: ReactNode;
  showClose?: boolean;
  size?: PopoverContentProps["size"];
  side?: PopoverContentProps["side"];
  align?: PopoverContentProps["align"];
  sideOffset?: number;
  triggerClassName?: string;
  contentClassName?: string;
};
