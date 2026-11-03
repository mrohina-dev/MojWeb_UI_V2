import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { FilterCollapseBar } from "./FilterCollapseBar";
import Input from "@/shared/components/ui/input";
import type { FilterCollapseBarProps } from "./filter-collapse-bar.types";

const ALL_VARIANTS: NonNullable<FilterCollapseBarProps["variant"]>[] = [
  "default",
  "primary",
  "lightPrimary",
  "secondary",
  "muted",
  "ghost",
  "destructive",
  "success",
  "warning",
];

const meta: Meta<typeof FilterCollapseBar> = {
  title: "Components/Common/FilterCollapseBar",
  component: FilterCollapseBar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    columns: {
      control: "select",
      options: [1, 2, 3, 4],
      description: "تعداد ستون‌های گرید در دسکتاپ",
    },
    variant: {
      control: "select",
      options: ALL_VARIANTS,
      description: "استایل بصری کادر فیلتر",
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
      description: "فاصله و اندازه کلی المان‌ها",
    },
    dir: {
      control: "select",
      options: ["rtl", "ltr"],
      description: "جهت چیدمان کامپوننت",
    },
    searchButtonVariant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "destructive",
        "success",
        "warning",
        "lightPrimary",
        "muted",
        "ghost",
      ],
      description: "واریانت سفارشی دکمه جستجو (در صورت خالی بودن خودکار با تم کادر ست می‌شود)",
    },
    resetButtonVariant: {
      control: "select",
      options: ["secondary", "ghost", "muted", "primary", "destructive"],
      description: "واریانت دکمه پاک‌سازی",
    },
    initialVisibleCount: {
      control: "number",
      description: "تعداد فیلدهای قابل مشاهده در حالت بسته",
    },
    isLoading: {
      control: "boolean",
      description: "لودینگ دکمه جستجو",
    },
    showSearchButton: {
      control: "boolean",
      description: "نمایش دکمه جستجو",
    },
    showResetButton: {
      control: "boolean",
      description: "نمایش دکمه پاک‌سازی",
    },
    showToggleButton: {
      control: "boolean",
      description: "نمایش دکمه تاگل فیلترهای بیشتر/کمتر",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterCollapseBar>;

// کامپوننت دمو متصل به React Hook Form با Input واقعی
function FormIntegrationDemo(args: React.ComponentProps<typeof FilterCollapseBar>) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      account: "",
      nationalId: "",
      serial: "",
      startDate: "",
      endDate: "",
      status: "",
    },
  });

  const onSubmit = (data: unknown) => {
    alert(`داده‌های جستجو ارسال شد:\n${JSON.stringify(data, null, 2)}`);
  };

  const handleReset = () => {
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <FilterCollapseBar
        {...args}
        onReset={handleReset}
        title="فیلترهای پیشرفته جستجو"
      >
        <Input label="شماره حساب" placeholder="مثال: 12345678" {...register("account")} />
        <Input label="کد ملی" placeholder="مثال: 0012345678" {...register("nationalId")} />
        <Input label="شماره سریال" placeholder="مثال: 998877" {...register("serial")} />
        <Input label="از تاریخ" placeholder="1403/01/01" {...register("startDate")} />
        <Input label="تا تاریخ" placeholder="1403/12/29" {...register("endDate")} />
        <Input label="وضعیت تراکنش" placeholder="انتخاب وضعیت" {...register("status")} />
      </FilterCollapseBar>
    </form>
  );
}

/**
 * ۱. حالت پیش‌فرض با اتصال به React Hook Form و ۶ فیلد
 */
export const DefaultWithHookForm: Story = {
  render: (args) => <FormIntegrationDemo {...args} />,
  args: {
    initialVisibleCount: 3,
    columns: 3,
    variant: "default",
    showSearchButton: true,
    showResetButton: true,
    isLoading: false,
  },
};

/**
 * ۲. گالری تمام واریانت‌ها
 */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-full">
      {ALL_VARIANTS.map((v) => (
        <div key={v} className="flex flex-col gap-2">
          <span className="text-xs font-bold text-muted-foreground uppercase">
            واریانت: {v}
          </span>
          <FilterCollapseBar
            variant={v}
            title={`پنل جستجو با تم ${v}`}
            columns={3}
            initialVisibleCount={3}
          >
            <Input label="فیلتر اول" placeholder="مقدار..." />
            <Input label="فیلتر دوم" placeholder="مقدار..." />
            <Input label="فیلتر سوم" placeholder="مقدار..." />
            <Input label="فیلتر چهارم (مخفی)" placeholder="مقدار..." />
            <Input label="فیلتر پنجم (مخفی)" placeholder="مقدار..." />
          </FilterCollapseBar>
        </div>
      ))}
    </div>
  ),
};

