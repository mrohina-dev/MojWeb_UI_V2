import { cva } from 'class-variance-authority';

export const sidebarContainerVariants = cva(
  [
    'relative z-30 flex h-full flex-col border-s border-sidebar-border/70 select-none overflow-visible',
    'transition-[width,opacity,border-color,box-shadow] duration-300 ease-in-out',
    // ایجاد حس عمق و جلو بودن سایدبار نسبت به محتوای اصلی داشبورد:
    // سایه نرم هدایت‌شده به سمت محتوای صفحه (در RTL به چپ و در LTR به راست)
    'rtl:shadow-[-4px_0_16px_-4px_rgba(0,0,0,0.05),-1px_0_3px_0_rgba(0,0,0,0.02)]',
    'ltr:shadow-[4px_0_16px_-4px_rgba(0,0,0,0.05),1px_0_3px_0_rgba(0,0,0,0.02)]',
    'dark:rtl:shadow-[-6px_0_20px_-4px_rgba(0,0,0,0.35)]',
    'dark:ltr:shadow-[6px_0_20px_-4px_rgba(0,0,0,0.35)]',
  ],
  {
    variants: {
      variant: {
        default: 'bg-sidebar text-sidebar-foreground',
        primary:
          'bg-primary text-primary-foreground border-primary/20 rtl:shadow-[-6px_0_20px_-4px_oklch(0.46_0.12_248/0.25)] ltr:shadow-[6px_0_20px_-4px_oklch(0.46_0.12_248/0.25)]',
      },
      state: {
        expanded: 'w-64 opacity-100',
        collapsed: '',
      },
      collapseMode: {
        mini: '',
        hidden: '',
      },
    },
    compoundVariants: [
      {
        state: 'collapsed',
        collapseMode: 'mini',
        className: 'w-18 opacity-100',
      },
      {
        state: 'collapsed',
        collapseMode: 'hidden',
        className: 'w-0 border-s-0 opacity-0 pointer-events-none p-0 shadow-none',
      },
    ],
    defaultVariants: {
      variant: 'default',
      state: 'expanded',
      collapseMode: 'mini',
    },
  }
);

export const sidebarHeaderVariants = cva(
  'relative flex h-16 shrink-0 items-center justify-between px-4 transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-sidebar text-sidebar-foreground',
        primary: 'bg-primary-700/30 text-primary-foreground',
      },
      isCollapsed: {
        true: 'justify-center px-2',
        false: 'justify-between',
      },
    },
    defaultVariants: {
      variant: 'default',
      isCollapsed: false,
    },
  }
);

/**
 * جداکننده مدرن هدر: با مارجین و فید تدریجی
 */
export const sidebarHeaderDividerVariants = cva(
  'h-px transition-all duration-300',
  {
    variants: {
      variant: {
        default:
          'mx-3 bg-gradient-to-r from-transparent via-sidebar-border to-transparent',
        primary:
          'mx-3 bg-gradient-to-r from-transparent via-white/20 to-transparent',
      },
      isCollapsed: {
        true: 'mx-2 opacity-50',
        false: 'mx-3 opacity-100',
      },
    },
    defaultVariants: {
      variant: 'default',
      isCollapsed: false,
    },
  }
);

export const sidebarItemVariants = cva(
  [
    'group/item relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium outline-none',
    'transition-all duration-150 cursor-pointer',
    'focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-1',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: '',
        primary: '',
      },
      isActive: {
        true: '',
        false: '',
      },
      isSubActive: {
        true: '',
        false: '',
      },
      isCollapsed: {
        true: 'justify-center items-center p-0 h-10 w-10 shrink-0',
        false: 'justify-start',
      },
    },
    compoundVariants: [
      {
        variant: 'default',
        isActive: true,
        className: 'bg-primary/10 text-primary font-bold shadow-2xs',
      },
      {
        variant: 'default',
        isActive: false,
        className:
          'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
      },
      {
        variant: 'default',
        isSubActive: true,
        className: 'bg-sidebar-accent/80 text-sidebar-foreground font-semibold',
      },
      {
        variant: 'primary',
        isActive: true,
        className: 'bg-white/20 text-white font-bold shadow-2xs',
      },
      {
        variant: 'primary',
        isActive: false,
        className: 'text-white/80 hover:bg-white/10 hover:text-white',
      },
      {
        variant: 'primary',
        isSubActive: true,
        className: 'bg-white/15 text-white font-semibold',
      },
    ],
    defaultVariants: {
      variant: 'default',
      isActive: false,
      isSubActive: false,
      isCollapsed: false,
    },
  }
);

export const sidebarGroupLabelVariants = cva(
  'px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-opacity duration-200 select-none truncate',
  {
    variants: {
      variant: {
        default: 'text-sidebar-foreground/60',
        primary: 'text-primary-foreground/60',
      },
      isCollapsed: {
        true: 'opacity-0 h-0 p-0 overflow-hidden',
        false: 'opacity-100',
      },
    },
    defaultVariants: {
      variant: 'default',
      isCollapsed: false,
    },
  }
);
