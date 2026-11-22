import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, Info, Mail, Search, User, X } from "lucide-react";
import Input from "./input";
import type { InputProps } from "./input.type";

const sizes = ["xs", "sm", "default", "lg", "xl", "full"] as const satisfies readonly NonNullable<InputProps["size"]>[];
const variants = ["default", "primary", "secondary", "ghost", "lightPrimary", "destructive", "success", "warning", "muted"] as const satisfies readonly NonNullable<InputProps["variant"]>[];

const meta = {
  title: "Components/UI/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [(Story) => <div className="w-[min(28rem,85vw)]"><Story /></div>],
  args: { dir: "rtl", size: "default", variant: "default" },
  argTypes: {
    dir: { control: "select", options: ["rtl", "ltr"], description: "جهت فیلد و جای‌گیری آیکون‌ها." },
    type: { control: "select", options: ["text", "email", "password", "number", "tel", "url", "search"], description: "نوع ورودی HTML." },
    size: { control: "select", options: sizes, description: "ارتفاع و اندازهٔ فیلد؛ full هم‌ارتفاع default است." },
    variant: { control: "select", options: variants, description: "رنگ ظاهری فیلد؛ destructive به‌تنهایی خطای اعتبارسنجی نیست." },
    plain: { control: "boolean", description: "حذف برچسب و پیام‌های داخلی؛ نام دسترس‌پذیر را با aria-label یا aria-labelledby بدهید." },
    isTableInline: { control: "boolean", description: "ظاهر بدون کادر اولیه و سایه برای ویرایش سلول." },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text", description: "پیام اعتبارسنجی؛ رنگ کادر و فوکوس بر variant اولویت دارد." },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    iconStart: { control: false, description: "آیکون تزئینی سمت شروع." },
    iconEnd: { control: false, description: "آیکون تزئینی سمت پایان." },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { "aria-label": "متن", placeholder: "متن خود را وارد کنید…" },
};

export const WithLabelAndHelper: Story = {
  args: {
    label: "نام و نام خانوادگی",
    placeholder: "مثلاً: علی رضایی",
    helperText: "نام خود را مطابق کارت ملی وارد کنید.",
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: "ایمیل سازمانی",
    type: "email",
    variant: "warning",
    defaultValue: "invalid-email@",
    error: "فرمت ایمیل واردشده صحیح نیست.",
  },
};

export const Disabled: Story = {
  args: {
    label: "کد ملی",
    defaultValue: "0012345678",
    disabled: true,
    helperText: "این فیلد پس از ثبت نهایی قابل تغییر نیست.",
  },
};

export const WithIconStart: Story = {
  args: { label: "آدرس ایمیل", type: "email", placeholder: "you@example.com", iconStart: <Mail /> },
};

export const WithIconEnd: Story = {
  args: { label: "نام کاربری", placeholder: "username", iconEnd: <User />, helperText: "از حروف لاتین و اعداد استفاده کنید." },
};

export const WithBothIcons: Story = {
  args: {
    label: "کد رهگیری",
    variant: "success",
    defaultValue: "TRK-984210",
    iconStart: <Info />,
    iconEnd: <Check className="text-success-700" />,
    helperText: "کد رهگیری تأیید شد.",
  },
};

export const Sizes: Story = {
  args: { placeholder: "متن نمونه", iconStart: <Search />, iconEnd: <Info /> },
  parameters: { controls: { exclude: ["size", "label", "plain"] } },
  render: (args) => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Input {...args} key={size} size={size} label={size === "full" ? "full — هم‌ارتفاع default" : size} plain={false} />
      ))}
    </div>
  ),
};

export const Variants: Story = {
  args: { placeholder: "برای دیدن حالت فوکوس کلیک کنید" },
  parameters: { controls: { exclude: ["variant", "label", "plain"] } },
  render: (args) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <Input {...args} key={variant} variant={variant} label={variant} plain={false} />
      ))}
    </div>
  ),
};

