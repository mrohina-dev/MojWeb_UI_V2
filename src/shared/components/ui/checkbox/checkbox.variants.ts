import { cva, type VariantProps } from "class-variance-authority";

export const checkboxRootVariants = cva(
  "group inline-flex select-none items-center align-middle",
  {
    variants: {
      size: {
        xs: "gap-1.5",
        sm: "gap-2",
        default: "gap-2",
        lg: "gap-2.5",
        xl: "gap-3",
      },
      isTableInline: {
        true: "gap-1",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      isTableInline: false,
    },
  }
);

export const checkboxControlVariants = cva(
  [
    "peer relative inline-flex shrink-0 items-center justify-center border shadow-2xs transition-all duration-150 cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
  ],
  {
    variants: {
      size: {
        xs: "size-3.5 rounded-[2.5px]",
        sm: "size-4 rounded-[3px]",
        default: "size-[18px] rounded-[4px]",
        lg: "size-5 rounded-[5px]",
        xl: "size-6 rounded-[6px]",
      },
      variant: {
        default: [
          "border-primary-200 bg-card text-foreground",
          "hover:border-primary-400 focus-visible:border-primary",
          "data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground",
          "data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground",
        ],
        primary: [
          "border-primary/50 bg-primary/10 text-primary",
          "hover:border-primary focus-visible:ring-primary/40",
          "data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground",
          "data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground",
        ],
        secondary: [
          "border-secondary bg-card text-secondary-foreground",
          "hover:border-secondary-foreground/50 focus-visible:ring-secondary/40",
          "data-[checked]:border-secondary data-[checked]:bg-secondary data-[checked]:text-secondary-foreground",
          "data-[indeterminate]:border-secondary data-[indeterminate]:bg-secondary data-[indeterminate]:text-secondary-foreground",
        ],
        ghost: [
          "border-border bg-transparent text-foreground shadow-none",
          "hover:border-foreground/50 hover:bg-muted/40",
          "data-[checked]:border-foreground data-[checked]:bg-foreground data-[checked]:text-background",
          "data-[indeterminate]:border-foreground data-[indeterminate]:bg-foreground data-[indeterminate]:text-background",
        ],
        lightPrimary: [
          "border-primary-400 bg-primary-400/10 text-primary-400",
          "hover:border-primary-400/60 hover:bg-primary-400/15 focus-visible:ring-primary-400/40",
          "data-[checked]:border-primary-400 data-[checked]:bg-primary-400 data-[checked]:text-primary-foreground",
          "data-[indeterminate]:border-primary-400 data-[indeterminate]:bg-primary-400 data-[indeterminate]:text-primary-foreground",
        ],
        destructive: [
          "border-destructive/50 bg-card text-destructive",
          "hover:border-destructive focus-visible:ring-destructive/40",
          "data-[checked]:border-destructive data-[checked]:bg-destructive data-[checked]:text-destructive-foreground",
          "data-[indeterminate]:border-destructive data-[indeterminate]:bg-destructive data-[indeterminate]:text-destructive-foreground",
        ],
        success: [
          "border-success-500/60 bg-card text-success-700",
          "hover:border-success-700 focus-visible:ring-success-500/40",
          "data-[checked]:border-success-700 data-[checked]:bg-success-700 data-[checked]:text-background",
          "data-[indeterminate]:border-success-700 data-[indeterminate]:bg-success-700 data-[indeterminate]:text-background",
        ],
        warning: [
          "border-warning-500/70 bg-card text-warning-700",
          "hover:border-warning-700 focus-visible:ring-warning-500/40",
          "data-[checked]:border-warning-700 data-[checked]:bg-warning-700 data-[checked]:text-background",
          "data-[indeterminate]:border-warning-700 data-[indeterminate]:bg-warning-700 data-[indeterminate]:text-background",
        ],
        muted: [
          "border-border bg-muted/40 text-muted-foreground",
          "hover:border-muted-foreground/60 focus-visible:ring-muted-foreground/40",
          "data-[checked]:border-muted-foreground data-[checked]:bg-muted-foreground data-[checked]:text-background",
          "data-[indeterminate]:border-muted-foreground data-[indeterminate]:bg-muted-foreground data-[indeterminate]:text-background",
        ],
      },
      isTableInline: {
        true: [
          "opacity-40 shadow-none",
          "hover:opacity-100 group-hover:opacity-100",
          "data-[checked]:opacity-100 data-[indeterminate]:opacity-100",
        ],
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
      isTableInline: false,
    },
  }
);

/** منبع تایپ size، variant و isTableInline همین CVA است. */
export type CheckboxVariantProps = VariantProps<
  typeof checkboxControlVariants
>;

export const checkboxIconVariants = cva("", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-3.5",
      default: "size-4",
      lg: "size-[18px]",
      xl: "size-5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const checkboxLabelVariants = cva(
  "select-none font-normal text-foreground",
  {
    variants: {
      size: {
        xs: "text-xs",
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
        xl: "text-lg",
      },
      disabled: {
        true: "text-muted-foreground",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      disabled: false,
    },
  }
);

export const checkboxDescriptionVariants = cva(
  "select-none text-muted-foreground",
  {
    variants: {
      size: {
        xs: "text-[10px]",
        sm: "text-[11px]",
        default: "text-xs",
        lg: "text-sm",
        xl: "text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);
