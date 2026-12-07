import { useState } from 'react';

import type {
  Meta,
  StoryObj,
} from '@storybook/react-vite';

import { Button } from '../button';

import { DatePicker } from './date-picker';

import {
  CalendarRoot,
  CalendarHeader,
  CalendarGrid,
  CalendarFooter,
  CalendarDaySelect,
  CalendarMonthSelect,
  CalendarYearSelect,
} from './calendar';

import {
  addDays,
  analyzeDateRange,
  createDateFromParts,
  createToday,
  formatApiDate,
  formatDisplayDate,
  getDaysInCalendarMonth,
  parseApiDate,
} from './date-picker.utils';

import {
  createLunarDate,
  getCalculatedLunarHolidays,
} from './date-picker.lunar-holidays';

import type {
  DatePickerBaseProps,
  DatePickerVariant,
  DateRange,
} from './date-picker.types';

type StoryArgs = Omit<DatePickerBaseProps, 'ref'>;

const variants = [
  'default',
  'primary',
  'secondary',
  'ghost',
  'lightPrimary',
  'destructive',
  'success',
  'warning',
  'muted',
] as const satisfies readonly DatePickerVariant[];

const meta = {
  title: 'Components/UI/DatePicker',
  component: DatePicker,

  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'تمام تاریخ‌های API عمومی از نوع Date استاندارد جاوااسکریپت هستند.',
          'انتخاب ماه و سال با Select پروژه انجام می‌شود.',
          'انتخاب‌گرهای روز، ماه و سال مستقل از Context قابل استفاده هستند.',
          'نوع تقویم و جهت چیدمان مستقل هستند.',
          'تاریخ پایان باید بعد از تاریخ شروع باشد.',
          'روز غیرفعال می‌تواند داخل بازه قرار بگیرد.',
          'requireConfirmation انتخاب را تا تأیید نهایی موقت نگه می‌دارد.',
          'outsideMonthDays نمایش روزهای ماه مجاور را کنترل می‌کند.',
          'showPersianHolidays تعطیلات ثابت شمسی را نمایش می‌دهد.',
          'getHolidays برای تعطیلات تکمیلی استفاده می‌شود.',
          'تعطیل بودن صرفاً نمایشی است و روز را غیرفعال نمی‌کند.',
          'تعطیلات قمری محاسباتی ممکن است با تقویم رسمی ایران اختلاف داشته باشند.',
        ].join('\n\n'),
      },
    },
  },

  tags: ['autodocs'],

  argTypes: {
    calendar: {
      control: 'inline-radio',
      options: ['persian', 'gregorian'],
    },
    dir: {
      control: 'inline-radio',
      options: ['rtl', 'ltr'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'xl'],
    },

    variant: {
      control: 'select',
      options: variants,
    },

    label: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    displayFormat: { control: 'text' },

    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    clearable: { control: 'boolean' },
    showToday: { control: 'boolean' },
    showSelectToday: { control: 'boolean' },
    showClose: { control: 'boolean' },
    requireConfirmation: { control: 'boolean' },
    showMonthYearSelectors: { control: 'boolean' },
    rangePreview: { control: 'boolean' },
    plain: { control: 'boolean' },
    isTableInline: { control: 'boolean' },
    showPersianHolidays: { control: 'boolean' },

    outsideMonthDays: {
      control: 'inline-radio',
      options: ['hidden', 'muted'],
    },

    getHolidays: { control: false },
    minDate: { control: false },
    maxDate: { control: false },
    defaultVisibleDate: { control: false },
    isDateDisabled: { control: false },
    renderDay: { control: false },
    getDayMetadata: { control: false },
    weekendDays: { control: false },
    weekStartsOn: { control: false },
    labels: { control: false },
    iconStart: { control: false },
    iconEnd: { control: false },
    onOpenChange: { control: false },
    onBlur: { control: false },
    onFocus: { control: false },
  },

  decorators: [
    (Story) => (
      <div className="w-96 max-w-full p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  args: {
    label: 'تاریخ',
    helperText: 'پس از انتخاب، مقدار ثبت و پنجره بسته می‌شود.',
  },
  render: (args) => <DatePicker {...args} />,
};

