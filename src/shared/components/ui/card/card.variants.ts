import { cva } from "class-variance-authority";

export const cardVariants = cva(
  "w-full rounded-2xl border transition-all duration-200 shadow-sm text-start",
  {
    variants: {
      variant: {
        default: "bg-card border-border text-card-foreground",
        primary:
          "bg-primary-50 border-primary-200 text-foreground shadow-primary/5 hover:border-primary-400",
        lightPrimary:
          "bg-primary-50/50 border-primary-100 text-foreground hover:border-primary-200",
        secondary:
          "bg-secondary-50 border-secondary-200 text-secondary-foreground hover:bg-secondary-100",
        muted: "bg-muted/50 border-border/80 text-muted-foreground",
        ghost:
          "bg-transparent border-transparent shadow-none hover:bg-muted/50",
        success:
          "bg-success-50 border-success-500/30 text-foreground hover:border-success-500/50 shadow-success-500/5",
        warning:
          "bg-warning-50 border-warning-500/30 text-foreground hover:border-warning-500/50 shadow-warning-500/5",
        destructive:
          "bg-destructive-50 border-destructive-500/30 text-foreground hover:border-destructive-500/50 shadow-destructive-500/5",
      },
      size: {
        xs: "p-2.5 space-y-2.5 text-xs",
        sm: "p-3 space-y-3.5 text-xs sm:text-sm",
        default: "p-4 space-y-4 text-sm",
        lg: "p-5 space-y-5 text-base",
        xl: "p-6 space-y-6 text-base",
        full: "p-6 md:p-7 space-y-6 w-full min-h-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export const cardHeaderVariants = cva(
  "flex items-center justify-between gap-3 transition-colors",
  {
    variants: {
      variant: {
        default: "border-border/70",
        primary: "border-primary-200/80",
        lightPrimary: "border-primary-100",
        secondary: "border-secondary-200/70",
        muted: "border-border/60",
        ghost: "border-border/40",
        success: "border-success-500/25",
        warning: "border-warning-500/25",
        destructive: "border-destructive-500/25",
      },
      size: {
        xs: "pb-2",
        sm: "pb-2.5",
        default: "pb-3",
        lg: "pb-4",
        xl: "pb-5",
        full: "pb-5",
      },
      bordered: {
        true: "border-b",
        false: "border-b-0 pb-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      bordered: true,
    },
  }
);

export const cardIconContainerVariants = cva(
  "flex shrink-0 items-center justify-center border transition-all duration-200",
  {
    variants: {
      variant: {
        default: "bg-primary-50 border-primary-200/60 text-primary-600",
        primary:
          "bg-primary text-primary-foreground border-transparent shadow-xs",
        lightPrimary: "bg-primary-100 border-primary-200 text-primary-700",
        secondary:
          "bg-secondary-200 border-secondary-600/20 text-secondary-700",
        muted: "bg-muted border-border text-muted-foreground",
        ghost: "bg-muted border-transparent text-foreground",
        success: "bg-success-200 border-success-500/30 text-success-700",
        warning: "bg-warning-200 border-warning-500/30 text-warning-700",
        destructive:
          "bg-destructive-200 border-destructive-500/30 text-destructive-700",
      },
      size: {
        xs: "size-7 rounded-md",
        sm: "size-8 rounded-lg",
        default: "size-9 rounded-lg",
        lg: "size-10 rounded-xl",
        xl: "size-12 rounded-xl",
        full: "size-12 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export const cardTitleVariants = cva(
  "font-semibold text-foreground truncate",
  {
    variants: {
      size: {
        xs: "text-xs font-medium",
        sm: "text-xs sm:text-sm font-semibold",
        default: "text-sm font-semibold",
        lg: "text-base font-semibold",
        xl: "text-lg font-bold",
        full: "text-lg font-bold",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export const cardDescriptionVariants = cva(
  "text-muted-foreground leading-relaxed",
  {
    variants: {
      size: {
        xs: "text-[11px]",
        sm: "text-xs",
        default: "text-xs sm:text-sm",
        lg: "text-sm",
        xl: "text-sm sm:text-base",
        full: "text-sm sm:text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);
