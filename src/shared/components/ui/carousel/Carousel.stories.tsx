import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import Carousel, {
  CarouselContent,
  CarouselItem,
  CarouselImage,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  CarouselCounter,
  type CarouselSlideItem,
} from "@/shared/components/ui/carousel";
import Button from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

import accessibilityImg from "@/stories/assets/accessibility.png";
import assetsImg from "@/stories/assets/assets.png";
import contextImg from "@/stories/assets/context.png";
import docsImg from "@/stories/assets/docs.png";

const meta: Meta<typeof Carousel> = {
  title: "Components/UI/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "radio",
      options: ["default", "thumbnail", "scale"],
      description: "نوع چیدمان کاروسل (پیش‌فرض، نوار بندانگشتی همگام یا حالت اسکیل مرکزی)",
    },
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "جهت چیدمان و اسکرول اسلایدها",
    },
    dir: {
      control: "radio",
      options: ["rtl", "ltr"],
      description: "جهت نوشتاری و تعاملی اسلایدها",
    },
    slidesPerView: {
      control: "select",
      options: [1, 2, 3, 4],
      description: "تعداد اسلایدهای همزمان در دید (در حالت‌های thumbnail و scale خودکار روی ۱ قفل می‌شود)",
    },
    gap: {
      control: "number",
      description: "فاصله بین اسلایدها برحسب پیکسل",
    },
    scaleOptions: {
      control: "object",
      description: "تنظیمات افکت مقیاس در حالت layout='scale' (درصد عرض اسلاید، ضریب اسکیل و شفافیت جانبی)",
    },
    imageFit: {
      control: "radio",
      options: ["cover", "contain"],
      description:
        "حالت فیت شدن تصاویر (cover برای پر کردن کامل، contain برای جلوگیری از هرگونه کراپ)",
    },
    imageBackground: {
      control: "text",
      description: "کلاس بک‌گراند اطراف تصویر در حالت contain",
    },
    showButtons: {
      control: "boolean",
      description: "نمایش دکمه‌های ناوبری",
    },
    buttonsPosition: {
      control: "select",
      options: ["inside", "outside", "top", "bottom"],
      description: "موقعیت قرارگیری دکمه‌ها",
    },
    buttonsVariant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "ghost",
        "destructive",
        "success",
        "warning",
        "lightPrimary",
        "muted",
        "link",
      ],
      description: "استایل دکمه‌ها بر اساس تم دکمه‌های سیستم",
    },
    autoPlay: {
      control: "boolean",
      description: "فعال‌سازی چرخش خودکار اسلایدها",
    },
    autoPlayInterval: {
      control: "number",
      description: "بازه زمانی چرخش خودکار برحسب میلی‌ثانیه",
    },
    loop: {
      control: "boolean",
      description: "چرخش بی‌نهایت و بازگشت به ابتدا بعد از اسلاید آخر",
    },
    showDots: {
      control: "boolean",
      description: "نمایش نشانگرهای نقطه‌ای (Dots)",
    },
    dotsPosition: {
      control: "select",
      options: ["inside", "outside", "top", "bottom"],
      description: "موقعیت قرارگیری دات‌ها",
    },
    dotsVariant: {
      control: "select",
      options: [
        "primary",
        "default",
        "secondary",
        "destructive",
        "success",
        "warning",
        "lightPrimary",
        "muted",
        "ghost",
        "link",
      ],
      description: "واریانت رنگی نشانگرهای نقطه‌ای (Dots) هماهنگ با تم سیستم",
    },
    showCounter: {
      control: "boolean",
      description: "نمایش شمارنده اسلایدها (Counter)",
    },
    counterPosition: {
      control: "select",
      options: ["top-start", "top-end", "bottom-start", "bottom-end", "bottom-center"],
      description: "موقعیت قرارگیری شمارنده",
    },
  },
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof Carousel>;

/** لیست نمونه استاندارد با فرمت data-driven */
const sampleItems: CarouselSlideItem[] = [
  {
    id: 1,
    title: "اسلاید شماره یک",
    description: "توضیح کوتاه اسلاید اول",
    url: accessibilityImg,
    alt: "اسلاید دسترسی‌پذیری",
    bg: "bg-primary/10 border-primary/20 text-primary",
  },
  {
    id: 2,
    title: "اسلاید شماره دو",
    description: "توضیح کوتاه اسلاید دوم",
    url: assetsImg,
    alt: "اسلاید دارایی‌ها",
    bg: "bg-secondary/30 border-secondary text-secondary-foreground",
  },
  {
    id: 3,
    title: "اسلاید شماره سه",
    description: "توضیح کوتاه اسلاید سوم",
    url: contextImg,
    alt: "اسلاید کانتکست",
    bg: "bg-accent/40 border-accent text-accent-foreground",
  },
  {
    id: 4,
    title: "اسلاید شماره چهار",
    description: "توضیح کوتاه اسلاید چهارم",
    url: docsImg,
    alt: "اسلاید مستندات",
    bg: "bg-muted border-border text-foreground",
  },
];