export const Range: Story = {
  args: {
    label: 'بازهٔ تاریخ',
    helperText: 'ابتدا شروع و سپس تاریخی بعد از آن را انتخاب کنید.',
  },
  render: (args) => (
    <DatePicker
      {...args}
      mode="range"
    />
  ),
};

export const Confirmation: Story = {
  args: {
    label: 'تاریخ با تأیید',
    requireConfirmation: true,
    helperText: 'انتخاب فقط بعد از تأیید ثبت می‌شود.',
  },

  render: function Render(args) {
    const [value, setValue] = useState<Date | null>(null);

    return (
      <div className="flex flex-col gap-4">
        <DatePicker
          {...args}
          mode="single"
          value={value}
          onChange={setValue}
        />

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify(
            { committed: formatApiDate(value) },
            null,
            2,
          )}
        </pre>
      </div>
    );
  },
};

export const RangeConfirmation: Story = {
  args: {
    label: 'بازه با تأیید',
    requireConfirmation: true,
    helperText: 'تا کامل‌شدن بازه، تأیید غیرفعال است.',
  },

  render: function Render(args) {
    const [value, setValue] = useState<DateRange>({
      from: null,
      to: null,
    });

    return (
      <div className="flex flex-col gap-4">
        <DatePicker
          {...args}
          mode="range"
          value={value}
          onChange={setValue}
        />

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify(
            {
              from: formatApiDate(value.from),
              to: formatApiDate(value.to),
            },
            null,
            2,
          )}
        </pre>
      </div>
    );
  },
};

export const ControlledOpenConfirmation: Story = {
  args: {
    label: 'تأیید با بازشدن کنترل‌شده',
    requireConfirmation: true,
  },

  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState<Date | null>(null);

    return (
      <div className="flex flex-col gap-4">
        <Button
          type="button"
          outline
          onClick={() => setOpen(true)}
        >
          بازکردن از والد
        </Button>

        <DatePicker
          {...args}
          open={open}
          onOpenChange={setOpen}
          value={value}
          onChange={setValue}
        />

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify(
            {
              open,
              committed: formatApiDate(value),
            },
            null,
            2,
          )}
        </pre>
      </div>
    );
  },
};

export const Gregorian: Story = {
  args: {
    calendar: 'gregorian',
    dir: 'ltr',
    label: 'Date',
    helperText: 'Choose a date.',
  },
  render: (args) => <DatePicker {...args} />,
};

export const PersianLTR: Story = {
  args: {
    calendar: 'persian',
    dir: 'ltr',
    label: 'تاریخ شمسی با چیدمان LTR',
  },
  render: (args) => <DatePicker {...args} />,
};

export const GregorianRTL: Story = {
  args: {
    calendar: 'gregorian',
    dir: 'rtl',
    label: 'تاریخ میلادی با چیدمان RTL',
  },
  render: (args) => <DatePicker {...args} />,
};

export const WithError: Story = {
  args: {
    label: 'تاریخ',
    required: true,
    error: 'انتخاب تاریخ الزامی است.',
  },
  render: (args) => <DatePicker {...args} />,
};

export const Disabled: Story = {
  args: {
    label: 'تاریخ',
    disabled: true,
  },
  render: (args) => <DatePicker {...args} />,
};

export const ReadOnly: Story = {
  args: {
    label: 'تاریخ',
    readOnly: true,
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultValue={new Date(2026, 4, 17)}
    />
  ),
};

export const NativeDefaultValue: Story = {
  args: {
    label: 'مقدار اولیه با Date',
    helperText: 'ورودی Date استاندارد است؛ نمایش همچنان شمسی است.',
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultValue={new Date(2026, 4, 17)}
    />
  ),
};

export const ApiDefaultValue: Story = {
  args: {
    label: 'تاریخ دریافتی از API',
    helperText: 'parseApiDate یک Date استاندارد برمی‌گرداند.',
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultValue={parseApiDate('2026-05-17')}
    />
  ),
};

export const ApiDefaultRange: Story = {
  args: {
    label: 'بازهٔ دریافتی از API',
  },
  render: (args) => (
    <DatePicker
      {...args}
      mode="range"
      defaultValue={{
        from: parseApiDate('2026-05-17'),
        to: parseApiDate('2026-05-27'),
      }}
    />
  ),
};

