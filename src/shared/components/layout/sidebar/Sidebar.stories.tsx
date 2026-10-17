import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  LayoutDashboard,
  Wallet,
  ReceiptText,
  CreditCard,
  Package,
  Boxes,
  FileSpreadsheet,
  Settings,
  FolderLock,
  Layers,
  FileCheck2,
  Users,
  User,
  LogOut,
  Sparkles,
  HelpCircle,
  ShieldAlert,
  LayoutGrid,
  Home,
  Building2,
  Landmark,
  BadgePercent,
  FileText,
  CircleDollarSign,
  Scale,
} from 'lucide-react';
import { SidebarProvider } from './SidebarProvider';
import { Sidebar } from './Sidebar';
import { SidebarFooterDropdown } from './SidebarFooterDropdown';
import type { SidebarGridAppItem } from './SidebarFooterDropdown.types';
import Header from '../Header';
import type { SidebarNavGroup } from './Sidebar.types';
import { cn } from '@/shared/lib/utils';

// ماژول مالی و اعتبارات
const financeNavGroups: SidebarNavGroup[] = [
  {
    id: 'overview',
    title: 'داشبورد و گزارش‌ها',
    items: [
      {
        id: 'fin-dash',
        title: 'داشبورد مالی',
        icon: <LayoutDashboard className="size-4" />,
        path: '/finance/dashboard',
      },
      {
        id: 'fin-tx',
        title: 'تراکنش‌های روزانه',
        icon: <ReceiptText className="size-4" />,
        path: '/finance/transactions',
        badge: '۱۲ جدید',
        badgeVariant: 'warning',
      },
    ],
  },
  {
    id: 'management',
    title: 'مدیریت و حسابداری',
    items: [
      {
        id: 'fin-accounts',
        title: 'حساب‌ها و فاکتورها',
        icon: <Wallet className="size-4" />,
        children: [
          {
            id: 'fin-acc-in',
            title: 'اسناد دریافتنی',
            path: '/finance/accounts/inbound',
            icon: <FileCheck2 className="size-4" />,
          },
          {
            id: 'fin-acc-out',
            title: 'اسناد پرداختنی',
            path: '/finance/accounts/outbound',
            badge: '۵',
            badgeVariant: 'destructive',
          },
        ],
      },
      {
        id: 'fin-cards',
        title: 'کارت‌های متصل',
        icon: <CreditCard className="size-4" />,
        path: '/finance/cards',
      },
    ],
  },
];

// ماژول انبارداری
const inventoryNavGroups: SidebarNavGroup[] = [
  {
    id: 'inv-main',
    title: 'انبارداری و کالا',
    items: [
      {
        id: 'inv-dash',
        title: 'وضعیت موجودی',
        icon: <Boxes className="size-4" />,
        path: '/inventory/dashboard',
      },
      {
        id: 'inv-products',
        title: 'کالاها و خدمات',
        icon: <Package className="size-4" />,
        children: [
          {
            id: 'inv-prod-list',
            title: 'لیست اقلام انبار',
            path: '/inventory/products/list',
          },
          {
            id: 'inv-prod-sheets',
            title: 'حواله‌های خروج',
            icon: <FileSpreadsheet className="size-4" />,
            path: '/inventory/products/orders',
          },
        ],
      },
    ],
  },
];

// ماژول مدیریت دسترسی و امنیت
const securityNavGroups: SidebarNavGroup[] = [
  {
    id: 'sec-main',
    title: 'مرکز امنیت و دسترسی',
    items: [
      {
        id: 'sec-roles',
        title: 'نقش‌ها و دسترسی‌ها',
        icon: <FolderLock className="size-4" />,
        path: '/security/roles',
      },
      {
        id: 'sec-users',
        title: 'کاربران سامانه',
        icon: <Users className="size-4" />,
        path: '/security/users',
        badge: 'آنلاین',
        badgeVariant: 'success',
      },
    ],
  },
];

// لیست سامانه‌های پرکاربرد برای لانچر گرید فوتر
const sampleAppLauncherItems: SidebarGridAppItem[] = [
  {
    id: 'app-core',
    title: 'بانکداری جامع',
    icon: <Landmark className="size-5" />,
    iconClassName: 'bg-primary/10 text-primary',
    badge: 'فعال',
    onClick: () => alert('انتقال به سامانه بانکداری جامع'),
  },
  {
    id: 'app-loans',
    title: 'تسهیلات و اعتبارات',
    icon: <BadgePercent className="size-5" />,
    iconClassName: 'bg-emerald-500/10 text-emerald-600',
    onClick: () => alert('انتقال به سامانه تسهیلات'),
  },
  {
    id: 'app-fx',
    title: 'ارزی و صرافی',
    icon: <CircleDollarSign className="size-5" />,
    iconClassName: 'bg-amber-500/10 text-amber-600',
    onClick: () => alert('انتقال به سامانه صرافی'),
  },
  {
    id: 'app-branches',
    title: 'مدیریت شعب',
    icon: <Building2 className="size-5" />,
    iconClassName: 'bg-blue-500/10 text-blue-600',
    onClick: () => alert('انتقال به مدیریت شعب'),
  },
  {
    id: 'app-reports',
    title: 'صورت‌های مالی',
    icon: <FileText className="size-5" />,
    iconClassName: 'bg-purple-500/10 text-purple-600',
    onClick: () => alert('انتقال به صورت‌های مالی'),
  },
  {
    id: 'app-audit',
    title: 'حسابرسی و تطبیق',
    icon: <Scale className="size-5" />,
    iconClassName: 'bg-rose-500/10 text-rose-600',
    disabled: true,
    onClick: () => alert('سامانه در حال بروزرسانی'),
  },
];

