import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  User,
  Settings,
  LogOut,
  Sparkles,
  Bell,
  HelpCircle,
  LayoutGrid,
  Users2,
  Inbox,
  SlidersHorizontal,
  Wrench,
  GraduationCap,
  Warehouse,
  Home,
} from 'lucide-react';
import { SidebarProvider } from './SidebarProvider';
import { SidebarFooterDropdown } from './SidebarFooterDropdown';
import type { SidebarGridAppItem } from './SidebarFooterDropdown.types';

// داده‌های نمونه اپ‌لانچر (Grid Layout)
const sampleGridApps: SidebarGridAppItem[] = [
  {
    id: 'hr',
    title: 'منابع انسانی',
    icon: <Users2 className="size-5 text-emerald-600 dark:text-emerald-400" />,
    iconClassName: 'bg-emerald-500/10 border border-emerald-500/20',
    onClick: () => alert('ورود به سامانه منابع انسانی'),
  },
  {
    id: 'cartable',
    title: 'کارتابل',
    icon: <Inbox className="size-5 text-amber-600 dark:text-amber-400" />,
    iconClassName: 'bg-amber-500/10 border border-amber-500/20',
    badge: 'true',
    onClick: () => alert('ورود به کارتابل'),
  },
  {
    id: 'management',
    title: 'مدیریت',
    icon: <SlidersHorizontal className="size-5 text-purple-600 dark:text-purple-400" />,
    iconClassName: 'bg-purple-500/10 border border-purple-500/20',
    onClick: () => alert('ورود به سامانه مدیریت'),
  },
  {
    id: 'equipment',
    title: 'تجهیزات',
    icon: <Wrench className="size-5 text-orange-600 dark:text-orange-400" />,
    iconClassName: 'bg-orange-500/10 border border-orange-500/20',
    onClick: () => alert('ورود به سامانه تجهیزات'),
  },
  {
    id: 'training',
    title: 'آموزش',
    icon: <GraduationCap className="size-5 text-cyan-600 dark:text-cyan-400" />,
    iconClassName: 'bg-cyan-500/10 border border-cyan-500/20',
    onClick: () => alert('ورود به سامانه آموزش'),
  },
  {
    id: 'warehouse',
    title: 'انبار',
    icon: <Warehouse className="size-5 text-rose-600 dark:text-rose-400" />,
    iconClassName: 'bg-rose-500/10 border border-rose-500/20',
    onClick: () => alert('ورود به سامانه انبار'),
  },
];

// داده‌های نمونه منوی لیستی پروفایل کاربر (List Layout)
const sampleMenuItems = [
  {
    label: 'تنظیمات کاربری',
    items: [
      {
        id: 'account',
        label: 'حساب کاربری من',
        icon: <User className="size-4" />,
        onSelect: () => console.log('Account'),
      },
      {
        id: 'notifications',
        label: 'اعلان‌ها و پیام‌ها',
        icon: <Bell className="size-4" />,
        shortcut: '⌘N',
        onSelect: () => console.log('Notifications'),
      },
      {
        id: 'upgrade',
        label: 'ارتقا به پلن سازمانی',
        icon: <Sparkles className="size-4 text-amber-500" />,
        onSelect: () => console.log('Upgrade'),
      },
    ],
  },
  {
    items: [
      {
        id: 'settings',
        label: 'تنظیمات سیستم',
        icon: <Settings className="size-4" />,
        shortcut: '⌘,',
        onSelect: () => console.log('Settings'),
      },
      {
        id: 'support',
        label: 'مرکز پشتیبانی',
        icon: <HelpCircle className="size-4" />,
        onSelect: () => console.log('Support'),
      },
    ],
  },
  {
    items: [
      {
        id: 'logout',
        label: 'خروج از حساب',
        icon: <LogOut className="size-4" />,
        destructive: true,
        onSelect: () => console.log('Logout'),
      },
    ],
  },
];

