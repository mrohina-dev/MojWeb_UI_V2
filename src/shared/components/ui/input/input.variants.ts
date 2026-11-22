import { cva } from "class-variance-authority";

export const inputVariants = cva(
  [
    "flex w-full min-w-0 rounded-lg border bg-card text-foreground shadow-xs transition-colors",
    "placeholder:text-muted-foreground",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    "disabled:cursor-not-allowed disabled:bg-muted/40 disabled:opacity-50",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
  ],
  {
    variants: {
      size: {
        xs: "h-7 rounded-md px-2 text-xs",
        sm: "h-8 px-2.5 text-xs",
        default: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
        xl: "h-14 px-5 text-lg",
        full: "h-10 px-3 text-sm",
      },
      variant: {
        default: "border-primary-200 focus-visible:border-primary",
        primary:
          "border-primary/50 focus-visible:border-primary focus-visible:ring-primary/40",
        secondary:
          "border-secondary-200 bg-secondary-50 focus-visible:border-secondary-600 focus-visible:ring-secondary-600/40",
        ghost:
          "border-transparent bg-transparent shadow-none focus-visible:border-border",
        lightPrimary:
          "border-primary-200 bg-primary-50 focus-visible:border-primary focus-visible:ring-primary/40",
        destructive:
          "border-destructive-200 bg-destructive-50 focus-visible:border-destructive focus-visible:ring-destructive/50",
        success:
          "border-success-200 bg-success-50 focus-visible:border-success-600 focus-visible:ring-success-600/40",
        warning:
          "border-warning-200 bg-warning-50 focus-visible:border-warning-600 focus-visible:ring-warning-600/40",
        muted:
          "border-input bg-muted focus-visible:border-ring",
      },
      isTableInline: {
        true: "border-transparent bg-transparent shadow-none focus-visible:bg-background focus-visible:ring-inset",
        false: "",
      },
      // بعد از variant و isTableInline تا استایل اعتبارسنجی اولویت داشته باشد.
      hasError: {
        true: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/50",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
      isTableInline: false,
      hasError: false,
    },
  }
);
