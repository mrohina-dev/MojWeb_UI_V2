import { cva, type VariantProps } from "class-variance-authority";

export const fileUploaderInputVariants = cva(
  [
    "group relative flex w-full items-center justify-between overflow-hidden rounded-lg border bg-card text-foreground shadow-xs transition-colors duration-150",
    "focus-within:outline-none focus-within:ring-1",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/40",
  ],
  {
    variants: {
      /**
       * پالت رنگی کامپوننت بر اساس تایپ استاندارد ComponentVariant
       */
      variant: {
        default: [
          "border-border hover:border-border",
          "focus-within:border-ring focus-within:ring-ring",
        ],
        primary: [
          "border-primary-200 hover:border-primary-400",
          "focus-within:border-primary focus-within:ring-primary",
        ],
        lightPrimary: [
          "border-primary-100 bg-primary-50/20 hover:border-primary-300",
          "focus-within:border-primary-500 focus-within:ring-primary-500",
        ],
        secondary: [
          "border-secondary-200 hover:border-secondary-500",
          "focus-within:border-secondary-600 focus-within:ring-secondary-600",
        ],
        success: [
          "border-success-500/40 hover:border-success-600",
          "focus-within:border-success-600 focus-within:ring-success-600",
        ],
        warning: [
          "border-warning-500/40 hover:border-warning-600",
          "focus-within:border-warning-600 focus-within:ring-warning-600",
        ],
        destructive: [
          "border-destructive/50 hover:border-destructive",
          "focus-within:border-destructive focus-within:ring-destructive",
        ],
        ghost: [
          "border-transparent bg-transparent shadow-none hover:bg-muted/40",
          "focus-within:border-border focus-within:ring-ring",
        ],
        muted: [
          "border-border/60 bg-muted/30 hover:border-border hover:bg-muted/50",
          "focus-within:border-ring focus-within:ring-ring",
        ],
      },
      size: {
        xs: "h-7 text-xs ps-2 pe-1 rounded-md",
        sm: "h-8 text-xs ps-2.5 pe-1",
        default: "h-10 text-sm ps-3 pe-1.5",
        lg: "h-12 text-base ps-3.5 pe-2",
        xl: "h-14 text-base ps-4 pe-2.5",
        full: "h-auto min-h-10 text-sm ps-3 pe-2 py-1.5",
      },
      hasError: {
        true: "border-destructive! focus-within:border-destructive! focus-within:ring-destructive/50!",
        false: "",
      },
      isDragging: {
        true: "border-dashed border-primary! bg-primary-50/50! ring-1 ring-primary!",
        false: "",
      },
      disabled: {
        true: "pointer-events-none opacity-50 bg-muted/30",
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
