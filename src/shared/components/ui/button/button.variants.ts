import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary-500 active:bg-primary-700",
        primary:
          "bg-primary text-primary-foreground shadow hover:bg-primary-500 active:bg-primary-700",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary-200 active:bg-secondary-200",
        ghost:
          "hover:bg-accent hover:text-accent-foreground active:bg-muted text-foreground",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive-600 active:bg-destructive-700",
        success:
          "bg-success-600 text-white shadow-sm hover:bg-success-700 active:bg-success-700",
        warning:
          "bg-warning-500 text-foreground shadow-sm hover:bg-warning-600 active:bg-warning-700",
        lightPrimary:
          "bg-primary-200/70 text-primary-700 shadow-xs hover:bg-primary-200/90 active:bg-primary-200",
        muted:
          "bg-muted text-muted-foreground shadow-xs hover:bg-muted/80 active:bg-muted/70",
        link:
          "text-primary underline-offset-4 hover:underline active:opacity-80 p-0 h-auto",
      },
      outline: {
        true: "bg-transparent border shadow-none",
        false: "",
      },
      size: {
        xs: "h-6 rounded-md px-2 text-xs gap-1 [&_svg]:size-3.5",
        sm: "h-7 rounded-md px-3 text-xs [&_svg]:size-3.5",
        md: "h-8 rounded-md px-3 text-xs [&_svg]:size-3.5",
        default: "h-10 rounded-lg px-4 py-2 [&_svg]:size-4",
        lg: "h-12 rounded-lg px-6 text-base [&_svg]:size-5",
        xl: "h-14 rounded-xl px-8 text-lg [&_svg]:size-6",
      },
      iconOnly: {
        true: "p-0 shrink-0",
        false: "",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-md",
        default: "",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    compoundVariants: [
      // ۱. اگر iconOnly باشد و shape مشخص نشده باشد، پیش‌فرض rounded-full است
      {
        iconOnly: true,
        shape: "default",
        className: "rounded-full",
      },
      // ۲. نسبت ابعاد مربعی برای دکمه‌های آیکونی در هر سایز
      {
        iconOnly: true,
        size: "xs",
        className: "w-6 h-6",
      },
      {
        iconOnly: true,
        size: "sm",
        className: "w-7 h-7",
      },
      {
        iconOnly: true,
        size: "md",
        className: "w-8 h-8",
      },
      {
        iconOnly: true,
        size: "default",
        className: "w-10 h-10",
      },
      {
        iconOnly: true,
        size: "lg",
        className: "w-12 h-12",
      },
      {
        iconOnly: true,
        size: "xl",
        className: "w-14 h-14",
      },
      // ۳. استایل‌های Outline با Variants طبق شیدهای دقیق تم شما
      {
        variant: ["primary", "default"],
        outline: true,
        className:
          "border-primary text-primary hover:bg-primary-50 active:bg-primary-100",
      },
      {
        variant: "destructive",
        outline: true,
        className:
          "border-destructive text-destructive hover:bg-destructive-50 active:bg-destructive-100",
      },
      {
        variant: "success",
        outline: true,
        className:
          "border-success-600 text-success-600 hover:bg-success-50 active:bg-success-100",
      },
      {
        variant: "warning",
        outline: true,
        className:
          "border-warning-500 text-warning-700 hover:bg-warning-50 active:bg-warning-100",
      },
      {
        variant: "secondary",
        outline: true,
        className:
          "border-border text-secondary-foreground hover:bg-accent hover:text-accent-foreground active:bg-muted",
      },
      {
        variant: "lightPrimary",
        outline: true,
        className:
          "border-primary-200 text-primary-700 bg-primary-50/50 hover:bg-primary-50 active:bg-primary-100",
      },
      {
        variant: "muted",
        outline: true,
        className:
          "border-border text-muted-foreground hover:bg-muted active:bg-muted/80",
      },
      {
        variant: "ghost",
        outline: true,
        className:
          "border border-current bg-transparent hover:bg-current/10",
      },
      {
        variant: "link",
        outline: true,
        className: "border-b border-current rounded-none px-0",
      },
    ],
    defaultVariants: {
      variant: "primary",
      outline: false,
      size: "default",
      iconOnly: false,
      shape: "default",
      fullWidth: false,
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
