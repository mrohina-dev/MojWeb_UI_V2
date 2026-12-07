import { cva } from "class-variance-authority";
import type { ComponentSize, ComponentVariant } from "@/shared/types/ui.types";

const defaultTriggerSize = "h-10 px-3 text-sm";
const defaultItemSize = "px-2.5 py-1.5 text-sm";

const triggerSizes = {
  xs: "h-7 rounded-md px-2 text-xs",
  sm: "h-8 px-2.5 text-xs",
  default: defaultTriggerSize,
  lg: "h-12 px-4 text-base",
  xl: "h-14 px-5 text-lg",
  full: defaultTriggerSize,
} satisfies Record<ComponentSize, string>;

const popupSizes = {
  xs: "text-xs",
  sm: "text-xs",
  default: "text-sm",
  lg: "text-base",
  xl: "text-lg",
  full: "text-sm",
} satisfies Record<ComponentSize, string>;

const itemSizes = {
  xs: "px-2 py-0.5 text-xs",
  sm: "px-2 py-1 text-xs",
  default: defaultItemSize,
  lg: "px-3 py-2 text-base",
  xl: "px-4 py-2.5 text-lg",
  full: defaultItemSize,
} satisfies Record<ComponentSize, string>;

// Keep complete Tailwind utility names as literals for source detection.
const primaryInteraction =
  "focus-visible:border-primary focus-visible:ring-primary/40 data-[popup-open]:border-primary data-[popup-open]:ring-primary/40";
const destructiveInteraction =
  "focus-visible:border-destructive focus-visible:ring-destructive/50 data-[popup-open]:border-destructive data-[popup-open]:ring-destructive/50";

const triggerColors = {
  default:
    "border-primary-200 hover:border-primary-300 focus-visible:border-primary data-[popup-open]:border-primary",
  primary: `border-primary/50 ${primaryInteraction}`,
  secondary:
    "border-secondary-200 focus-visible:border-secondary-600 focus-visible:ring-secondary-600/40 data-[popup-open]:border-secondary-600 data-[popup-open]:ring-secondary-600/40",
  ghost:
    "border-transparent bg-transparent shadow-none focus-visible:border-border data-[popup-open]:border-border",
  lightPrimary: `border-primary-200 ${primaryInteraction}`,
  destructive: `border-destructive-200 ${destructiveInteraction}`,
  success:
    "border-success-200 focus-visible:border-success-600 focus-visible:ring-success-600/40 data-[popup-open]:border-success-600 data-[popup-open]:ring-success-600/40",
  warning:
    "border-warning-200 focus-visible:border-warning-600 focus-visible:ring-warning-600/40 data-[popup-open]:border-warning-600 data-[popup-open]:ring-warning-600/40",
  muted: "border-input focus-visible:border-ring data-[popup-open]:border-ring",
} satisfies Record<ComponentVariant, string>;

export const selectTriggerVariants = cva(
  [
    "group flex min-w-0 items-center justify-between gap-2 rounded-lg border",
    "bg-card text-start text-foreground shadow-xs transition-colors",
    "select-none outline-none",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    "data-[popup-open]:ring-1 data-[popup-open]:ring-ring",
    "disabled:cursor-not-allowed disabled:bg-muted/40 disabled:opacity-50",
  ],
  {
    variants: {
      size: triggerSizes,
      variant: triggerColors,
      fullWidth: {
        true: "w-full",
        false: "w-fit min-w-48",
      },
      // Keep after variant so cn resolves border/ring conflicts in favor of error.
      hasError: {
        true: `border-destructive hover:border-destructive ${destructiveInteraction}`,
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
      fullWidth: false,
      hasError: false,
    },
  },
);

export const selectPopupVariants = cva(
  [
    "z-50 min-w-(--anchor-width) overflow-hidden rounded-lg border border-border",
    "bg-popover text-start text-popover-foreground shadow-md outline-none",
    "flex max-h-[min(var(--available-height),18rem)] flex-col",
    "origin-(--transform-origin)",
    "transition-[transform,opacity] duration-150 ease-out",
    "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
  ],
  {
    variants: { size: popupSizes },
    defaultVariants: { size: "default" },
  },
);

export const selectItemVariants = cva(
  [
    "relative flex w-full cursor-default select-none items-center justify-between",
    "rounded-md text-start outline-none transition-colors",
    "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
    "data-[selected]:bg-primary/10 data-[selected]:font-medium data-[selected]:text-primary",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
  ],
  {
    variants: { size: itemSizes },
    defaultVariants: { size: "default" },
  },
);