/**
 * ۱. زمین بازی تعاملی (Playground)
 */
export const Playground: Story = {
  render: (args) => {
    const isVertical = args.orientation === "vertical";

    return (
      <div
        className={cn(
          "mx-auto max-w-full font-sans transition-all duration-300",
          isVertical ? "h-112 w-80" : "w-130"
        )}
      >
        <Carousel
          key={`${args.layout}-${args.orientation}-${args.dir}`}
          {...args}
          items={sampleItems}
          className={isVertical ? "h-full" : undefined}
        />
      </div>
    );
  },
  args: {
    layout: "default",
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    imageFit: "cover",
    imageBackground: "bg-muted/40",
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    autoPlay: false,
    autoPlayInterval: 3000,
    loop: false,
    showDots: true,
    dotsPosition: "inside",
    dotsVariant: "primary",
    showCounter: false,
    counterPosition: "top-end",
  },
};

/**
 * ۲. حالت اسکیل مرکزی (Scale Slider)
 * اسلاید وسط فعال با اندازه ۱۰۰٪ و اسلایدهای قبلی و بعدی کوچک‌تر و با شفافیت نیمه
 */
export const ScaleSlider: Story = {
  render: (args) => {
    const [direction, setDirection] = React.useState<"rtl" | "ltr">("rtl");

    return (
      <div className="mx-auto flex w-170 max-w-full flex-col gap-4 overflow-x-hidden font-sans">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3 shadow-2xs">
          <span className="text-xs font-medium text-muted-foreground">
            تغییر جهت کاروسل با افکت Scale:
          </span>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
            <Button
              type="button"
              size="xs"
              variant={direction === "rtl" ? "primary" : "ghost"}
              onClick={() => setDirection("rtl")}
            >
              RTL (راست‌چین)
            </Button>
            <Button
              type="button"
              size="xs"
              variant={direction === "ltr" ? "primary" : "ghost"}
              onClick={() => setDirection("ltr")}
            >
              LTR (چپ‌چین)
            </Button>
          </div>
        </div>

        <Carousel
          key={direction}
          {...args}
          dir={direction}
          items={sampleItems}
        />
      </div>
    );
  },
  args: {
    layout: "scale",
    orientation: "horizontal",
    dir: "rtl",
    gap: 16,
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    showDots: true,
    dotsPosition: "bottom",
    dotsVariant: "primary",
    showCounter: true,
    counterPosition: "top-end",
    scaleOptions: {
      slideWidthPercent: 70,
      inactiveScale: 0.85,
      inactiveOpacity: 0.5,
    },
  },
};

/**
 * ۳. حالت ساده و پیش‌فرض (Default)
 */
export const Default: Story = {
  render: (args) => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <Carousel {...args} items={sampleItems} />
    </div>
  ),
  args: {
    layout: "default",
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: false,
    autoPlay: false,
    loop: false,
    showDots: false,
    showCounter: false,
  },
};

/**
 * ۴. گالری بندانگشتی تعاملی (Interactive Thumbnail Gallery)
 * امکان تغییر جهت (RTL/LTR) و موقعیت نوار تامبنیل (Top/Bottom) به‌صورت زنده با کامپوننت Button
 */
export const InteractiveThumbnailGallery: Story = {
  render: (args) => {
    const [direction, setDirection] = React.useState<"rtl" | "ltr">("rtl");
    const [position, setPosition] = React.useState<"top" | "bottom">("bottom");

    return (
      <div className="mx-auto flex w-130 max-w-full flex-col gap-4 font-sans">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card p-3 shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">جهت:</span>
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
              <Button
                type="button"
                size="xs"
                variant={direction === "rtl" ? "primary" : "ghost"}
                onClick={() => setDirection("rtl")}
              >
                RTL (راست‌چین)
              </Button>
              <Button
                type="button"
                size="xs"
                variant={direction === "ltr" ? "primary" : "ghost"}
                onClick={() => setDirection("ltr")}
              >
                LTR (چپ‌چین)
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">موقعیت نوار:</span>
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
              <Button
                type="button"
                size="xs"
                variant={position === "top" ? "primary" : "ghost"}
                onClick={() => setPosition("top")}
              >
                بالا (Top)
              </Button>
              <Button
                type="button"
                size="xs"
                variant={position === "bottom" ? "primary" : "ghost"}
                onClick={() => setPosition("bottom")}
              >
                پایین (Bottom)
              </Button>
            </div>
          </div>
        </div>

        <Carousel
          key={`${direction}-${position}`}
          {...args}
          dir={direction}
          items={sampleItems}
          thumbnailOptions={{
            ...args.thumbnailOptions,
            position,
          }}
        />
      </div>
    );
  },
  args: {
    layout: "thumbnail",
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    showDots: false,
    showCounter: true,
    counterPosition: "top-end",
    thumbnailOptions: {
      position: "bottom",
      height: 80,
      itemWidth: 80,
      itemHeight: 56,
      gap: 10,
      radiusClassName: "rounded-xl",
    },
  },
};

