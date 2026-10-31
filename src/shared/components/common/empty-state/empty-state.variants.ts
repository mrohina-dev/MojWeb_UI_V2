import { cva } from 'class-variance-authority';

export const emptyStateVariants = cva(
  'flex w-full items-center justify-center text-center',
  {
    variants: {
      appearance: {
        // بدون هیچ بوردر یا پس‌زمینه اضافه - ایده‌آل برای داخل PageCard یا مودال‌ها
        minimal: 'bg-transparent',
        // پس‌زمینه فوق‌العاده محو و ظریف بدون ایجاد حس کارت جداگانه
        soft: 'rounded-2xl bg-muted/40',
        // قاب خط‌چین برای صفحاتی که بافت خالی بدون کارت دارند
        outlined: 'rounded-2xl border border-dashed border-border bg-transparent',
      },
      size: {
        xs: 'min-h-36 p-4',
        sm: 'min-h-44 p-5',
        default: 'min-h-56 p-6',
        lg: 'min-h-72 p-8',
        xl: 'min-h-80 p-10',
        full: 'min-h-96 p-12',
      },
    },
    defaultVariants: {
      appearance: 'minimal',
      size: 'default',
    },
  }
);

export const emptyStateIconVariants = cva(
  'mb-4 inline-flex shrink-0 items-center justify-center rounded-2xl [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-muted text-muted-foreground',
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary text-secondary-foreground',
        ghost: 'bg-transparent text-muted-foreground ring-1 ring-border',
        lightPrimary: 'bg-primary-50 text-primary-700',
        destructive: 'bg-destructive-50 text-destructive-600',
        success: 'bg-success-50 text-success-600',
        warning: 'bg-warning-50 text-warning-600',
        muted: 'bg-muted text-muted-foreground',
      },
      size: {
        xs: 'size-10 [&>svg]:size-5',
        sm: 'size-11 [&>svg]:size-5',
        default: 'size-12 [&>svg]:size-6',
        lg: 'size-14 [&>svg]:size-7',
        xl: 'size-16 [&>svg]:size-8',
        full: 'size-20 [&>svg]:size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export const emptyStateMessageVariants = cva(
  'font-semibold tracking-tight',
  {
    variants: {
      size: {
        xs: 'text-sm',
        sm: 'text-base',
        default: 'text-lg',
        lg: 'text-xl',
        xl: 'text-2xl',
        full: 'text-2xl',
      },
      textVariant: {
        default: 'text-foreground',
        muted: 'text-muted-foreground',
        primary: 'text-primary',
        secondary: 'text-secondary-foreground',
        destructive: 'text-destructive',
        gradient:
          'bg-gradient-to-r from-primary to-info-600 bg-clip-text text-transparent',
      },
    },
    defaultVariants: {
      size: 'default',
      textVariant: 'default',
    },
  }
);

export const emptyStateDescriptionVariants = cva(
  'mt-2 max-w-md text-muted-foreground',
  {
    variants: {
      size: {
        xs: 'text-xs',
        sm: 'text-sm',
        default: 'text-sm',
        lg: 'text-base',
        xl: 'text-base',
        full: 'text-lg',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);