const meta: Meta<typeof Sidebar> = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'سایدبار ماژولار و چندسطحی سامانه با هماهنگی کامل با توکن‌های دیزاین سیستم، پشتیبانی از چیدمان‌های خطی و کارتی زیرمنوها، و کتابخانه Base UI.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'primary'],
      description: 'تم رنگی سایدبار (هماهنگ با Header)',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    collapseMode: {
      control: 'radio',
      options: ['mini', 'hidden'],
      description: 'رفتار سایدبار در زمان بسته‌شدن (مینی‌آیکون یا محوشدن کامل)',
      table: {
        defaultValue: { summary: 'mini' },
      },
    },
    subGroupStyle: {
      control: 'radio',
      options: ['line', 'card'],
      description: 'نحوه تفکیک سطوح تودرتو (خط راهنمای عمودی یا کانتینر کارتی با سایه نرم)',
      table: {
        defaultValue: { summary: 'line' },
      },
    },
    showToggle: {
      control: 'boolean',
      description: 'نمایش یا عدم نمایش دکمه تاگل در هدر سایدبار',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    headerTitle: {
      control: 'text',
      description: 'عنوان ماژول در بالای سایدبار',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

/**
 * ۱) استوری پایه سایدبار با تم پیش‌فرض (`default`) به همراه ماژول مالی و Header
 */
export const Default: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/accounts/inbound');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی و اعتبارات"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
              footer={
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Settings className="size-4" />
                  <span>تنظیمات و پیکربندی ماژول</span>
                </div>
              }
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">صفحه جاری: {currentPath}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  برای باز/بسته کردن سایدبار می‌توانید از دکمه لبه سایدبار، آیکون هدر استفاده کنید.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۲) استوری فوتر منودار سایدبار (`SidebarFooterDropdown`) با چیدمان لیستی (حساب کاربری)
 */
export const WithFooterDropdown: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی و اعتبارات"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
              footer={
                <SidebarFooterDropdown
                  icon={
                    <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                      ع‌ح
                    </div>
                  }
                  label="علی حسینی"
                  sublabel="مدیر ارشد مالی سامانه"
                  items={[
                    {
                      label: 'حساب کاربری',
                      items: [
                        {
                          id: 'profile',
                          label: 'مشاهده حساب کاربری',
                          icon: <User className="size-4" />,
                          onSelect: () => alert('کلیک روی پروفایل'),
                        },
                        {
                          id: 'upgrade',
                          label: 'طرح ویژه اعتبارات',
                          icon: <Sparkles className="size-4 text-amber-500" />,
                          shortcut: '⌘P',
                          onSelect: () => alert('کلیک روی طرح ویژه'),
                        },
                        {
                          id: 'settings',
                          label: 'تنظیمات شخصی‌سازی',
                          icon: <Settings className="size-4" />,
                          shortcut: '⌘S',
                          onSelect: () => alert('کلیک روی تنظیمات'),
                        },
                      ],
                    },
                    {
                      label: 'پشتیبانی و امنیت',
                      items: [
                        {
                          id: 'help',
                          label: 'راهنمای کاربری سامانه',
                          icon: <HelpCircle className="size-4" />,
                          onSelect: () => alert('کلیک روی راهنما'),
                        },
                        {
                          id: 'security-log',
                          label: 'گزارش لاگ‌های امنیتی',
                          icon: <ShieldAlert className="size-4" />,
                          onSelect: () => alert('کلیک روی لاگ‌های امنیتی'),
                        },
                      ],
                    },
                    {
                      id: 'logout',
                      label: 'خروج از حساب کاربری',
                      icon: <LogOut className="size-4" />,
                      destructive: true,
                      onSelect: () => alert('درخواست خروج از حساب'),
                    },
                  ]}
                />
              }
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">سایدبار مجهز به فوتر منودار (پروفایل کاربر)</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  روی پروفایل واقع در فوتر سایدبار کلیک کنید تا منوی پاپ‌آپ رو به بالا باز شود.
                  سپس سایدبار را به حالت مینی ببرید و مجدداً روی آیکون کلیک نمایید تا پاپ‌آپ در سمت چپ تریگر نمایش داده شود.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۳) استوری فوتر با لانچر برنامه‌ها (`layout="grid"`)
 */
export const WithAppLauncherGrid: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی و اعتبارات"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
              footer={
                <SidebarFooterDropdown
                  layout="grid"
                  label="سایر سامانه‌ها"
                  sublabel="دسترسی سریع به ماژول‌ها"
                  icon={<LayoutGrid className="size-4 text-primary" />}
                  gridTitle="سامانه‌های سازمانی متصل"
                  gridApps={sampleAppLauncherItems}
                  gridFooterAction={{
                    label: 'بازگشت به پیشخوان اصلی',
                    icon: <Home className="size-4" />,
                    onClick: () => alert('هدایت به پورتال اصلی بانک'),
                  }}
                />
              }
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">فوتر مجهز به لانچر گرید ۳ ستونه (App Launcher Grid)</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  با کلیک بر روی دکمه «سایر سامانه‌ها» در فوتر، پنل کارت‌های ۳ ستونه نمایش داده می‌شود.
                  در هر دو حالت سایدبارِ گسترش‌یافته و مینی، کارت‌ها با اندازه هماهنگ و بدون هیچ‌گونه اسکرول افقی روی کل صفحه رندر می‌شوند.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۴) کنترل کامل سایدبار از داخل هدر اصلی (با فعال بودن showSidebarToggle)
 */
