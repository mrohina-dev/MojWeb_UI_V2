import type { Meta, StoryObj } from "@storybook/react-vite";
import Carousel, { CarouselContent, CarouselItem, CarouselImage } from "./Carousel";
import { CarouselPrevious, CarouselNext } from "./CarouselButtons";
import { CarouselDots, CarouselCounter } from "./CarouselIndicators";
import type { CarouselSlideItem } from "./carousel.types";

import accessibilityImg from "@/stories/assets/accessibility.png";
import assetsImg from "@/stories/assets/assets.png";
import contextImg from "@/stories/assets/context.png";
import docsImg from "@/stories/assets/docs.png";
import { cn } from "@/shared/lib/utils";

const meta: Meta<typeof Carousel> = {
  title: "Shared/UI/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  argTypes: {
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
      description: "تعداد اسلایدهای همزمان در دید",
    },
    gap: {
      control: "number",
      description: "فاصله بین اسلایدها برحسب پیکسل",
    },
    imageFit: {
      control: "radio",
      options: ["cover", "contain"],
      description: "حالت فیت شدن تصاویر (cover برای پر کردن کامل، contain برای جلوگیری از هرگونه کراپ)",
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
  { id: 1, title: "اسلاید شماره یک", description: "توضیح کوتاه اسلاید اول", url: accessibilityImg, alt: "اسلاید دسترسی‌پذیری", bg: "bg-primary/10 border-primary/20 text-primary" },
  { id: 2, title: "اسلاید شماره دو", description: "توضیح کوتاه اسلاید دوم", url: assetsImg, alt: "اسلاید دارایی‌ها", bg: "bg-secondary/30 border-secondary text-secondary-foreground" },
  { id: 3, title: "اسلاید شماره سه", description: "توضیح کوتاه اسلاید سوم", url: contextImg, alt: "اسلاید کانتکست", bg: "bg-accent/40 border-accent text-accent-foreground" },
  { id: 4, title: "اسلاید شماره چهار", description: "توضیح کوتاه اسلاید چهارم", url: docsImg, alt: "اسلاید مستندات", bg: "bg-muted border-border text-foreground" },
];

/**
 * ۱. حالت پیش‌فرض (Default / Clean Data-Driven)
 */
export const Default: Story = {
  render: (args) => (
    <div className="w-130 max-w-full mx-auto font-sans">
      <Carousel {...args} items={sampleItems} />
    </div>
  ),
  args: {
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
 * ۲. اسلایدهای غنی (Rich Slide Items با لینک و Badge)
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
      <div className="w-130 max-w-full mx-auto font-sans">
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
  },
};

/**
 * ۳. حالت زمین بازی تعاملی (Playground)
 */
export const Playground: Story = {
  render: (args) => {
    const isVertical = args.orientation === "vertical";

    return (
      <div
        className={cn(
          "max-w-full mx-auto font-sans transition-all duration-300",
          isVertical ? "w-80 h-112" : "w-130"
        )}
      >
        <Carousel {...args} items={sampleItems} className={isVertical ? "h-full" : undefined} />
      </div>
    );
  },
  args: {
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
    showCounter: false,
    counterPosition: "top-end",
  },
};

/**
 * ۴. حالت بدون برش تصاویر (No Crop / Contain)
 */
export const NoCropAspectFit: Story = {
  render: (args) => (
    <div className="w-130 max-w-full mx-auto font-sans">
      <div className="mb-2">
        <span className="text-xs font-semibold text-muted-foreground">حالت بدون کراپ با پس‌زمینه خاکستری خنثی</span>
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
  },
};

/**
 * ۵. رندر سفارشی با renderItem
 */
export const CustomRender: Story = {
  render: (args) => (
    <div className="w-130 max-w-full mx-auto font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(item) => (
          <div className="relative h-64 w-full rounded-2xl overflow-hidden border border-border shadow-xs group select-none">
            <CarouselImage src={item.url} alt={item.alt} />
            <div className="absolute inset-x-0 bottom-0 bg-background/80 backdrop-blur-xs p-3 flex justify-between items-center border-t border-border/50">
              <span className="text-foreground font-semibold text-sm">{item.title}</span>
              <span className="text-[11px] text-primary font-bold">نمای اختصاصی</span>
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
  },
};

/**
 * ۶. نمایش چند اسلایدی افقی (Multi-Slide View)
 */
export const MultiSlideView: Story = {
  render: (args) => (
    <div className="w-130 max-w-full mx-auto font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(slide) => (
          <div
            className={`flex h-40 flex-col items-center justify-center rounded-xl border p-4 text-center select-none ${slide.bg}`}
          >
            <span className="text-sm font-bold">{slide.title}</span>
            <span className="text-[10px] opacity-75 mt-1">نمایش چندتایی</span>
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
    <div className="w-130 max-w-full mx-auto font-sans">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">چرخش خودکار هر ۲.۵ ثانیه + حلقه بی‌نهایت</span>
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
  },
};

/**
 * ۸. چیدمان عمودی (Vertical Orientation)
 */
export const Vertical: Story = {
  render: (args) => (
    <div className="h-100 w-85 max-w-full mx-auto font-sans">
      <Carousel
        {...args}
        items={sampleItems}
        renderItem={(slide) => (
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-card border border-border p-4 shadow-xs select-none">
            <div className="text-center">
              <p className="font-bold text-foreground text-sm">{slide.title}</p>
              <p className="text-xs text-muted-foreground mt-1">ناوبری عمودی با کلیک روی دکمه‌ها</p>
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
 * ۹. معماری اتمیک دستی با فرزندان (Compound Children Architecture)
 */
export const CustomAtomicCompound: Story = {
  render: () => (
    <div className="w-130 max-w-full mx-auto font-sans">
      <Carousel dir="rtl" slidesPerView={1} gap={16} loop>
        <div className="flex items-center justify-between pb-3 border-b border-border mb-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">چیدمان کاملاً اتمیک</span>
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
              <div className="h-48 w-full rounded-2xl bg-accent/20 border border-border flex items-center justify-center font-medium text-foreground select-none">
                {slide.title}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-4 flex justify-center">
          <CarouselDots />
        </div>
      </Carousel>
    </div>
  ),
};