export const TableColumnFilter: Story = {
  args: { plain: true, size: "xs", variant: "muted", placeholder: "جست‌وجوی نام خانوادگی…", iconStart: <Search /> },
  parameters: { controls: { exclude: ["value", "defaultValue"] } },
  render: function TableColumnFilterStory(args) {
    const [query, setQuery] = useState("");

    return (
      <div dir={args.dir} className="rounded-lg border bg-card p-4 text-start">
        <p className="mb-2 text-xs font-medium text-muted-foreground">فیلتر ستون نام خانوادگی</p>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <Input
              {...args}
              aria-label={args["aria-label"] ?? "جست‌وجوی نام خانوادگی"}
              value={query}
              onChange={(event) => {
                setQuery(event.currentTarget.value);
                args.onChange?.(event);
              }}
            />
          </div>
          <button
            type="button"
            aria-label="پاک‌کردن فیلتر"
            disabled={!query || args.disabled || args.readOnly}
            onClick={() => setQuery("")}
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    );
  },
};

const tableRows = [
  { id: "۱", name: "لپ‌تاپ ایسوس", stock: "۱۲ عدد" },
  { id: "۲", name: "مانیتور ۲۷ اینچ دل", stock: "۵ عدد" },
] as const;

export const TableInlineEditing: Story = {
  args: { plain: true, isTableInline: true, size: "xs" },
  parameters: { controls: { exclude: ["value", "defaultValue", "aria-label"] } },
  render: (args) => (
    <div dir={args.dir} className="overflow-x-auto rounded-lg border">
      <table className="w-full text-start text-xs">
        <thead className="bg-muted/60 text-muted-foreground">
          <tr>
            <th scope="col" className="p-2.5 text-start font-medium">ردیف</th>
            <th scope="col" className="p-2.5 text-start font-medium">عنوان آیتم (قابل ویرایش)</th>
            <th scope="col" className="p-2.5 text-start font-medium">موجودی</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tableRows.map(({ id, name, stock }) => (
            <tr key={id} className="hover:bg-muted/20">
              <td className="p-2.5 text-muted-foreground">{id}</td>
              <td className="p-1"><Input {...args} aria-label={`عنوان آیتم ردیف ${id}`} defaultValue={name} /></td>
              <td className="whitespace-nowrap p-2.5">{stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const DirectionComparison: Story = {
  args: { iconStart: <User />, iconEnd: <Mail /> },
  parameters: { controls: { exclude: ["dir", "label", "placeholder", "helperText", "plain"] } },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div dir="rtl" className="rounded-lg border bg-card p-4">
        <Input {...args} dir="rtl" plain={false} label="نام و نام خانوادگی" placeholder="مثلاً: علی رضایی" helperText="لطفاً نام خود را وارد کنید." />
      </div>
      <div dir="ltr" className="rounded-lg border bg-card p-4">
        <Input {...args} dir="ltr" plain={false} label="Full name" placeholder="e.g. John Doe" helperText="Please enter your name." />
      </div>
    </div>
  ),
};

export const ControlledExample: Story = {
  args: { label: "عنوان پروژه", placeholder: "حداقل ۳ حرف بنویسید…", required: true },
  parameters: { controls: { exclude: ["value", "defaultValue", "error", "helperText", "plain"] } },
  render: function ControlledInputStory(args) {
    const [value, setValue] = useState("");
    const [touched, setTouched] = useState(false);
    const isInvalid = touched && value.trim().length < 3;

    return (
      <Input
        {...args}
        plain={false}
        value={value}
        onChange={(event) => {
          setValue(event.currentTarget.value);
          args.onChange?.(event);
        }}
        onBlur={(event) => {
          setTouched(true);
          args.onBlur?.(event);
        }}
        error={isInvalid ? "عنوان پروژه باید حداقل ۳ کاراکتر باشد." : undefined}
        helperText="یک نام کوتاه و معنادار انتخاب کنید."
      />
    );
  },
};
