import { cva, type VariantProps } from "class-variance-authority";

export const filterCollapseBarVariants = cva(
  "w-full transition-all duration-200",
  {
    variants: {
      variant: {
        default:
          "bg-card text-card-foreground border border-border rounded-xl shadow-2xs",
        primary:
          "bg-primary-50/40 text-foreground border border-primary-200/80 rounded-xl shadow-2xs",
        lightPrimary:
          "bg-primary-50/60 text-foreground border border-primary-100 rounded-xl shadow-2xs",
        secondary:
          "bg-secondary/40 text-foreground border border-secondary-200 rounded-xl",
        muted:
          "bg-muted/40 text-foreground border border-border/60 rounded-xl",
        ghost: "bg-transparent border-transparent",
        destructive:
          "bg-destructive-50/40 text-foreground border border-destructive-200 rounded-xl shadow-2xs",
        success:
          "bg-success-50/40 text-foreground border border-success-200 rounded-xl shadow-2xs",
        warning:
          "bg-warning-50/40 text-foreground border border-warning-200 rounded-xl shadow-2xs",
      },
      columns: {
        1: "[&_.filter-grid]:grid-cols-1",
        2: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2",
        3: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2 lg:[&_.filter-grid]:grid-cols-3",
        4: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2 md:[&_.filter-grid]:grid-cols-3 xl:[&_.filter-grid]:grid-cols-4",
      },
      size: {
        sm: "p-3 text-xs [&_.filter-grid]:gap-2.5 [&_.filter-header]:pb-2.5 [&_.filter-header]:mb-2.5 [&_.filter-header]:text-xs [&_.filter-actions]:pt-2.5",
        default:
          "p-4 text-sm [&_.filter-grid]:gap-4 [&_.filter-header]:pb-3 [&_.filter-header]:mb-3 [&_.filter-header]:text-sm [&_.filter-actions]:pt-3",
        lg: "p-5 text-base [&_.filter-grid]:gap-5 [&_.filter-header]:pb-4 [&_.filter-header]:mb-4 [&_.filter-header]:text-base [&_.filter-actions]:pt-4",
      },
    },
    defaultVariants: {
      variant: "default",
      columns: 3,
      size: "default",
    },
  }
);

export type FilterCollapseBarVariantProps = VariantProps<
  typeof filterCollapseBarVariants
>;