/**
 * ۵. اسلایدهای غنی (Rich Slide Items با لینک و Badge)
 */
export const RichSlideItems: Story = {
  render: (args) => {
    const richItems: CarouselSlideItem[] = [
      {
        id: "promo-1",
        title: "جشنواره تابستانه",
        description: "تا ۵۰٪ تخفیف روی تمامی محصولات",
        url: accessibilityImg,
        badge: "ویژه",
        href: "#promo",
      },
      {
        id: "promo-2",
        title: "نسخه جدید منتشر شد",
        description: "برای مشاهده تغییرات کلیک کنید",
        url: assetsImg,
        badge: "جدید",
        href: "https://github.com",
        target: "_blank",
      },
      {
        id: "promo-3",
        title: "مستندات توسعه‌دهندگان",
        description: "راهنمای جامع کار با کامپوننت‌ها",
        url: docsImg,
        badge: "مستندات",
      },
    ];

    return (
      <div className="mx-auto w-130 max-w-full font-sans">
        <Carousel {...args} items={richItems} />
      </div>
    );
  },
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    showDots: true,
    dotsPosition: "inside",
    dotsVariant: "primary",
  },
};

/**
 * ۶. نمایش چند اسلایدی افقی (Multi-Slide View)
 */
export const MultiSlideView: Story = {
  render: (args) => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(slide) => (
          <div
            className={`flex h-40 select-none flex-col items-center justify-center rounded-xl border p-4 text-center ${slide.bg}`}
          >
            <span className="text-sm font-bold">{slide.title}</span>
            <span className="mt-1 text-[10px] opacity-75">نمایش چندتایی</span>
          </div>
        )}
      />
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 3,
    gap: 12,
    showButtons: true,
    buttonsPosition: "outside",
    buttonsVariant: "secondary",
    autoPlay: false,
    loop: false,
    showDots: false,
    showCounter: false,
  },
};

/**
 * ۷. حالت چرخش خودکار و حلقه بی‌نهایت (AutoPlay & Loop)
 */
export const AutoPlayLoop: Story = {
  render: (args) => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">
          چرخش خودکار هر ۲.۵ ثانیه + حلقه بی‌نهایت
        </span>
      </div>
      <Carousel {...args} items={sampleItems} />
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    autoPlay: true,
    autoPlayInterval: 2500,
    loop: true,
    showDots: true,
    dotsPosition: "inside",
    dotsVariant: "primary",
  },
};

/**
 * ۸. چیدمان عمودی (Vertical Orientation)
 */
export const Vertical: Story = {
  render: (args) => (
    <div className="mx-auto h-100 w-85 max-w-full font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(slide) => (
          <div className="flex h-full w-full select-none items-center justify-center rounded-xl border border-border bg-card p-4 shadow-xs">
            <div className="text-center">
              <p className="text-sm font-bold text-foreground">{slide.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">ناوبری عمودی با کلیک روی دکمه‌ها</p>
            </div>
          </div>
        )}
        className="h-full"
      />
    </div>
  ),
  args: {
    orientation: "vertical",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    autoPlay: false,
    loop: false,
    showDots: false,
  },
};

/**
 * ۹. حالت بدون برش تصاویر (No Crop / Contain)
 */
export const NoCropAspectFit: Story = {
  render: (args) => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <div className="mb-2">
        <span className="text-xs font-semibold text-muted-foreground">
          حالت بدون کراپ با پس‌زمینه خاکستری خنثی
        </span>
      </div>
      <Carousel {...args} items={sampleItems} />
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    imageFit: "contain",
    imageBackground: "bg-muted/60",
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    showDots: true,
    dotsPosition: "inside",
    dotsVariant: "primary",
  },
};

/**
 * ۱۰. رندر سفارشی با renderItem
 */
export const CustomRender: Story = {
  render: (args) => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(item) => (
          <div className="group relative h-64 w-full select-none overflow-hidden rounded-2xl border border-border shadow-xs">
            <CarouselImage src={item.url} alt={item.alt} />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border/50 bg-background/80 p-3 backdrop-blur-xs">
              <span className="text-sm font-semibold text-foreground">{item.title}</span>
              <span className="text-[11px] font-bold text-primary">نمای اختصاصی</span>
            </div>
          </div>
        )}
      />
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: true,
    buttonsPosition: "inside",
    buttonsVariant: "secondary",
    showDots: true,
    dotsPosition: "inside",
    dotsVariant: "primary",
  },
};

