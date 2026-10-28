import { cva, type VariantProps } from "class-variance-authority";

export const fileUploaderInputVariants = cva(
  [
    "group relative flex w-full items-center justify-between rounded-lg border bg-card text-foreground shadow-xs transition-colors duration-150",
    "focus-within:outline-none focus-within:ring-1 focus-within:ring-ring",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/40",
  ],
  {
    variants: {
      variant: {
        default: "border-input hover:border-input focus-within:border-ring",
        primary: "border-primary-200 hover:border-primary-300 focus-within:border-primary focus-within:ring-primary",
        lightPrimary: "border-primary-100 bg-primary-50/20 hover:border-primary-200 focus-within:border-primary",
        secondary: "border-border hover:border-border/80 focus-within:border-secondary",
        success: "border-success-500/40 hover:border-success-500/60 focus-within:border-success-600",
        warning: "border-warning-500/40 hover:border-warning-500/60 focus-within:border-warning-600",
        destructive: "border-destructive/50 hover:border-destructive focus-within:border-destructive focus-within:ring-destructive",
        ghost: "border-transparent bg-transparent shadow-none hover:bg-muted/40 focus-within:border-border",
        muted: "border-muted bg-muted/30 hover:bg-muted/50 focus-within:border-ring",
      },
      size: {
        xs: "h-7 text-xs px-2 rounded-md",
        sm: "h-8 text-xs px-2.5",
        default: "h-10 text-sm px-3",
        lg: "h-12 text-base px-4",
        xl: "h-14 text-base px-5",
        full: "h-auto min-h-10 text-sm px-3 py-1.5",
      },
      hasError: {
        true: "!border-destructive !focus-within:ring-destructive/50",
        false: "",
      },
      isDragging: {
        true: "border-dashed !border-primary !bg-primary-50/50 !ring-1 !ring-primary",
        false: "",
      },
      disabled: {
        true: "pointer-events-none opacity-50 bg-muted/40",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      hasError: false,
      isDragging: false,
      disabled: false,
    },
  }
);

export type FileUploaderInputVariantProps = VariantProps<
  typeof fileUploaderInputVariants
>;