export const WithHeaderToggle: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی و اعتبارات"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">کنترل سایدبار از طریق دکمه موجود در Header</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  در این حالت دکمه منو در هدر فعال است و با کلیک بر روی آن وضعیت سایدبار تغییر می‌کند.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۵) سایدبار بدون دکمه تاگل داخلی (`showToggle={false}`)
 */
export const WithoutSidebarToggle: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              showToggle={false}
              headerTitle="ماژول مالی (بدون تاگل داخلی)"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">سایدبار فاقد دکمه باز/بسته در خود کامپوننت</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  در این حالت دکمه تاگل از بالای سایدبار حذف شده و کاربر تنها از طریق دکمه موجود در Header می‌تواند وضعیت سایدبار را تغییر دهد.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۶) مخفی‌شدن کامل در زمان بسته شدن (`collapseMode="hidden"`)
 */
export const FullyHiddenOnCollapse: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider collapseMode="hidden">
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              showToggle={false}
              headerTitle="حالت محوشدن کامل سایدبار"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">حالت مخفی‌سازی کامل (CollapseMode = Hidden)</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  با کلیک روی دکمه منوی Header، سایدبار به صورت کامل بسته و مخفی می‌شود (عرض صفر) و تمام پهنای صفحه به محتوای اصلی اختصاص می‌یابد.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۷) نمای ریسپانسیو موبایل
 */
export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی و اعتبارات"
              headerIcon={<Wallet className="size-4 text-primary" />}
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
              footer={
                <SidebarFooterDropdown
                  icon={
                    <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                      ع‌ح
                    </div>
                  }
                  label="علی حسینی"
                  sublabel="مدیر ارشد مالی"
                  items={[
                    {
                      id: 'profile',
                      label: 'مشاهده حساب کاربری',
                      icon: <User className="size-4" />,
                    },
                    {
                      id: 'logout',
                      label: 'خروج از حساب',
                      icon: <LogOut className="size-4" />,
                      destructive: true,
                    },
                  ]}
                />
              }
            />
            <main className="flex-1 overflow-y-auto p-4 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
                <h2 className="text-base font-bold">نمای تلفن همراه (Mobile View)</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  در حالت موبایل، سایدبار مخفی است. با کلیک بر روی آیکون منوی همبرگری در هدر، سایدبار به شکل منوی کشویی راست‌چین (Drawer / Sheet) باز خواهد شد.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۸) استوری سایدبار با تم یکپارچه سرمه‌ای (`primary`) هماهنگ با هدر رنگی
 */
export const PrimaryTheme: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/inventory/products/list');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header variant="primary" showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              variant="primary"
              headerTitle="ماژول انبارداری"
              headerIcon={<Boxes className="size-4 text-white" />}
              groups={inventoryNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
              footer={
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <Layers className="size-4" />
                  <span>نسخه انبار: ۲.۴.۰</span>
                </div>
              }
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">ماژول انبارداری با تم Primary</h2>
                <p className="mt-2 text-sm text-muted-foreground">مسیر فعال: {currentPath}</p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۹) تغییر داینامیک ماژول‌ها در سایدبار (Multi-Module Switcher)
 */