const meta: Meta<typeof SidebarFooterDropdown> = {
  title: 'Layout/Sidebar/SidebarFooterDropdown',
  component: SidebarFooterDropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'کامپوننت منوی فوتر سایدبار با پشتیبانی از دو چیدمان لیستی (پیش‌فرض پروفایل کاربر) و شبکه‌ای (اپ‌لانچر و انتخاب سامانه‌ها). سازگار با سایدبار در دو وضعیت گسترش‌یافته و مینی/بسته.',
      },
    },
  },
  argTypes: {
    // Layout & Sizing
    layout: {
      control: 'radio',
      options: ['list', 'grid'],
      description: 'نوع چیدمان پاپ‌آپ منو',
      table: {
        category: 'Layout & Sizing',
        defaultValue: { summary: 'list' },
      },
    },
    menuSize: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'اندازه منو',
      table: {
        category: 'Layout & Sizing',
        defaultValue: { summary: 'default' },
      },
    },

    // Sidebar State
    isCollapsed: {
      control: 'boolean',
      description: 'اورراید دستی وضعیت سایدبار به فشرده (مینی)',
      table: {
        category: 'Sidebar State',
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'غیرفعال‌سازی دکمه تریگر',
      table: {
        category: 'Sidebar State',
        defaultValue: { summary: 'false' },
      },
    },

    // Trigger Content & Variants
    variant: {
      control: 'radio',
      options: ['default', 'primary'],
      description: 'تم رنگی دکمه تریگر',
      table: {
        category: 'Trigger Styling',
        defaultValue: { summary: 'default' },
      },
    },
    label: {
      control: 'text',
      description: 'عنوان اصلی دکمه تریگر',
      table: { category: 'Trigger Content' },
    },
    sublabel: {
      control: 'text',
      description: 'توضیحات تکمیلی تریگر',
      table: { category: 'Trigger Content' },
    },
    icon: {
      control: false,
      description: 'آیکون یا آواتار تریگر',
      table: { category: 'Trigger Content' },
    },
    endIcon: {
      control: false,
      description: 'آیکون انتهای دکمه (پیش‌فرض فلش دوطرفه)',
      table: { category: 'Trigger Content' },
    },

    // Grid Specifics
    gridTitle: {
      control: 'text',
      description: 'عنوان بالای پنل گرید سامانه‌ها',
      table: { category: 'Grid Configuration' },
    },
    gridApps: {
      control: false,
      description: 'لیست اپلیکیشن‌ها و سامانه‌ها برای حالت گرید',
      table: { category: 'Grid Configuration' },
    },
    gridFooterAction: {
      control: false,
      description: 'دکمه اکشن پایین پنل شبکه (مانند بازگشت به صفحه اصلی)',
      table: { category: 'Grid Configuration' },
    },

    // Menu Positioning & Content
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'جهت باز شدن پاپ‌آپ نسبت به تریگر',
      table: { category: 'Positioning' },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'تراز باز شدن پاپ‌آپ نسبت به تریگر',
      table: { category: 'Positioning' },
    },
    sideOffset: {
      control: 'number',
      description: 'فاصله‌ی پاپ‌آپ از تریگر بر حسب پیکسل',
      table: {
        category: 'Positioning',
        defaultValue: { summary: '10' },
      },
    },
    items: {
      control: false,
      description: 'آیتم‌های منوی لیستی',
      table: { category: 'List Configuration' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarFooterDropdown>;

/**
 * ۱) حالت پیش‌فرض (Default):
 * بر پایه layout="list" با اطلاعات پروفایل کاربری در سایدبار با اندازه نرمال.
 */
export const Default: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={false} collapseMode="mini">
        <div className="flex h-80 w-64 flex-col justify-end rounded-2xl border border-sidebar-border bg-sidebar p-2.5 font-sans shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    variant: 'default',
    label: 'سارا احمدی',
    sublabel: 'مدیر محصول و عملیات',
    icon: (
      <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
        س‌ا
      </div>
    ),
    items: sampleMenuItems,
  },
};

/**
 * ۲) منوی پروفایل در حالت فشرده (Collapsed Mode):
 * تریگر تنها آیکون را نشان می‌دهد و نام کاربر در Tooltip جهت چپ باز می‌شود.
 */