/**
 * ۱۱. معماری اتمیک دستی با فرزندان (Compound Children Architecture)
 */
export const CustomAtomicCompound: Story = {
  render: () => (
    <div className="mx-auto w-130 max-w-full font-sans">
      <Carousel dir="rtl" slidesPerView={1} gap={16} loop>
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">چیدمان کاملاً اتمیک</span>
            <CarouselCounter
              formatText={(current, total) => (
                <span className="text-[11px] font-bold text-primary">
                  اسلاید {current} از {total}
                </span>
              )}
            />
          </div>
          <div className="flex items-center gap-2">
            <CarouselPrevious variant="primary" size="xs" />
            <CarouselNext variant="primary" size="xs" />
          </div>
        </div>

        <CarouselContent>
          {sampleItems.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="flex h-48 w-full select-none items-center justify-center rounded-2xl border border-border bg-accent/20 font-medium text-foreground">
                {slide.title}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-4 flex justify-center">
          <CarouselDots variant="primary" />
        </div>
      </Carousel>
    </div>
  ),
};

/**
 * ۱۲. گالری واریانت‌های دکمه‌های ناوبری (Button Variants)
 */
export const ButtonVariants: Story = {
  render: () => {
    const buttonVariantsList: Array<{
      name: string;
      value: NonNullable<React.ComponentProps<typeof Carousel>["buttonsVariant"]>;
      description: string;
    }> = [
      { name: "Default", value: "default", description: "پیش‌فرض اصلی سیستم" },
      { name: "Primary", value: "primary", description: "رنگ اصلی تم برند" },
      { name: "Secondary", value: "secondary", description: "رنگ ثانویه خنثی" },
      { name: "Ghost", value: "ghost", description: "حالت شفاف با هاور ملایم" },
      { name: "Destructive", value: "destructive", description: "قرمز هشدار و حذف" },
      { name: "Success", value: "success", description: "سبز وضعیت موفقیت" },
      { name: "Warning", value: "warning", description: "نارنجی اخطار" },
      { name: "Light Primary", value: "lightPrimary", description: "پس‌زمینه روشن پرایمری" },
      { name: "Muted", value: "muted", description: "خاکستری مات خنثی" },
      { name: "Link", value: "link", description: "استایل لینک پرایمری" },
    ];

    return (
      <div className="mx-auto grid w-180 max-w-full grid-cols-2 gap-4 font-sans">
        {buttonVariantsList.map(({ name, value, description }) => (
          <div
            key={value}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-3.5 shadow-xs"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">{name}</span>
              <span className="text-[11px] text-muted-foreground">{description}</span>
            </div>
            <Carousel
              dir="rtl"
              items={sampleItems}
              showButtons
              buttonsPosition="inside"
              buttonsVariant={value}
              showDots={false}
            />
          </div>
        ))}
      </div>
    );
  },
};

/**
 * ۱۳. گالری واریانت‌های رنگی دات‌ها (Dots Variants Gallery)
 */
export const DotsVariantsGallery: Story = {
  render: () => {
    const variants: Array<{
      name: string;
      value: NonNullable<React.ComponentProps<typeof Carousel>["dotsVariant"]>;
      description: string;
    }> = [
      { name: "Primary", value: "primary", description: "رنگ اصلی تم برند" },
      { name: "Default", value: "default", description: "پیش‌فرض اصلی سیستم" },
      { name: "Secondary", value: "secondary", description: "رنگ ثانویه هماهنگ" },
      { name: "Destructive", value: "destructive", description: "قرمز هشدار/حذف" },
      { name: "Success", value: "success", description: "سبز وضعیت موفق" },
      { name: "Warning", value: "warning", description: "نارنجی اخطار" },
      { name: "Light Primary", value: "lightPrimary", description: "پس‌زمینه روشن پرایمری" },
      { name: "Muted", value: "muted", description: "خاکستری ملایم خنثی" },
      { name: "Ghost", value: "ghost", description: "حالت گوست و فورگراند" },
      { name: "Link", value: "link", description: "استایل لینک پرایمری" },
    ];

    return (
      <div className="mx-auto grid w-180 max-w-full grid-cols-2 gap-4 font-sans">
        {variants.map(({ name, value, description }) => (
          <div
            key={value}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-3.5 shadow-xs"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">{name}</span>
              <span className="text-[11px] text-muted-foreground">{description}</span>
            </div>
            <Carousel
              dir="rtl"
              items={sampleItems}
              showDots
              dotsPosition="inside"
              dotsVariant={value}
              showButtons={false}
            />
          </div>
        ))}
      </div>
    );
  },
};
