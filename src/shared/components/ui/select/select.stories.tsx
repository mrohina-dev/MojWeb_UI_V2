import { useId, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Building2, Shield, User } from "lucide-react";
import { Select } from "./index";
import type { SelectOptions, SelectSize, SelectVariant } from "./index";
import { Label } from "../label";

const sizes = {
  xs: "h-7", sm: "h-8", default: "h-10", lg: "h-12", xl: "h-14", full: "h-10",
} satisfies Record<SelectSize, string>;
const sizeOptions = Object.keys(sizes) as SelectSize[];
const variants = [
  "default", "primary", "secondary", "ghost", "lightPrimary",
  "destructive", "success", "warning", "muted",
] as const satisfies readonly SelectVariant[];

const statusOptions = [
  { value: "pending", label: "در انتظار بررسی" },
  { value: "in_progress", label: "در حال انجام" },
  { value: "completed", label: "تکمیل شده" },
  { value: "rejected", label: "رد شده", disabled: true },
] as const satisfies SelectOptions;

const provinceOptions = [
  { value: "tehran", label: "تهران" },
  { value: "isfahan", label: "اصفهان" },
  { value: "fars", label: "فارس (شیراز)" },
  { value: "khorasan_razavi", label: "خراسان رضوی (مشهد)" },
  { value: "east_azarbaijan", label: "آذربایجان شرقی (تبریز)" },
  { value: "west_azarbaijan", label: "آذربایجان غربی (ارومیه)" },
  { value: "khuzestan", label: "خوزستان (اهواز)" },
  { value: "mazandaran", label: "مازندران (ساری)" },
  { value: "gilan", label: "گیلان (رشت)" },
  { value: "kerman", label: "کرمان" },
  { value: "alborz", label: "البرز (کرج)" },
  { value: "qom", label: "قم" },
  { value: "yazd", label: "یزد" },
  { value: "hamedan", label: "همدان" },
  { value: "qazvin", label: "قزوین" },
  { value: "zanjan", label: "زنجان" },
] as const satisfies SelectOptions;

const organizationOptions = [
  {
    label: "کارکنان ستاد",
    options: [
      { value: "u_1", label: "علی علوی (مدیریت پروژه)" },
      { value: "u_2", label: "سارا حسینی (توسعه‌دهنده نرم‌افزار)" },
      { value: "u_3", label: "رضا محمدی (غیرفعال)", disabled: true },
    ],
  },
  {
    label: "دپارتمان‌ها و واحدها",
    options: [
      { value: "dep_it", label: "فناوری اطلاعات و زیرساخت" },
      { value: "dep_hr", label: "منابع انسانی و اداری" },
      { value: "dep_finance", label: "امور مالی و حسابداری" },
      { value: "dep_commerce", label: "بازرگانی و توسعه بازار" },
    ],
  },
] as const satisfies SelectOptions;

