import { cva, type VariantProps } from 'class-variance-authority';

export const accountBalanceBadgeVariants = cva(
  'inline-flex items-center select-none transition-all duration-200 border',
  {
    variants: {
      variant: {
        default:
          'bg-card/90 text-foreground border-border shadow-xs backdrop-blur-md',
        primary:
          'bg-primary text-primary-foreground border-primary/20 shadow-xs',
        lightPrimary:
          'bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-950/40 dark:text-primary-300 dark:border-primary-900/60',
        secondary:
          'bg-secondary text-secondary-foreground border-border/50 hover:bg-secondary/90',
        ghost:
          'bg-transparent text-foreground border-transparent hover:bg-card/60',
        muted:
          'bg-muted text-muted-foreground border-border/40',
        success:
          'bg-success-600 text-white border-transparent',
        destructive:
          'bg-destructive text-destructive-foreground border-transparent',
        warning:
          'bg-warning-500 text-foreground border-transparent',
      },
      outline: {
        true: 'bg-transparent shadow-none',
        false: '',
      },
      size: {
        sm: 'h-8 px-2.5 gap-2 text-xs rounded-lg',
        default: 'h-9 px-3.5 gap-2.5 text-sm rounded-xl',
        lg: 'h-11 px-4 gap-3 text-base rounded-2xl',
      },
    },
    compoundVariants: [
      {
        variant: ['primary', 'default'],
        outline: true,
        className: 'border-primary text-primary hover:bg-primary-50/50',
      },
      {
        variant: 'lightPrimary',
        outline: true,
        className:
          'border-primary-200 text-primary-700 hover:bg-primary-50/60 dark:border-primary-800 dark:text-primary-300',
      },
      {
        variant: 'secondary',
        outline: true,
        className:
          'border-border text-secondary-foreground hover:bg-secondary/30',
      },
      {
        variant: 'destructive',
        outline: true,
        className:
          'border-destructive text-destructive hover:bg-destructive/10',
      },
      {
        variant: 'success',
        outline: true,
        className:
          'border-success-600 text-success-600 hover:bg-success-50/50',
      },
      {
        variant: 'warning',
        outline: true,
        className:
          'border-warning-500 text-warning-700 hover:bg-warning-50/50',
      },
      {
        variant: 'muted',
        outline: true,
        className:
          'border-border text-muted-foreground hover:bg-muted/40',
      },
      {
        variant: 'ghost',
        outline: true,
        className: 'border-border text-foreground hover:bg-card/50',
      },
    ],
    defaultVariants: {
      variant: 'default',
      outline: false,
      size: 'default',
    },
  }
);

export type AccountBalanceBadgeVariantProps = VariantProps<
  typeof accountBalanceBadgeVariants
>;