export const Plain: Story = {
  args: {
    plain: true,
    'aria-label': 'تاریخ فیلتر',
  },
  render: (args) => <DatePicker {...args} />,
};

export const TableInline: Story = {
  args: {
    plain: true,
    isTableInline: true,
    'aria-label': 'تاریخ سطر',
  },
  render: (args) => <DatePicker {...args} />,
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <DatePicker {...args} size="xs" label="Extra small" />
      <DatePicker {...args} size="sm" label="Small" />
      <DatePicker {...args} size="default" label="Default" />
      <DatePicker {...args} size="lg" label="Large" />
      <DatePicker {...args} size="xl" label="Extra large" />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <DatePicker {...args} key={variant} label={variant} variant={variant} />
      ))}
    </div>
  ),
};

export const VariantWithError: Story = {
  args: {
    label: 'تاریخ',
    variant: 'success',
    error: 'انتخاب تاریخ الزامی است.',
    required: true,
  },
  render: (args) => <DatePicker {...args} />,
};

export const StandaloneCalendarVariant: Story = {
  args: { variant: 'secondary' },
  render: ({ variant }) => (
    <CalendarRoot
      mode="range"
      variant={variant}
      defaultValue={{
        from: new Date(2026, 4, 17),
        to: new Date(2026, 4, 23),
      }}
    >
      <CalendarHeader />
      <CalendarGrid />
      <CalendarFooter />
    </CalendarRoot>
  ),
};

export const Constraints: Story = {
  args: {
    label: 'تاریخ مجاز',
    helperText: 'از ۱۰ روز قبل تا ۲۰ روز بعد؛ جمعه‌ها غیرفعال هستند.',
  },

  render: function Render(args) {
    const [today] = useState(createToday);

    return (
      <DatePicker
        {...args}
        minDate={addDays(today, -10)}
        maxDate={addDays(today, 20)}
        isDateDisabled={(date) => date.getDay() === 5}
      />
    );
  },
};

export const MonthYearNavigation: Story = {
  args: {
    label: 'ناوبری ماه و سال',
    helperText: 'مرور سال‌ها مقدار انتخاب‌شده‌ی فرم را تغییر نمی‌دهد.',
    showMonthYearSelectors: true,
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultVisibleDate={new Date(2000, 0, 1)}
    />
  ),
};

export const WithoutMonthYearSelectors: Story = {
  args: {
    label: 'هدر ساده',
    showMonthYearSelectors: false,
  },
  render: (args) => <DatePicker {...args} />,
};

export const TodayActions: Story = {
  args: {
    label: 'اقدامات امروز',
    showToday: true,
    showSelectToday: true,
    requireConfirmation: true,
    helperText:
      'رفتن به امروز فقط ناوبری می‌کند؛ انتخاب امروز مقدار موقت را تغییر می‌دهد.',
  },
  render: (args) => <DatePicker {...args} />,
};

export const DayMetadata: Story = {
  args: {
    label: 'تعطیلات و مناسبت‌ها',
    helperText: 'جمعه‌ها رنگ متفاوت دارند؛ روز پانزدهم شمسی نشانگر دارد.',
  },
  render: (args) => (
    <DatePicker
      {...args}
      weekendDays={[5]}
      getDayMetadata={(date) => {
        const day = formatApiDate(date, {
          calendar: 'persian',
          format: 'D',
        });

        if (day !== '15') {
          return undefined;
        }

        return {
          description: 'مناسبت نمونه',
          marker: (
            <span className="size-1 rounded-full bg-current" />
          ),
        };
      }}
    />
  ),
};

export const CustomDayRendering: Story = {
  args: {
    label: 'نمایش سفارشی روزها',
  },
  render: (args) => (
    <DatePicker
      {...args}
      renderDay={(date, state) => (
        <span
          className={state.today ? 'font-extrabold' : undefined}
        >
          {formatDisplayDate(date, {
            calendar: args.calendar ?? 'persian',
            format: 'D',
          })}
        </span>
      )}
    />
  ),
};

export const ControlledSingle: Story = {
  args: {
    label: 'تاریخ کنترل‌شده',
  },

  render: function Render(args) {
    const [value, setValue] = useState<Date | null>(null);

    return (
      <div className="flex flex-col gap-4">
        <DatePicker
          {...args}
          mode="single"
          value={value}
          onChange={setValue}
        />

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify(
            { date: formatApiDate(value) },
            null,
            2,
          )}
        </pre>
      </div>
    );
  },
};