/**
 * ۳. حالت تعداد فیلد کم (دکمه تاگل خودکار حذف می‌شود)
 */
export const LessFieldsNoToggle: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="نام متقاضی" placeholder="نام را وارد کنید" />
      <Input label="شماره موبایل" placeholder="0912..." />
    </FilterCollapseBar>
  ),
  args: {
    initialVisibleCount: 3,
    columns: 3,
    variant: "default",
  },
};

/**
 * ۴. گرید ۴ ستونه
 */
export const FourColumnsLayout: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="فیلد ۱" />
      <Input label="فیلد ۲" />
      <Input label="فیلد ۳" />
      <Input label="فیلد ۴" />
      <Input label="فیلد ۵ (مخفی اولیه)" />
      <Input label="فیلد ۶ (مخفی اولیه)" />
      <Input label="فیلد ۷ (مخفی اولیه)" />
      <Input label="فیلد ۸ (مخفی اولیه)" />
    </FilterCollapseBar>
  ),
  args: {
    initialVisibleCount: 4,
    columns: 4,
    variant: "secondary",
    title: "گرید چهار ستونه",
  },
};

/**
 * ۵. تغییر دستی استایل دکمه‌ها مستقل از تم کادر
 */
export const CustomButtonVariants: Story = {
  render: (args) => (
    <FilterCollapseBar
      {...args}
      title="کادر پیش‌فرض با دکمه‌های سفارشی"
      searchButtonVariant="destructive"
      resetButtonVariant="ghost"
      searchText="حذف گروهی"
      resetText="انصراف"
    >
      <Input label="کد رهگیری" placeholder="12345" />
      <Input label="علت عملیات" placeholder="توضیحات..." />
    </FilterCollapseBar>
  ),
  args: {
    variant: "default",
    columns: 2,
  },
};

/**
 * ۶. مقایسه زنده تمام سایزها
 */
export const SizesComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full">
      {(["sm", "default", "lg"] as const).map((s) => (
        <div key={s} className="flex flex-col gap-2">
          <span className="text-xs font-bold text-muted-foreground uppercase">
            سایز: {s}
          </span>
          <FilterCollapseBar
            size={s}
            title={`پنل جستجو با سایز ${s}`}
            columns={3}
            initialVisibleCount={3}
          >
            <Input label="فیلتر اول" placeholder="مقدار..." />
            <Input label="فیلتر دوم" placeholder="مقدار..." />
            <Input label="فیلتر سوم" placeholder="مقدار..." />
            <Input label="فیلتر چهارم (مخفی)" placeholder="مقدار..." />
          </FilterCollapseBar>
        </div>
      ))}
    </div>
  ),
};

/**
 * ۷. مقایسه جهت RTL و LTR با Input واقعی
 */
export const DirectionComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">جهت RTL (پیش‌فرض فارسی):</span>
        <FilterCollapseBar
          dir="rtl"
          title="فیلترهای پیشرفته سیستم"
          searchText="جستجو"
          resetText="پاک‌سازی"
          expandText="فیلترهای بیشتر"
          collapseText="فیلترهای کمتر"
          initialVisibleCount={2}
        >
          <Input dir="rtl" label="نام مشتری" placeholder="وارد کنید..." />
          <Input dir="rtl" label="کد ملی" placeholder="وارد کنید..." />
          <Input dir="rtl" label="شماره تماس" placeholder="وارد کنید..." />
        </FilterCollapseBar>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">LTR Direction (English):</span>
        <FilterCollapseBar
          dir="ltr"
          title="Advanced Filters"
          searchText="Search"
          resetText="Reset"
          expandText="Show more"
          collapseText="Show less"
          initialVisibleCount={2}
        >
          <Input dir="ltr" label="Customer Name" placeholder="Enter name..." />
          <Input dir="ltr" label="National Code" placeholder="Enter code..." />
          <Input dir="ltr" label="Phone Number" placeholder="Enter phone..." />
        </FilterCollapseBar>
      </div>
    </div>
  ),
};
