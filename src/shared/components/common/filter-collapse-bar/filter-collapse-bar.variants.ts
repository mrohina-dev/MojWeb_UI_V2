import { cva, type VariantProps } from "class-variance-authority";

export const filterCollapseBarVariants = cva(
  "w-full transition-all duration-200 overflow-hidden bg-card text-card-foreground border rounded-xl shadow-2xs",
  {
    variants: {
      variant: {
        default: "border-border",
        primary: "border-primary-300",
        lightPrimary: "border-primary-200",
        secondary: "border-secondary-600/50",
        muted: "border-border/60",
        ghost: "bg-transparent border-transparent shadow-none rounded-none",
        destructive: "border-destructive-200",
        success: "border-success-200",
        warning: "border-warning-200",
      },
      columns: {
        1: "[&_.filter-grid]:grid-cols-1",
        2: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2",
        3: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2 lg:[&_.filter-grid]:grid-cols-3",
        4: "[&_.filter-grid]:grid-cols-1 sm:[&_.filter-grid]:grid-cols-2 md:[&_.filter-grid]:grid-cols-3 xl:[&_.filter-grid]:grid-cols-4",
      },
      size: {
        sm: "p-3 text-xs [&_.filter-grid]:gap-2.5 [&_.filter-header]:pb-2.5 [&_.filter-header]:mb-2.5 [&_.filter-header]:text-xs",
        default:
          "p-4 text-sm [&_.filter-grid]:gap-4 [&_.filter-header]:pb-3 [&_.filter-header]:mb-3 [&_.filter-header]:text-sm",
        lg: "p-5 text-base [&_.filter-grid]:gap-5 [&_.filter-header]:pb-4 [&_.filter-header]:mb-4 [&_.filter-header]:text-base",
      },
      actionsStyle: {
        whitespace: "",
        background: "",
        divider: "",
      },
    },
    compoundVariants: [
      // ----------------------------------------------------
      // ۱. قوانین پدینگ، مارجین و استراکچر actionsStyle بر اساس سایز
      // ----------------------------------------------------
      {
        size: "sm",
        actionsStyle: "whitespace",
        class: "[&_.filter-actions]:mt-3 [&_.filter-actions]:pt-1",
      },
      {
        size: "default",
        actionsStyle: "whitespace",
        class: "[&_.filter-actions]:mt-4 [&_.filter-actions]:pt-1",
      },
      {
        size: "lg",
        actionsStyle: "whitespace",
        class: "[&_.filter-actions]:mt-5 [&_.filter-actions]:pt-1.5",
      },

      {
        size: "sm",
        actionsStyle: "divider",
        class:
          "[&_.filter-actions]:mt-3 [&_.filter-actions]:pt-2.5 [&_.filter-actions]:border-t",
      },
      {
        size: "default",
        actionsStyle: "divider",
        class:
          "[&_.filter-actions]:mt-4 [&_.filter-actions]:pt-3 [&_.filter-actions]:border-t",
      },
      {
        size: "lg",
        actionsStyle: "divider",
        class:
          "[&_.filter-actions]:mt-5 [&_.filter-actions]:pt-4 [&_.filter-actions]:border-t",
      },

      {
        size: "sm",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:-mx-3 [&_.filter-actions]:-mb-3 [&_.filter-actions]:mt-3 [&_.filter-actions]:px-3 [&_.filter-actions]:py-2 [&_.filter-actions]:rounded-b-xl",
      },
      {
        size: "default",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:-mx-4 [&_.filter-actions]:-mb-4 [&_.filter-actions]:mt-4 [&_.filter-actions]:px-4 [&_.filter-actions]:py-2.5 [&_.filter-actions]:rounded-b-xl",
      },
      {
        size: "lg",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:-mx-5 [&_.filter-actions]:-mb-5 [&_.filter-actions]:mt-5 [&_.filter-actions]:px-5 [&_.filter-actions]:py-3.5 [&_.filter-actions]:rounded-b-xl",
      },

      // ----------------------------------------------------
      // ۲. رنگ حاشیه بالای فوتر در حالت actionsStyle="divider" بر اساس variant
      // ----------------------------------------------------
      {
        variant: "default",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-border",
      },
      {
        variant: "primary",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-primary-400/70",
      },
      {
        variant: "lightPrimary",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-primary-100",
      },
      {
        variant: "secondary",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-secondary-200",
      },
      {
        variant: "muted",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-border/80",
      },
      {
        variant: "ghost",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-border/60",
      },
      {
        variant: "destructive",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-destructive-200",
      },
      {
        variant: "success",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-success-200",
      },
      {
        variant: "warning",
        actionsStyle: "divider",
        class: "[&_.filter-actions]:border-warning-200",
      },

      // ----------------------------------------------------
      // ۳. پس‌زمینه و بردر فوتر در حالت actionsStyle="background" بر اساس variant
      // ----------------------------------------------------
      {
        variant: "default",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-muted/50 ",
      },
      {
        variant: "primary",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-primary-100/45 ",
      },
      {
        variant: "lightPrimary",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-primary-100/25 ",
      },
      {
        variant: "secondary",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-secondary-200/30 ",
      },
      {
        variant: "muted",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-muted/40 ",
      },
      {
        variant: "ghost",
        actionsStyle: "background",
        class: "[&_.filter-actions]:bg-muted/40",
      },
      {
        variant: "destructive",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-destructive-50/40",
      },
      {
        variant: "success",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-success-50/40 ",
      },
      {
        variant: "warning",
        actionsStyle: "background",
        class:
          "[&_.filter-actions]:bg-warning-50/40",
      },
    ],
    defaultVariants: {
      variant: "default",
      columns: 3,
      size: "default",
      actionsStyle: "whitespace",
    },
  }
);

export type FilterCollapseBarVariantProps = VariantProps<
  typeof filterCollapseBarVariants
>;
