import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Checkbox from "./checkbox";
import type { CheckboxSize, CheckboxVariant } from "./checkbox.types";

const ALL_SIZES: CheckboxSize[] = ["xs", "sm", "default", "lg", "xl"];

const ALL_VARIANTS: CheckboxVariant[] = [
  "default",
  "primary",
  "secondary",
  "ghost",
  "lightPrimary",
  "destructive",
  "success",
  "warning",
  "muted",
];

const meta: Meta<typeof Checkbox> = {
  title: "Components/UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ALL_VARIANTS,
      description: "تم رنگی کامپوننت هماهنگ با توکن‌های سیستم دیزاین",
    },
    size: {
      control: "select",
      options: ALL_SIZES,
      description: "اندازه جعبه چک‌باکس، آیکون و متون متناظر",
    },
    hasError: {
      control: "boolean",
      description: "وضعیت خطا (اعمال خودکار استایل خطای اعتبارسنجی)",
    },
    isTableInline: {
      control: "boolean",
      description: "بهینه‌سازی نمایش ظریف برای سطرها و سلول‌های جداول داده",
    },
    disabled: {
      control: "boolean",
      description: "غیرفعال‌سازی المان و جلوگیری از تعامل کاربر",
    },
    indeterminate: {
      control: "boolean",
      description: "حالت انتخاب نیمه‌کامل (علامت خط تیره)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// 1. حالت پیش‌فرض
export const Default: Story = {
  args: {
    label: "گزینه انتخابی",
    variant: "default",
    size: "default",
  },
};

// 2. نمایش تمامی سایزها (XS تا XL)
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 font-sans" dir="rtl">
      <Checkbox size="xs" label="سایز فوق‌کوچک (XS)" defaultChecked />
      <Checkbox size="sm" label="سایز کوچک (SM)" defaultChecked />
      <Checkbox size="default" label="سایز پیش‌فرض (Default)" defaultChecked />
      <Checkbox size="lg" label="سایز بزرگ (LG)" defaultChecked />
      <Checkbox size="xl" label="سایز فوق‌بزرگ (XL)" defaultChecked />
    </div>
  ),
};

// 3. نمایش جامع تمام ورینت‌های رنگی (Variants)
export const Variants: Story = {
  render: () => {
    const variantLabels: Record<CheckboxVariant, string> = {
      default: "پیش‌فرض (Default)",
      primary: "اصلی (Primary)",
      secondary: "ثانویه (Secondary)",
      ghost: "شیشه‌ای (Ghost)",
      lightPrimary: "روشن (Light Primary)",
      destructive: "مخرب / خطر (Destructive)",
      success: "موفقیت (Success)",
      warning: "هشدار (Warning)",
      muted: "خنثی / ملایم (Muted)",
    };

    return (
      <div className="flex flex-col gap-3.5 min-w-72 font-sans" dir="rtl">
        {ALL_VARIANTS.map((variant) => (
          <div
            key={variant}
            className="flex items-center justify-between gap-4 p-2 rounded-lg border border-border/40 bg-card/40"
          >
            <span className="text-xs text-muted-foreground font-mono">
              {variant}
            </span>
            <Checkbox
              variant={variant}
              label={variantLabels[variant]}
              defaultChecked
            />
          </div>
        ))}
      </div>
    );
  },
};

// 4. نمایش وضعیت‌های مختلف (States)
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 font-sans" dir="rtl">
      <Checkbox label="حالت فعال (Checked)" checked={true} readOnly />
      <Checkbox label="حالت نامشخص (Indeterminate)" indeterminate={true} />
      <Checkbox label="حالت خطا (Error)" hasError={true} />
      <Checkbox label="حالت غیرفعال تیک‌خورده (Disabled Checked)" disabled checked readOnly />
      <Checkbox label="حالت غیرفعال خالی (Disabled Unchecked)" disabled />
    </div>
  ),
};

// 5. دمو در محیط جدول (Inline)
export const TableInline: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="w-full max-w-md border border-border rounded-lg overflow-hidden bg-card font-sans" dir="rtl">
      <div className="bg-muted/40 px-4 py-2.5 text-xs font-semibold text-muted-foreground border-b border-border">
        جدول کاربران
      </div>
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-border hover:bg-muted/20 transition-colors">
        <span className="text-sm">کاربر شماره ۱</span>
        <Checkbox size="xs" isTableInline aria-label="select user 1" />
      </div>
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-border hover:bg-muted/20 transition-colors">
        <span className="text-sm">کاربر شماره ۲</span>
        <Checkbox size="xs" isTableInline checked={true} readOnly aria-label="select user 2" />
      </div>
      <div className="px-4 py-2.5 flex items-center justify-between hover:bg-muted/20 transition-colors">
        <span className="text-sm">کاربر شماره ۳ (Indeterminate)</span>
        <Checkbox size="xs" isTableInline indeterminate aria-label="select user 3" />
      </div>
    </div>
  ),
};

// 6. دمو جلوگیری از نشت رویداد کلیک (StopPropagation)
export const EventHandling: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const [log, setLog] = React.useState<string>("روی یکی از بخش‌ها کلیک کنید...");

    return (
      <div className="space-y-4 w-96 font-sans" dir="rtl">
        <div className="p-3 bg-muted/40 border border-border rounded-lg text-xs text-center font-mono">
          رویداد ثبت‌شده: {log}
        </div>

        {/* سطر جدول دارای رویداد کلیک مجزا */}
        <div
          onClick={() => setLog("🔴 کلیک روی بدنه سطر جدول")}
          className="border border-border p-4 rounded-lg cursor-pointer hover:bg-muted/20 transition-colors flex items-center justify-between"
        >
          <span className="text-sm font-medium">کلیک روی سطر</span>

          <Checkbox
            label="کلیک روی چک‌باکس"
            stopPropagation
            onCheckedChange={(checked) =>
              setLog(
                checked === true
                  ? "🟢 تیک زده شد (Propagation با موفقیت مسدود شد)"
                  : "⚪ تیک برداشته شد"
              )
            }
          />
        </div>
      </div>
    );
  },
};

// 7. با متن توضیحات (Form Context) در سایزهای مختلف
export const WithDescription: Story = {
  render: () => (
    <div className="flex flex-col gap-6 max-w-sm font-sans" dir="rtl">
      <Checkbox
        size="sm"
        label="دریافت اعلانات پیامکی"
        description="ارسال پیامک تنها در صورت تراکنش‌های مالی صورت می‌گیرد."
      />
      <Checkbox
        size="default"
        label="پذیرش شرایط و قوانین"
        description="استفاده از خدمات به منزله پذیرش تمامی مفاد توافق‌نامه است."
        defaultChecked
      />
      <Checkbox
        size="lg"
        variant="warning"
        label="ورود دو مرحله‌ای الزامی"
        description="جهت افزایش امنیت حساب، این گزینه توصیه می‌شود."
        defaultChecked
      />
    </div>
  ),
};
