import type { Meta, StoryObj } from "@storybook/react-vite";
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
    togglePosition: {
      control: "select",
      options: ["floating", "inline"],
      description: "محل نمایش دکمه فیلترهای بیشتر/کمتر",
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
      description:
        "واریانت سفارشی دکمه جستجو (در صورت خالی بودن خودکار با تم کادر ست می‌شود)",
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
    showHiddenCountBadge: {
      control: "boolean",
      description: "نمایش بج تعداد فیلدهای پنهان روی دکمه تاگل",
    },
    actionsStyle: {
      control: "select",
      options: ["whitespace", "background", "divider"],
      description: "استایل بصری بخش دکمه‌های اکشن",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterCollapseBar>;

/**
 * ۱. حالت پیش‌فرض؛ نمایش مستقل کامپوننت بدون وابستگی به فرم
 */
export const Default: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="فیلتر اول" placeholder="مقدار..." />
      <Input label="فیلتر دوم" placeholder="مقدار..." />
      <Input label="فیلتر سوم" placeholder="مقدار..." />
      <Input label="فیلتر چهارم" placeholder="مقدار..." />
      <Input label="فیلتر پنجم" placeholder="مقدار..." />
      <Input label="فیلتر ششم" placeholder="مقدار..." />
    </FilterCollapseBar>
  ),
  args: {
    title: "فیلترهای پیشرفته جستجو",
    initialVisibleCount: 3,
    columns: 3,
    variant: "default",
    showSearchButton: true,
    showResetButton: true,
    showHiddenCountBadge: false,
    isLoading: false,
  },
};

/**
 * ۲. قرارگیری دکمه فیلترهای بیشتر داخل نوار اکشن‌ها
 */
export const InlineToggle: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="نام مشتری" placeholder="نام مشتری..." />
      <Input label="کد ملی" placeholder="کد ملی..." />
      <Input label="شماره تماس" placeholder="شماره تماس..." />
      <Input label="وضعیت سفارش" placeholder="وضعیت..." />
      <Input label="تاریخ شروع" placeholder="تاریخ شروع..." />
      <Input label="تاریخ پایان" placeholder="تاریخ پایان..." />
    </FilterCollapseBar>
  ),
  args: {
    title: "فیلترها با دکمه بیشتر در نوار اکشن‌ها",
    initialVisibleCount: 3,
    columns: 3,
    variant: "primary",
    togglePosition: "inline",
    actionsStyle: "divider",
    showToggleButton: true,
    showHiddenCountBadge: true,
    showSearchButton: true,
    showResetButton: true,
  },
};

/**
 * ۳. حالت شناور همراه با بج تعداد فیلدهای پنهان
 */
export const WithHiddenCountBadge: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="فیلتر اول" placeholder="مقدار..." />
      <Input label="فیلتر دوم" placeholder="مقدار..." />
      <Input label="فیلتر سوم" placeholder="مقدار..." />
      <Input label="فیلتر چهارم (مخفی)" placeholder="مقدار..." />
      <Input label="فیلتر پنجم (مخفی)" placeholder="مقدار..." />
    </FilterCollapseBar>
  ),
  args: {
    title: "فیلتر همراه با نمایش تعداد فیلدهای پنهان",
    initialVisibleCount: 3,
    columns: 3,
    variant: "primary",
    togglePosition: "floating",
    showHiddenCountBadge: true,
    actionsStyle: "background",
  },
};

/**
 * ۴. گالری تمام واریانت‌ها (با استایل background فوتر)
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
            actionsStyle="background"
            showHiddenCountBadge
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
 * ۵. گالری تمام واریانت‌ها با خط دیوایدر (actionsStyle="divider")
 */
