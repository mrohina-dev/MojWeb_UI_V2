import { cva, type VariantProps } from 'class-variance-authority';

export const sidebarFooterDropdownTriggerVariants = cva(
  [
    'group/footer-btn relative flex select-none outline-none cursor-pointer',
    'rounded-xl text-start font-sans transition-all duration-200 shrink-0',
    'focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-1',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'text-sidebar-foreground',
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          'data-open:bg-sidebar-accent/80 data-open:text-sidebar-accent-foreground',
        ],
        primary: [
          'text-primary-foreground',
          'hover:bg-white/10 hover:text-white',
          'data-open:bg-white/15 data-open:text-white',
        ],
      },
      isCollapsed: {
        true: 'size-10 items-center justify-center p-0 mx-auto',
        false: 'w-full h-auto min-h-12 items-center justify-between gap-3 px-3 py-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      isCollapsed: false,
    },
  }
);

export const sidebarFooterLabelVariants = cva(
  'truncate text-xs font-bold leading-tight',
  {
    variants: {
      variant: {
        default: 'text-foreground',
        primary: 'text-primary-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export const sidebarFooterSublabelVariants = cva(
  'truncate text-[11px] leading-tight',
  {
    variants: {
      variant: {
        default: 'text-muted-foreground',
        primary: 'text-primary-foreground/75',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export const sidebarFooterEndIconVariants = cva(
  'shrink-0 transition-transform duration-200',
  {
    variants: {
      variant: {
        default:
          'text-muted-foreground/70 group-hover/footer-btn:text-foreground',
        primary:
          'text-primary-foreground/70 group-hover/footer-btn:text-primary-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type SidebarFooterDropdownVariantsProps = VariantProps<
  typeof sidebarFooterDropdownTriggerVariants
>;
