import type { Meta, StoryObj } from '@storybook/react-vite';
import { FolderSearch, PlusCircle, Search, AlertCircle, CheckCircle2 } from 'lucide-react';
import { EmptyState } from './empty-state';
import { Button } from '@/shared/components/ui/button';

const meta = {
  title: 'Components/Common/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'کامپوننت عمومی EmptyState برای نمایش وضعیت‌های خالی صفحه، خطاها یا لیست‌های بدون داده با پشتیبانی از مدل‌های ظاهری و واریانت‌های مختلف.',
      },
    },
  },
  argTypes: {
    appearance: {
      control: 'select',
      options: ['minimal', 'soft', 'outlined'],
      description: 'مدل ظاهری کادر کلی',
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'ghost', 'lightPrimary', 'destructive', 'success', 'warning', 'muted'],
      description: 'رنگ‌آمیزی پس‌زمینه و آیکون',
    },
    textVariant: {
      control: 'select',
      options: ['default', 'muted', 'primary', 'secondary', 'destructive', 'gradient'],
      description: 'رنگ متن اصلی',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'xl', 'full'],
      description: 'اندازه کامپوننت و فاصله‌ها',
    },
    message: {
      control: 'text',
      description: 'پیام اصلی',
    },
    description: {
      control: 'text',
      description: 'توضیحات تکمیلی زیر پیام',
    },
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

/** حالت پیش‌فرض کامپوننت */
export const Default: Story = {
  args: {
    message: 'در حال حاضر چیزی برای نمایش وجود ندارد',
  },
};

/** همراه با توضیحات تکمیلی و دکمه اکشن */
export const WithDescriptionAndAction: Story = {
  args: {
    message: 'هیچ سندی یافت نشد',
    description: 'می‌توانید با استفاده از دکمه زیر سند جدیدی ایجاد کنید یا فیلتر جستجو را تغییر دهید.',
    variant: 'primary',
    appearance: 'soft',
    action: (
      <Button variant="default" className="gap-2" iconStart={<PlusCircle className="size-4" />}>
        افزودن سند جدید
      </Button>
    ),
  },
};

/** مدل ظاهری Outlined با آیکون سفارشی */
export const OutlinedWithCustomIcon: Story = {
  args: {
    message: 'نتیجه‌ای برای جستجوی شما پیدا نشد',
    description: 'لطفاً املای کلمات کلیدی را بررسی کنید یا عبارت دیگری را جستجو نمایید.',
    appearance: 'outlined',
    variant: 'secondary',
    icon: <Search className="size-6" />,
  },
};

/** حالت خطای سیستم (Destructive) */
export const DestructiveState: Story = {
  args: {
    message: 'خطا در بارگذاری اطلاعات',
    description: 'برقراری ارتباط با سرور با مشکل مواجه شد. لطفاً دوباره تلاش کنید.',
    appearance: 'soft',
    variant: 'destructive',
    textVariant: 'destructive',
    icon: <AlertCircle className="size-6" />,
    action: (
      <Button variant="destructive" size="sm">
        تلاش مجدد
      </Button>
    ),
  },
};

/** حالت موفقیت‌آمیز / تایید شده */
export const SuccessState: Story = {
  args: {
    message: 'همه چیز مرتب است!',
    description: 'تمامی مراحل با موفقیت انجام شده و هیچ تسک بازی وجود ندارد.',
    appearance: 'minimal',
    variant: 'success',
    textVariant: 'primary',
    icon: <CheckCircle2 className="size-6" />,
  },
};

/** با متن گرادینت */
export const GradientText: Story = {
  args: {
    message: 'به فضای کاری خود خوش آمدید',
    description: 'برای شروع یک پروژه جدید از دکمه زیر استفاده کنید.',
    appearance: 'soft',
    variant: 'lightPrimary',
    textVariant: 'gradient',
    icon: <FolderSearch className="size-6" />,
    action: (
      <Button outline className="gap-2">
        شروع سریع
      </Button>
    ),
  },
};
