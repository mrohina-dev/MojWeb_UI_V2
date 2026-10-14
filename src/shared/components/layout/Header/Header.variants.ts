import { cva } from 'class-variance-authority';

export const headerVariants = cva(
  [
    'sticky top-0 z-40 flex h-16 w-full items-center justify-between backdrop-blur-md transition-all md:px-6',
    // ایجاد حس عمق فیزیکی و رو بودن:
    // ۱. سایه ملایم جهت دار رو به پایین
    // ۲. خط پایینی ملایم که مانع بریدگی بصری نشود
    // ۳. هایلایت داخلی بسیار ظریف
    'border-b',
    'shadow-[0_3px_10px_-2px_rgba(0,0,0,0.04),0_1px_3px_0_rgba(0,0,0,0.02)]',
    'dark:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.3)]',
  ],
  {
    variants: {
      variant: {
        // در حالت default:
        // با کاهش جزئی آلفای پس‌زمینه (bg-sidebar/90)، افکت شیشه‌ای محتوای اسکرول‌شده زیرین را تار کرده و حس بالا بودن لایه را القا می‌کند.
        default:
          'border-sidebar-border/60 bg-sidebar/90 text-sidebar-foreground',

        // در حالت primary:
        // سایه همرنگ با پالت با عمق بیشتر
        primary:
          'border-primary/20 bg-primary/95 text-primary-foreground shadow-[0_4px_14px_-2px_oklch(0.46_0.12_248/0.25)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export const headerTitleVariants = cva(
  'text-base font-bold tracking-tight select-none transition-colors',
  {
    variants: {
      variant: {
        default: 'text-primary',
        primary: 'text-current',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export const headerActionButtonVariants = cva('transition-colors', {
  variants: {
    variant: {
      default:
        'text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
      primary: 'text-current/80 hover:bg-current/15 hover:text-current',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const headerLogoutButtonVariants = cva('transition-colors', {
  variants: {
    variant: {
      default:
        'text-sidebar-foreground/75 hover:bg-destructive/10 hover:text-destructive focus-visible:ring-destructive/30',
      primary:
        'text-current/80 hover:bg-destructive hover:text-destructive-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const headerDividerVariants = cva('mx-1 h-5 w-px transition-colors', {
  variants: {
    variant: {
      default: 'bg-sidebar-border/80',
      primary: 'bg-current/20',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