export const VariantsWithDivider: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-full">
      {ALL_VARIANTS.map((v) => (
        <div key={v} className="flex flex-col gap-2">
          <span className="text-xs font-bold text-muted-foreground uppercase">
            واریانت با خط تفکیک: {v}
          </span>
          <FilterCollapseBar
            variant={v}
            title={`پنل جستجو با خط جداکننده متناظر با ${v}`}
            columns={3}
            initialVisibleCount={3}
            actionsStyle="divider"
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
 * ۶. شخصی‌سازی کامل با className سفارشی
 */
export const CustomClassNameOverrides: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          کادر با پس‌زمینه تیره/گرادیان ملایم، خط تیره و سایه برجسته:
        </span>
        <FilterCollapseBar
          {...args}
          title="کادر سفارشی‌سازی شده با className"
          className="bg-linear-to-br from-card to-muted/80 border-dashed border-2 border-primary/40 shadow-md rounded-2xl"
          actionsStyle="divider"
        >
          <Input label="فیلتر اول" placeholder="مقدار..." />
          <Input label="فیلتر دوم" placeholder="مقدار..." />
          <Input label="فیلتر سوم" placeholder="مقدار..." />
          <Input label="فیلتر چهارم (مخفی)" placeholder="مقدار..." />
        </FilterCollapseBar>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          کادر شناور با پس‌زمینه رنگی خیلی ملایم و بردر ضخیم اختصاصی:
        </span>
        <FilterCollapseBar
          variant="primary"
          title="پنل فیلتر با استایل های‌لایت"
          className="bg-primary-50/15 border-2 border-primary-400 shadow-sm"
          actionsStyle="background"
          showHiddenCountBadge
        >
          <Input label="فیلتر اول" placeholder="مقدار..." />
          <Input label="فیلتر دوم" placeholder="مقدار..." />
          <Input label="فیلتر سوم" placeholder="مقدار..." />
        </FilterCollapseBar>
      </div>
    </div>
  ),
  args: {
    columns: 3,
    initialVisibleCount: 3,
  },
};

/**
 * ۷. حالت تعداد فیلد کم (دکمه تاگل خودکار حذف می‌شود)
 */
export const LessFieldsNoToggle: Story = {
  render: (args) => (
    <FilterCollapseBar {...args}>
      <Input label="فیلتر اول" placeholder="مقدار..." />
      <Input label="فیلتر دوم" placeholder="مقدار..." />
    </FilterCollapseBar>
  ),
  args: {
    initialVisibleCount: 3,
    columns: 3,
    variant: "default",
  },
};

/**
 * ۸. گرید ۴ ستونه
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
    showHiddenCountBadge: true,
  },
};

/**
 * ۹. تغییر دستی استایل دکمه‌ها مستقل از تم کادر به همراه خط تفکیک
 */
export const CustomButtonVariants: Story = {
  render: (args) => (
    <FilterCollapseBar
      {...args}
      title="کادر پیش‌فرض با دکمه‌های سفارشی و خط جداکننده"
      searchButtonVariant="destructive"
      resetButtonVariant="ghost"
      searchText="حذف گروهی"
      resetText="انصراف"
      actionsStyle="divider"
    >
      <Input label="فیلتر اول" placeholder="مقدار..." />
      <Input label="فیلتر دوم" placeholder="مقدار..." />
    </FilterCollapseBar>
  ),
  args: {
    variant: "default",
    columns: 2,
    actionsStyle: "divider",
  },
};

/**
 * ۱۰. مقایسه زنده تمام سایزها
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
            showHiddenCountBadge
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
 * ۱۱. مقایسه جهت RTL و LTR با Input واقعی
 */
export const DirectionComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          جهت RTL (پیش‌فرض فارسی):
        </span>
        <FilterCollapseBar
          dir="rtl"
          title="فیلترهای پیشرفته سیستم"
          searchText="جستجو"
          resetText="پاک‌سازی"
          expandText="فیلترهای بیشتر"
          collapseText="فیلترهای کمتر"
          initialVisibleCount={2}
          showHiddenCountBadge
        >
          <Input dir="rtl" label="نام مشتری" placeholder="وارد کنید..." />
          <Input dir="rtl" label="کد ملی" placeholder="وارد کنید..." />
          <Input dir="rtl" label="شماره تماس" placeholder="وارد کنید..." />
        </FilterCollapseBar>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          LTR Direction (English):
        </span>
        <FilterCollapseBar
          dir="ltr"
          title="Advanced Filters"
          searchText="Search"
          resetText="Reset"
          expandText="Show more"
          collapseText="Show less"
          initialVisibleCount={2}
          showHiddenCountBadge
        >
          <Input dir="ltr" label="Customer Name" placeholder="Enter name..." />
          <Input dir="ltr" label="National Code" placeholder="Enter code..." />
          <Input dir="ltr" label="Phone Number" placeholder="Enter phone..." />
        </FilterCollapseBar>
      </div>
    </div>
  ),
};

/**
 * ۱۲. مقایسه استایل‌های تفکیک دکمه‌های اکشن
 */
export const ActionsStyleComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          حالت ۱: whitespace (پیش‌فرض مدرن و سبک بدون خط)
        </span>
        <FilterCollapseBar
          actionsStyle="whitespace"
          title="فیلتر پیش‌فرض (بدون خط)"
          initialVisibleCount={3}
          showHiddenCountBadge
        >
          <Input label="فیلد اول" placeholder="فیلد اول..." />
          <Input label="فیلد دوم" placeholder="فیلد دوم..." />
          <Input label="فیلد سوم" placeholder="فیلد سوم..." />
          <Input label="فیلد چهارم (مخفی)" placeholder="فیلد چهارم..." />
        </FilterCollapseBar>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          حالت ۲: background (نوار پس‌زمینه ملایم و هماهنگ با واریانت کادر)
        </span>
        <FilterCollapseBar
          actionsStyle="background"
          title="فیلتر با نوار پس‌زمینه اکشن‌ها"
          initialVisibleCount={3}
          showHiddenCountBadge
        >
          <Input label="فیلد اول" placeholder="فیلد اول..." />
          <Input label="فیلد دوم" placeholder="فیلد دوم..." />
          <Input label="فیلد سوم" placeholder="فیلد سوم..." />
          <Input label="فیلد چهارم (مخفی)" placeholder="فیلد چهارم..." />
        </FilterCollapseBar>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-muted-foreground">
          حالت ۳: divider (خط تفکیک‌کننده کلاسیک با رنگ متناسب با واریانت)
        </span>
        <FilterCollapseBar
          actionsStyle="divider"
          title="فیلتر کلاسیک با خط تفکیک"
          initialVisibleCount={3}
          showHiddenCountBadge
        >
          <Input label="فیلد اول" placeholder="فیلد اول..." />
          <Input label="فیلد دوم" placeholder="فیلد دوم..." />
          <Input label="فیلد سوم" placeholder="فیلد سوم..." />
          <Input label="فیلد چهارم (مخفی)" placeholder="فیلد چهارم..." />
        </FilterCollapseBar>
      </div>
    </div>
  ),
};