export const ControlledRange: Story = {
  args: {
    label: 'بازهٔ کنترل‌شده',
    helperText:
      'جمعه نمی‌تواند ابتدا یا انتها باشد، ولی می‌تواند داخل بازه باشد.',
  },

  render: function Render(args) {
    const [value, setValue] = useState<DateRange>({
      from: null,
      to: null,
    });

    const analysis =
      value.from && value.to
        ? analyzeDateRange(
            {
              from: value.from,
              to: value.to,
            },
            {
              isDateDisabled: (date) => date.getDay() === 5,
            },
          )
        : null;

    return (
      <div className="flex flex-col gap-4">
        <DatePicker
          {...args}
          mode="range"
          value={value}
          onChange={setValue}
          isDateDisabled={(date) => date.getDay() === 5}
        />

        <pre
          dir="ltr"
          className="overflow-auto rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify(
            {
              from: formatApiDate(value.from),
              to: formatApiDate(value.to),
              disabledDates:
                analysis?.disabledDates.map((date) =>
                  formatApiDate(date),
                ) ?? [],
              selectableRanges:
                analysis?.selectableRanges.map((range) => ({
                  from: formatApiDate(range.from),
                  to: formatApiDate(range.to),
                })) ?? [],
            },
            null,
            2,
          )}
        </pre>
      </div>
    );
  },
};

export const StandaloneCalendar: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <CalendarRoot mode="range">
      <CalendarHeader />

      <p className="mb-2 text-xs text-muted-foreground">
        ابتدا تاریخ شروع و سپس تاریخ پایان را انتخاب کنید.
      </p>

      <CalendarGrid />

      <CalendarFooter
        showToday
        showSelectToday
        clearable
      />
    </CalendarRoot>
  ),
};

export const StandaloneControlledCalendar: Story = {
  parameters: {
    controls: { disable: true },
  },

  render: function Render() {
    const [value, setValue] = useState<Date | null>(null);
    const [today] = useState(createToday);

    return (
      <div className="flex flex-col gap-4">
        <CalendarRoot
          value={value}
          onChange={setValue}
          minDate={addDays(today, -30)}
          maxDate={addDays(today, 30)}
        >
          <CalendarHeader />
          <CalendarGrid />
          <CalendarFooter />
        </CalendarRoot>

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {formatApiDate(value) ?? 'null'}
        </pre>
      </div>
    );
  },
};

export const FixedPersianHolidays: Story = {
  args: {
    label: 'تعطیلات ثابت شمسی',
    helperText:
      'تعطیلات ثابت قرمز هستند؛ نام مناسبت با نگه‌داشتن ماوس روی روز نمایش داده می‌شود.',
    showPersianHolidays: true,
    outsideMonthDays: 'hidden',
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultVisibleDate={
        parseApiDate('1405-01-01', {
          calendar: 'persian',
        }) ?? undefined
      }
    />
  ),
};

export const HiddenOutsideMonthDays: Story = {
  args: {
    label: 'فقط روزهای ماه جاری',
    helperText: 'روزهای ماه مجاور مخفی‌اند؛ چینش روزهای هفته حفظ می‌شود.',
    outsideMonthDays: 'hidden',
  },
  render: (args) => <DatePicker {...args} />,
};

export const MutedOutsideMonthDays: Story = {
  args: {
    label: 'روزهای ماه مجاور کم‌رنگ',
    helperText: 'روزهای ماه مجاور کم‌رنگ‌تر نمایش داده می‌شوند.',
    outsideMonthDays: 'muted',
  },
  render: (args) => <DatePicker {...args} />,
};

export const AdditionalHolidays: Story = {
  args: {
    label: 'تعطیلات تکمیلی',
    helperText: 'تعطیلات فایل یا API در کنار تعطیلات ثابت نمایش داده می‌شوند.',
    showPersianHolidays: true,
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultVisibleDate={
        parseApiDate('1405-01-01', {
          calendar: 'persian',
        }) ?? undefined
      }
      getHolidays={(date) => {
        const key = formatApiDate(date, {
          calendar: 'persian',
        });

        if (key !== '1405-01-10') {
          return undefined;
        }

        return [
          {
            title: 'تعطیلی نمونه از فایل یا API',
          },
        ];
      }}
    />
  ),
};

