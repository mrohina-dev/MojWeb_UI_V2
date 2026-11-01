import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CardIconVariantProps, CardProps } from "./card.types";
import Button from "@/shared/components/ui/button";
import {
  Card,
  BaseCard,
  BaseCardHeader,
  BaseCardTitle,
  BaseCardDescription,
  BaseCardContent,
  BaseCardFooter,
  CardIconContainer,
} from "./";

const variantOptions = [
  "default",
  "primary",
  "lightPrimary",
  "secondary",
  "muted",
  "ghost",
  "success",
  "warning",
  "destructive",
] as const satisfies readonly NonNullable<CardProps["variant"]>[];

const iconVariantOptions = [
  "default",
  "primary",
  "lightPrimary",
  "secondary",
  "muted",
  "ghost",
  "success",
  "warning",
  "destructive",
] as const satisfies readonly NonNullable<CardIconVariantProps>[];

const sizeOptions = [
  "xs",
  "sm",
  "default",
  "lg",
  "xl",
  "full",
] as const satisfies readonly NonNullable<CardProps["size"]>[];

const meta: Meta<typeof Card> = {
  title: "Components/UI/Card",
  component: Card,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    dir: "rtl",
    variant: "default",
    size: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: variantOptions,
      description: "واریانت ظاهری کارت",
    },
    size: {
      control: "select",
      options: sizeOptions,
      description: "اندازه و فاصله‌گذاری داخلی کارت",
    },
    dir: {
      control: "inline-radio",
      options: ["rtl", "ltr"],
      description: "جهت نمایش محتوا",
    },
    title: {
      control: "text",
      description: "عنوان کارت در API سطح بالا",
    },
    description: {
      control: "text",
      description: "توضیح کارت در API سطح بالا",
    },
    icon: {
      control: false,
      description: "آیکون هدر کارت",
    },
    iconVariant: {
      control: "select",
      options: iconVariantOptions,
      description:
        "واریانت رنگی کانتینر آیکون (در صورت تعیین نشدن، از واریانت خود کارت تبعیت می‌کند)",
    },
    iconClassName: {
      control: "text",
      description: "کلاس‌های سفارشی ظرف آیکون",
    },
    extra: {
      control: false,
      description: "محتوای اضافه در هدر، مقابل عنوان و توضیحات",
    },
    headerBorder: {
      control: "boolean",
      description:
        "نمایش یا عدم نمایش خط زیر هدر (به صورت پیش‌فرض اگر محتوا یا فوتری نباشد false می‌شود)",
    },
    headerClassName: {
      control: "text",
      description: "کلاس‌های سفارشی بخش هدر",
    },
    children: {
      control: false,
      description: "محتوای اصلی کارت",
    },
    footer: {
      control: false,
      description: "محتوای فوتر کارت",
    },
    footerClassName: {
      control: "text",
      description: "کلاس‌های سفارشی فوتر",
    },
    contentClassName: {
      control: "text",
      description: "کلاس‌های سفارشی بخش محتوا",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

/**
 * ۱. استفاده‌ی معمول از API سطح بالای Card
 */
export const Default: Story = {
  args: {
    title: "عنوان کارت",
    description: "توضیح کوتاهی درباره‌ی محتوای کارت",
    icon: <span aria-hidden="true">🚀</span>,
    extra: (
      <Button variant="link" size="xs">
        ویرایش
      </Button>
    ),
    children: (
      <p>
        برای استفاده‌ی معمول، اجزای موردنیاز را از طریق پراپ‌ها به کامپوننت Card
        بدهید.
      </p>
    ),
    footer: (
      <span className="text-xs text-muted-foreground">
        آخرین به‌روزرسانی: امروز
      </span>
    ),
  },
};

/**
 * ۲. فقط هدر بدون خط جداکننده (حالت بدون محتوا و فوتر یا کنترل دستی headerBorder)
 */
export const HeaderOnly: Story = {
  render: () => (
    <div
      className="grid w-full max-w-2xl grid-cols-1 gap-4 md:grid-cols-2"
    >
      <Card
        title="کارت اطلاع‌رسانی"
        description="بدون خط زیر هدر چون فاقد محتوا و فوتر است"
        icon={<span aria-hidden="true">🔔</span>}
        extra={
          <Button variant="ghost" size="xs">
            مشاهده
          </Button>
        }
      />
      <Card
        variant="primary"
        title="کارت وضعیت"
        description="کنترل دستی با headerBorder={false}"
        headerBorder={false}
        icon={<span aria-hidden="true">⚡</span>}
        extra={
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            فعال
          </span>
        }
      />
    </div>
  ),
};

/**
 * ۳. تفکیک رنگ آیکون با استفاده از پراپ iconVariant (مینی‌استات کارت‌ها)
 */
export const CustomIconVariants: Story = {
  render: () => (
    <div
      className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {variantOptions.map((variant) => (
        <Card
          key={variant}
          variant="muted"
          iconVariant={variant}
          size="xs"
          title={variant}
          description="نمونه‌ی نمایش واریانت کارت"
          icon={<span aria-hidden="true">🎨</span>}
        >
        </Card>
      ))}
    </div>
  ),
};

/**
 * ۴. بررسی تمام سایزهای کارت
 */
export const Sizes: Story = {
  render: () => (
    <div
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
    >
      {sizeOptions.map((size) => (
        <Card
          key={size}
          variant="default"
          size={size}
          title={`اندازه: ${size}`}
          description="مقایسه‌ی اندازه و فاصله‌گذاری داخلی"
          icon={<span aria-hidden="true">📐</span>}
        >
          <p>محتوای نمونه برای نمایش اندازه‌ی {size}.</p>
        </Card>
      ))}
    </div>
  ),
};

/**
 * ۵. بررسی تمام واریانت‌ها
 */
export const Variants: Story = {
  render: () => (
    <div
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      {variantOptions.map((variant) => (
        <Card
          key={variant}
          variant={variant}
          size="default"
          title={variant}
          description="نمونه‌ی نمایش واریانت کارت"
          icon={<span aria-hidden="true">🎨</span>}
          extra={
            <span className="text-xs text-muted-foreground">نمونه</span>
          }
          footer={
            <span className="text-xs text-muted-foreground">فوتر کارت</span>
          }
        >
          <p>این کارت با واریانت {variant} نمایش داده شده است.</p>
        </Card>
      ))}
    </div>
  ),
};

/**
 * ۶. جهت راست‌چین (RTL)
 */
export const RTL: Story = {
  args: {
    variant: "primary",
    size: "default",
    title: "نمای راست‌چین",
    description: "نمونه‌ی کارت فارسی با جهت RTL",
    icon: <span aria-hidden="true">🇮🇷</span>,
    extra: (
      <span className="text-xs text-muted-foreground">RTL</span>
    ),
    children: <p>محتوای اصلی کارت در حالت راست‌چین.</p>,
    footer: (
      <span className="text-xs text-muted-foreground">فوتر کارت</span>
    ),
  },
};

/**
 * ۷. جهت چپ‌چین (LTR)
 */
export const LTR: Story = {
  args: {
    dir: "ltr",
    variant: "primary",
    size: "default",
    title: "Left-to-right card",
    description: "Example card rendered with LTR direction",
    icon: <span aria-hidden="true">🌐</span>,
    extra: (
      <span className="text-xs text-muted-foreground">LTR</span>
    ),
    children: <p>Main card content rendered from left to right.</p>,
    footer: (
      <span className="text-xs text-muted-foreground">Card footer</span>
    ),
  },
};

/**
 * ۸. استفاده‌ی پیشرفته از اجزای پایه (Primitive Composition)
 */
export const Composition: Story = {
  render: () => (
    <BaseCard
      dir="rtl"
      variant="primary"
      size="lg"
      className="w-full max-w-lg"
    >
      <BaseCardHeader dir="rtl" variant="primary" size="lg">
        <div className="flex min-w-0 items-center gap-3">
          <CardIconContainer variant="primary">
            <span aria-hidden="true">🧩</span>
          </CardIconContainer>

          <div className="min-w-0 space-y-0.5">
            <BaseCardTitle dir="rtl">
              استفاده از اجزای پایه
            </BaseCardTitle>

            <BaseCardDescription dir="rtl">
              کنترل بیشتر روی ساختار و ترتیب اجزا
            </BaseCardDescription>
          </div>
        </div>

        <Button variant="link" size="xs" className="shrink-0">
          عملیات
        </Button>
      </BaseCardHeader>

      <BaseCardContent dir="rtl">
        <p>
          در این نمونه، کارت با اجزای پایه ساخته شده است. می‌توانید ترتیب بخش‌ها
          را تغییر دهید یا اجزای سفارشی خودتان را در ساختار قرار دهید.
        </p>
      </BaseCardContent>

      <BaseCardFooter dir="rtl">
        <span className="text-xs text-muted-foreground">
          فوتر سفارشی
        </span>

        <Button variant="primary" size="sm">
          تأیید
        </Button>
      </BaseCardFooter>
    </BaseCard>
  ),
};