const englishOptions = [
  { value: "pending", label: "Pending review" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
] as const satisfies SelectOptions;

const meta = {
  title: "Components/UI/Select",
  component: Select,
  tags: ["autodocs"],
  decorators: [(Story) => (
    <div className="mx-auto min-h-72 w-full max-w-3xl p-6">
      <Story />
    </div>
  )],
  parameters: {
    docs: {
      description: {
        component: "فیلد انتخاب بر پایه Base UI، با دو API ساده و ترکیبی، راست‌به‌چپ به‌صورت پیش‌فرض و پشتیبانی از چپ‌به‌راست. ظاهر فیلد با variant و وضعیت اعتبارسنجی با error تنظیم می‌شود. جست‌وجوی اختیاری روی label و value انجام می‌شود.",
      },
    },
  },
  argTypes: {
    dir: { control: "inline-radio", options: ["rtl", "ltr"], description: "جهت فیلد و پاپ‌آپ؛ پیش‌فرض rtl." },
    size: { control: "select", options: sizeOptions, description: "full هم‌ارتفاع default است؛ عرض را fullWidth تعیین می‌کند." },
    variant: { control: "select", options: variants, description: "رنگ و ظاهر تریگر؛ مستقل از وضعیت اعتبارسنجی." },
    fullWidth: { control: "boolean", description: "اشغال عرض والد؛ پیش‌فرض true در API ساده." },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    isLoading: { control: "boolean", description: "اسپینر جایگزین فلش می‌شود و تریگر غیرفعال است." },
    loadingText: { control: "text", description: "پیام بارگذاری داخل پاپ‌آپ؛ هنگام بسته بودن منو دیده نمی‌شود." },
    searchable: { control: "boolean" },
    searchPlaceholder: { control: "text" },
    searchDebounceMs: { control: { type: "number", min: 0, step: 50 }, description: "تأخیر فیلتر برحسب میلی‌ثانیه؛ صفر یعنی فیلتر آنی." },
    maxPopupHeightClass: { control: "text", description: "کلاس Tailwind برای تغییر حداکثر ارتفاع پاپ‌آپ." },
    align: { control: "select", options: ["start", "center", "end"] },
    side: { control: "select", options: ["top", "bottom", "left", "right"] },
    sideOffset: { control: "number" },
    alignOffset: { control: "number" },
    placeholder: { control: "text" },
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text", description: "پیام خطا جایگزین متن راهنما می‌شود و رنگ کادر و ring خطا اولویت دارد." },
    emptyText: { control: "text" },
    iconStart: { control: false },
    onValueChange: { control: false },
    value: { control: false },
    defaultValue: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;
const examplesOnly = { controls: { disable: true } };

export const Default: Story = {
  args: {
    dir: "rtl",
    size: "default",
    variant: "default",
    fullWidth: true,
    label: "وضعیت پرونده",
    placeholder: "یک وضعیت انتخاب کنید…",
    helperText: "وضعیت جاری پرونده را مشخص کنید.",
    options: statusOptions,
  },
  render: (args) => <div className="mx-auto max-w-sm"><Select {...args} /></div>,
};

export const LoadingState: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="mx-auto max-w-sm space-y-5">
      <Select label="استان‌ها" placeholder="در حال دریافت اطلاعات…" isLoading />
      <Select label="وضعیت پرونده" options={statusOptions} defaultValue="in_progress" isLoading helperText="مقدار انتخاب‌شده حین دریافت مجدد داده نمایش داده می‌شود." />
    </div>
  ),
};

export const Searchable: Story = {
  args: {
    label: "استان محل سکونت",
    placeholder: "انتخاب استان…",
    options: provinceOptions,
    searchable: true,
    searchPlaceholder: "نام استان را تایپ کنید…",
    emptyText: "استانی پیدا نشد",
    searchDebounceMs: 0,
  },
  render: (args) => (
    <div className="mx-auto max-w-sm space-y-5">
      <Select {...args} />
      <Select label="واحد یا پرسنل" placeholder="انتخاب واحد یا پرسنل…" options={organizationOptions} searchable searchDebounceMs={300} helperText="جست‌وجو در گروه‌ها با تأخیر ۳۰۰ میلی‌ثانیه؛ مثلاً «مالی» یا dep_it را وارد کنید." />
    </div>
  ),
};

export const LongListWithScroll: Story = {
  ...Default,
  args: {
    label: "فهرست استان‌ها",
    placeholder: "انتخاب استان…",
    options: provinceOptions,
    searchable: true,
    maxPopupHeightClass: "max-h-[min(var(--available-height),12rem)]",
    helperText: "ارتفاع پاپ‌آپ محدود است؛ گزینه‌ها در بخش جداگانه اسکرول می‌شوند.",
  },
};

export const Controlled: Story = {
  parameters: examplesOnly,
  render: function ControlledExample() {
    const [value, setValue] = useState<string>("in_progress");
    return (
      <div dir="rtl" className="mx-auto max-w-sm space-y-3">
        <Select label="وضعیت سفارش" options={statusOptions} value={value} onValueChange={setValue} />
        <p className="flex justify-between rounded-md border bg-muted/30 p-2.5 text-xs">
          <span>مقدار در State:</span><code dir="ltr">{value}</code>
        </p>
      </div>
    );
  },
};

export const WithGroups: Story = {
  ...Default,
  args: { label: "انتخاب واحد یا مسئول", placeholder: "انتخاب…", options: organizationOptions },
};

export const WithLeadingIcon: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="mx-auto max-w-sm space-y-4">
      <Select label="وضعیت کارشناس ارجاع" placeholder="انتخاب وضعیت…" options={statusOptions} iconStart={<User aria-hidden="true" className="size-4" />} />
      <Select label="استان محل شعبه" placeholder="انتخاب استان…" options={provinceOptions} iconStart={<Building2 aria-hidden="true" className="size-4" />} />
    </div>
  ),
};