export const Collapsed: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={true} collapseMode="mini">
        <div className="flex h-80 w-18 flex-col items-center justify-end rounded-2xl border border-sidebar-border bg-sidebar p-2 font-sans shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    variant: 'default',
    isCollapsed: true,
    label: 'سارا احمدی',
    icon: (
      <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
        س‌ا
      </div>
    ),
    items: sampleMenuItems,
  },
};

/**
 * ۳) چیدمان شبکه اپ‌لانچر (AppLauncherGrid):
 * برای جابجایی بین سامانه‌ها به صورت ۳ ستونه. عرض پنل پاپ‌آپ در حالت باز از تریگر تبعیت می‌کند.
 */
export const AppLauncherGrid: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={false} collapseMode="mini">
        <div className="flex h-96 w-64 flex-col justify-end rounded-2xl border border-sidebar-border bg-sidebar p-2.5 font-sans shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    layout: 'grid',
    variant: 'default',
    label: 'نمایش برنامه‌ها',
    sublabel: 'دسترسی سریع به سامانه‌ها',
    icon: <LayoutGrid className="size-4 text-primary" />,
    gridTitle: 'انتخاب سامانه',
    gridApps: sampleGridApps,
    gridFooterAction: {
      label: 'بازگشت به صفحه اصلی',
      icon: <Home className="size-4 text-primary" />,
      onClick: () => alert('بازگشت به صفحه اصلی'),
    },
  },
};

/**
 * ۴) اپ‌لانچر در سایدبار مینی (AppLauncherGridCollapsed):
 * در این حالت پنل پاپ‌آپ از پراپ `gridMenuWidth` (پیش‌فرض ۱۸ رِم) برای عرض استفاده می‌کند.
 */
export const AppLauncherGridCollapsed: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={true} collapseMode="mini">
        <div className="flex h-96 w-18 flex-col items-center justify-end rounded-2xl border border-sidebar-border bg-sidebar p-2 font-sans shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    layout: 'grid',
    variant: 'default',
    isCollapsed: true,
    label: 'نمایش برنامه‌ها',
    icon: <LayoutGrid className="size-4 text-primary" />,
    gridTitle: 'انتخاب سامانه',
    gridApps: sampleGridApps,
    gridFooterAction: {
      label: 'بازگشت به صفحه اصلی',
      icon: <Home className="size-4 text-primary" />,
      onClick: () => alert('بازگشت به صفحه اصلی'),
    },
  },
};

/**
 * ۵) تم رنگی ویژه (Primary Variant):
 * استایل مناسب زمانی که فوتر سایدبار دارای پس‌زمینه رنگ سازمانی (Primary) است.
 */
export const PrimaryVariant: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={false} collapseMode="mini">
        <div className="flex h-80 w-64 flex-col justify-end rounded-2xl border border-primary/20 bg-primary p-2.5 font-sans text-primary-foreground shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    variant: 'primary',
    label: 'سارا احمدی',
    sublabel: 'مدیر ارشد محصول',
    icon: (
      <div className="flex size-7 items-center justify-center rounded-lg bg-white/20 text-xs font-bold text-white">
        س‌ا
      </div>
    ),
    items: sampleMenuItems,
  },
};

/**
 * ۶) وضعیت غیرفعال (Disabled):
 * عدم امکان کلیک روی تریگر با کاهش شفافیت (Opacity).
 */
export const Disabled: Story = {
  decorators: [
    (Story) => (
      <SidebarProvider defaultCollapsed={false} collapseMode="mini">
        <div className="flex h-80 w-64 flex-col justify-end rounded-2xl border border-sidebar-border bg-sidebar p-2.5 font-sans shadow-sm">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
  args: {
    disabled: true,
    label: 'سارا احمدی',
    sublabel: 'حساب موقتاً مسدود',
    icon: (
      <div className="flex size-7 items-center justify-center rounded-lg bg-muted text-xs font-bold text-muted-foreground">
        س‌ا
      </div>
    ),
    items: sampleMenuItems,
  },
};