export const PersianHolidaysInGregorian: Story = {
  args: {
    calendar: 'gregorian',
    dir: 'ltr',
    label: 'Persian holidays in Gregorian view',
    showPersianHolidays: true,
    outsideMonthDays: 'hidden',
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultVisibleDate={
        parseApiDate('1405-01-01', {
          calendar: 'persian',
        }) ?? undefined
      }
    />
  ),
};

export const CalculatedLunarHolidays: Story = {
  name: 'تعطیلات قمری — محاسباتی',

  args: {
    calendar: 'persian',
    dir: 'rtl',
    label: 'تعطیلات قمری',
    helperText:
      'تاریخ‌های قمری محاسباتی‌اند و ممکن است با تقویم رسمی اختلاف داشته باشند.',
    showPersianHolidays: true,
    outsideMonthDays: 'hidden',
    getHolidays: getCalculatedLunarHolidays,
  },

  parameters: {
    docs: {
      description: {
        story: [
          'تعطیلات از فایل date-picker.lunar-holidays.ts دریافت می‌شوند.',
          'با تغییر calendar به gregorian همان مناسبت‌ها روی تاریخ‌های متناظر نمایش داده می‌شوند.',
          'ماه اولیه با createLunarDate(1448) تعیین می‌شود و انتخابی ایجاد نمی‌کند.',
          'روز تعطیل همچنان قابل انتخاب است.',
          'برای کاربرد رسمی باید داده‌ی سالانه‌ی معتبر استفاده شود.',
        ].join('\n\n'),
      },
    },
  },

  render: (args) => (
    <DatePicker
      {...args}
      defaultVisibleDate={createLunarDate(1448)}
    />
  ),
};

export const IndependentSelectors: Story = {
  name: 'انتخاب‌گرهای مستقل روز، ماه و سال',

  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'والد تعداد روزهای ماه را تعیین می‌کند و روز نامعتبر را بدون انتخاب خودکار پاک می‌کند.',
      },
    },
  },

  render: function Render() {
    const [month, setMonth] = useState(1);
    const [year, setYear] = useState(1405);
    const [day, setDay] = useState<number | null>(null);

    const maxDay = getDaysInCalendarMonth(year, month);
    const value = createDateFromParts({ year, month, day });

    const changeMonthYear = (nextYear: number, nextMonth: number) => {
      const nextMaxDay = getDaysInCalendarMonth(nextYear, nextMonth);
      setYear(nextYear);
      setMonth(nextMonth);
      setDay((current) =>
        current !== null && current > nextMaxDay ? null : current,
      );
    };

    const formatNumber = new Intl.NumberFormat('fa-IR', { useGrouping: false });

    const monthNames = [
      'فروردین',
      'اردیبهشت',
      'خرداد',
      'تیر',
      'مرداد',
      'شهریور',
      'مهر',
      'آبان',
      'آذر',
      'دی',
      'بهمن',
      'اسفند',
    ];

    return (
      <div
        dir="rtl"
        className="flex flex-col gap-4"
      >
        <div className="grid grid-cols-3 gap-2">
          <CalendarDaySelect
            value={day}
            onValueChange={setDay}
            maxDay={maxDay}
            ariaLabel="روز"
            formatDay={(value) => formatNumber.format(value)}
          />

          <CalendarMonthSelect
            value={month}
            onValueChange={(nextMonth) => changeMonthYear(year, nextMonth)}
            ariaLabel="ماه"
            options={monthNames.map((label, index) => ({
              value: index + 1,
              label,
            }))}
          />

          <CalendarYearSelect
            value={year}
            onValueChange={(nextYear) => changeMonthYear(nextYear, month)}
            minYear={1300}
            maxYear={1500}
            ariaLabel="سال"
            previousYearsLabel="سال‌های قبل"
            nextYearsLabel="سال‌های بعد"
            formatYear={(value) => formatNumber.format(value)}
          />
        </div>

        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-xs"
        >
          {JSON.stringify({ year, month, day, date: formatApiDate(value) }, null, 2)}
        </pre>
      </div>
    );
  },
};