export const Sizes: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="grid gap-5 sm:grid-cols-2">
      {sizeOptions.map((size) => (
        <Select key={size} label={`${size} (${sizes[size]})`} size={size} options={statusOptions} placeholder="انتخاب وضعیت…" searchable />
      ))}
    </div>
  ),
};

export const Variants: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {variants.map((variant) => (
        <Select key={variant} label={variant} variant={variant} options={statusOptions} defaultValue="in_progress" />
      ))}
    </div>
  ),
};

export const Directions: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="grid gap-5 sm:grid-cols-2">
      <Select dir="rtl" label="وضعیت پرونده (RTL)" placeholder="انتخاب وضعیت…" options={statusOptions} iconStart={<User aria-hidden="true" className="size-4" />} searchable />
      <Select dir="ltr" label="Case status (LTR)" placeholder="Select a status…" options={englishOptions} iconStart={<User aria-hidden="true" className="size-4" />} searchable searchPlaceholder="Search statuses…" emptyText="No results found" />
    </div>
  ),
};

export const States: Story = {
  parameters: examplesOnly,
  render: () => (
    <div className="grid gap-5 sm:grid-cols-2">
      <Select label="در حال بارگذاری" placeholder="در حال دریافت داده…" isLoading />
      <Select label="خطا روی variant موفقیت" variant="success" placeholder="انتخاب وضعیت…" options={statusOptions} error="انتخاب وضعیت الزامی است." />
      <Select label="فیلد الزامی" placeholder="انتخاب وضعیت…" options={statusOptions} required />
      <Select label="فیلد غیرفعال" options={statusOptions} defaultValue="pending" disabled />
    </div>
  ),
};

export const CompoundUsage: Story = {
  parameters: examplesOnly,
  render: function CompoundExample() {
    const id = useId();
    return (
      <div dir="rtl" className="mx-auto flex max-w-sm flex-col gap-1.5 text-start">
        <Label htmlFor={id}>سطح دسترسی</Label>
        <Select.Root dir="rtl" variant="lightPrimary" size="lg" defaultValue="admin">
          <Select.Trigger id={id} fullWidth>
            <div className="flex min-w-0 items-center gap-2">
              <Shield aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <Select.Value placeholder="انتخاب سطح دسترسی…" />
            </div>
          </Select.Trigger>
          <Select.Content side="bottom" align="start">
            <Select.Group>
              <Select.GroupLabel>مدیریتی</Select.GroupLabel>
              <Select.Item value="superadmin">مدیر ارشد سامانه</Select.Item>
              <Select.Item value="admin">مدیر فنی</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.GroupLabel>عملیاتی</Select.GroupLabel>
              <Select.Item value="operator">اپراتور داده</Select.Item>
              <Select.Item value="viewer" disabled>مشاهده‌گر (غیرفعال)</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </div>
    );
  },
};