export const MultiModuleExample: Story = {
  render: () => {
    const [activeModule, setActiveModule] = useState<'finance' | 'inventory' | 'security'>('finance');
    const [currentPath, setCurrentPath] = useState('/finance/dashboard');

    const moduleConfigs = {
      finance: {
        title: 'ماژول مالی',
        icon: <Wallet className="size-4 text-primary" />,
        groups: financeNavGroups,
      },
      inventory: {
        title: 'ماژول انبار و کالا',
        icon: <Boxes className="size-4 text-primary" />,
        groups: inventoryNavGroups,
      },
      security: {
        title: 'امنیت و دسترسی',
        icon: <FolderLock className="size-4 text-primary" />,
        groups: securityNavGroups,
      },
    };

    const currentConfig = moduleConfigs[activeModule];

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle={currentConfig.title}
              headerIcon={currentConfig.icon}
              groups={currentConfig.groups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-base font-bold mb-3">انتخاب ماژول سامانه:</h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModule('finance');
                      setCurrentPath('/finance/dashboard');
                    }}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                      activeModule === 'finance'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background hover:bg-muted border-border'
                    )}
                  >
                    ماژول مالی
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModule('inventory');
                      setCurrentPath('/inventory/dashboard');
                    }}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                      activeModule === 'inventory'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background hover:bg-muted border-border'
                    )}
                  >
                    ماژول انبار
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModule('security');
                      setCurrentPath('/security/roles');
                    }}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                      activeModule === 'security'
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background hover:bg-muted border-border'
                    )}
                  >
                    ماژول امنیت
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h3 className="text-sm font-bold">مسیر فعال جاری:</h3>
                <code className="text-xs text-primary font-mono mt-1 block">{currentPath}</code>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۱۰) ساختار تودرتو و سلسله‌مراتبی منو (Nested Navigation) با استایل کارتی و سایه‌دار (`subGroupStyle="card"`)
 */
export const NestedNavigation: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/org/units/tehran/tech');

    const deeplyNestedGroups: SidebarNavGroup[] = [
      {
        id: 'org-structure',
        title: 'ساختار و سلسله‌مراتب',
        items: [
          {
            id: 'org-tree',
            title: 'مدیریت شعب و واحدها',
            icon: <Layers className="size-4" />,
            children: [
              {
                id: 'org-central',
                title: 'ستاد مرکزی',
                path: '/org/units/central',
              },
              {
                id: 'org-tehran',
                title: 'اداره امور شعب تهران',
                children: [
                  {
                    id: 'org-tehran-tech',
                    title: 'فناوری اطلاعات و تحول دیجیتال',
                    path: '/org/units/tehran/tech',
                    badge: 'اصلی',
                    badgeVariant: 'primary',
                  },
                  {
                    id: 'org-tehran-hr',
                    title: 'منابع انسانی و آموزش',
                    path: '/org/units/tehran/hr',
                  },
                ],
              },
              {
                id: 'org-provinces',
                title: 'ادارات امور شعب استان‌ها',
                path: '/org/units/provinces',
              },
            ],
          },
        ],
      },
    ];

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="تشکیلات و ساختار سازمانی"
              headerIcon={<Layers className="size-4 text-primary" />}
              subGroupStyle="card"
              groups={deeplyNestedGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">تست ساختار درختی با استایل کانتینر کارتی (`card`)</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  در این حالت خط عمودی سمت راست با یک کانتینر ملایم دارای حاشیه و سایه نرم (`subGroupStyle="card"`) جایگزین شده تا تفکیک بصری سطوح تودرتو بدون شلوغی و خستگی چشم کاربر نمایش داده شود.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">مسیر فعال انتخابی:</span>
                  <code className="text-xs text-primary font-mono">{currentPath}</code>
                </div>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};

/**
 * ۱۱) مقایسه استایل زیرمنوی کارتی در ماژول مالی (`subGroupStyle="card"`)
 */
export const CardElevatedSubmenu: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = useState('/finance/accounts/inbound');

    return (
      <SidebarProvider>
        <div className="flex h-screen w-full max-w-full flex-col overflow-x-hidden bg-background font-sans">
          <Header showSidebarToggle={true} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              headerTitle="ماژول مالی (کانتینر کارتی)"
              headerIcon={<Wallet className="size-4 text-primary" />}
              subGroupStyle="card"
              groups={financeNavGroups}
              currentPath={currentPath}
              onNavigate={(item) => item.path && setCurrentPath(item.path)}
            />
            <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <h2 className="text-lg font-bold">زیرمنوی مدرن کارتی (SubGroup Elevated Card)</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  منوی «حساب‌ها و فاکتورها» را باز و بسته کنید. مشاهده می‌کنید که آیتم‌های داخلی درون یک کانتینر مجزا با پس‌زمینه و سایه ملایم قرار گرفته‌اند که مرز بین منوی والد و فرزندان را کاملاً واضح می‌سازد.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  },
};
