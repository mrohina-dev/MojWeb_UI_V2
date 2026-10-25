import { cva, type VariantProps } from "class-variance-authority";

export const carouselVariants = cva("relative isolate select-none outline-none", {
  variants: {
    orientation: {
      horizontal: "w-full",
      vertical: "min-h-0",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type CarouselVariantsProps = VariantProps<typeof carouselVariants>;

/**
 * واریانت‌های دات‌های کاروسل بر پایه سیستم رنگی دکمه‌ها
 */
export const carouselDotVariants = cva(
  "cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-200 hover:bg-primary-300 data-[active=true]:bg-primary data-[active=true]:hover:bg-primary-500",
        default:
          "bg-primary-200 hover:bg-primary-300 data-[active=true]:bg-primary data-[active=true]:hover:bg-primary-500",
        secondary:
          "bg-secondary/40 hover:bg-secondary/70 data-[active=true]:bg-secondary data-[active=true]:hover:bg-secondary-200",
        destructive:
          "bg-destructive/25 hover:bg-destructive/40 data-[active=true]:bg-destructive data-[active=true]:hover:bg-destructive-600",
        success:
          "bg-success-600/25 hover:bg-success-600/40 data-[active=true]:bg-success-600 data-[active=true]:hover:bg-success-700",
        warning:
          "bg-warning-500/30 hover:bg-warning-500/50 data-[active=true]:bg-warning-500 data-[active=true]:hover:bg-warning-600",
        lightPrimary:
          "bg-primary-100 hover:bg-primary-200 data-[active=true]:bg-primary-400 data-[active=true]:hover:bg-primary-500",
        muted:
          "bg-muted/50 hover:bg-muted/80 data-[active=true]:bg-muted-foreground data-[active=true]:hover:bg-muted-foreground/80",
        ghost:
          "bg-accent/40 hover:bg-accent data-[active=true]:bg-foreground data-[active=true]:hover:bg-foreground/80",
        link:
          "bg-primary/20 hover:bg-primary/40 data-[active=true]:bg-primary data-[active=true]:hover:bg-primary-600",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export type CarouselDotVariantsProps = VariantProps<typeof carouselDotVariants>;
