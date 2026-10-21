import type { Meta, StoryObj } from "@storybook/react-vite";
import Carousel, { CarouselContent, CarouselItem, CarouselImage } from "./Carousel";
import { CarouselPrevious, CarouselNext } from "./CarouselButtons";
import { CarouselDots, CarouselCounter } from "./CarouselIndicators";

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

const sampleSlides = [
  { id: 1, title: "اسلاید شماره یک", img: accessibilityImg, bg: "bg-primary/10 border-primary/20 text-primary" },
  { id: 2, title: "اسلاید شماره دو", img: assetsImg, bg: "bg-secondary/30 border-secondary text-secondary-foreground" },
  { id: 3, title: "اسلاید شماره سه", img: contextImg, bg: "bg-accent/40 border-accent text-accent-foreground" },
  { id: 4, title: "اسلاید شماره چهار", img: docsImg, bg: "bg-muted border-border text-foreground" },
];

/**
 * ۱. حالت زمین بازی تعاملی (Playground)
 */
export const Playground: Story = {
  render: (args) => {
    const isVertical = args.orientation === "vertical";

    return (
      <div
        className={cn(
          "max-w-full overflow-x-hidden mx-auto font-sans transition-all duration-300",
          isVertical ? "w-80 h-112" : "w-130"
        )}
      >
        <Carousel {...args} className={isVertical ? "h-full" : undefined}>
          {sampleSlides.map((slide) => (
            <div
              key={slide.id}
              className="relative h-full w-full min-h-0 rounded-2xl overflow-hidden border border-border shadow-sm group select-none"
            >
              <CarouselImage src={slide.img} alt={slide.title} />
              <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-background/90 via-transparent to-transparent flex items-end p-4">
                <span className="text-foreground font-semibold text-sm line-clamp-1">{slide.title}</span>
              </div>
            </div>
          ))}
        </Carousel>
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
 * ۲. حالت بدون برش تصاویر (No Crop / Contain with Letterbox Background)
 * در این حالت تصاویر هیچ‌وقت بریده نمی‌شوند و در مرکز با حفظ تناسب و پس‌زمینه هماهنگ قرار می‌گیرند.
 */
export const NoCropAspectFit: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <div className="mb-2">
        <span className="text-xs font-semibold text-muted-foreground">حالت بدون کراپ با پس‌زمینه خاکستری خنثی</span>
      </div>
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="relative h-64 w-full rounded-2xl overflow-hidden border border-border shadow-sm group select-none"
          >
            <CarouselImage src={slide.img} alt={slide.title} />
            <div className="absolute inset-x-0 bottom-0 pointer-events-none bg-background/80 backdrop-blur-xs p-3 flex justify-between items-center border-t border-border/50">
              <span className="text-foreground font-semibold text-sm">{slide.title}</span>
              <span className="text-[11px] text-muted-foreground">حفظ تناسب ۱۰۰٪</span>
            </div>
          </div>
        ))}
      </Carousel>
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
 * ۳. حالت پایه و بدون دکمه (Default / No Buttons)
 */
export const Default: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="relative h-64 w-full rounded-2xl overflow-hidden border border-border shadow-sm group select-none"
          >
            <CarouselImage src={slide.img} alt={slide.title} />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent flex items-end p-5">
              <span className="text-foreground font-semibold text-base">{slide.title}</span>
            </div>
          </div>
        ))}
      </Carousel>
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
 * ۴. نمایش موقعیت‌های مختلف دکمه‌ها (Buttons Positions Showcase)
 */
export const ButtonsPositions: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-130 max-w-full mx-auto font-sans py-4">
      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">موقعیت بالا (Top Position)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="top" buttonsVariant="secondary">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-40 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title} (موقعیت Top)
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">موقعیت داخل (Inside Position)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="inside" buttonsVariant="secondary">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-40 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title} (موقعیت Inside)
            </div>
          ))}
        </Carousel>
      </div>

      <div className="px-10">
        <p className="text-xs font-bold text-muted-foreground mb-2">موقعیت بیرون (Outside Position)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="outside" buttonsVariant="primary">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-40 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title} (موقعیت Outside)
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">موقعیت پایین (Bottom Position)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="bottom" buttonsVariant="secondary">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-40 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title} (موقعیت Bottom)
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  ),
};

/**
 * ۵. حالت چپ به راست اختصاصی (LTR Direction)
 */
export const LTRDirection: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans" dir="ltr">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-foreground">Featured Products (LTR View)</h3>
      </div>
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="flex h-44 flex-col items-center justify-center rounded-xl border border-border p-4 text-center bg-card shadow-xs select-none"
          >
            <span className="text-lg font-bold text-card-foreground">Slide #{slide.id}</span>
            <span className="text-xs text-muted-foreground mt-2">English LTR Navigation Test</span>
          </div>
        ))}
      </Carousel>
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "ltr",
    slidesPerView: 1,
    gap: 14,
    showButtons: true,
    buttonsPosition: "top",
    buttonsVariant: "primary",
    autoPlay: false,
    loop: false,
    showDots: true,
    dotsPosition: "bottom",
  },
};

/**
 * ۶. حالت چند اسلایدی افقی (Multi-Slide View)
 */
export const MultiSlideView: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className={`flex h-40 flex-col items-center justify-center rounded-xl border p-4 text-center select-none ${slide.bg}`}
          >
            <span className="text-sm font-bold">{slide.title}</span>
            <span className="text-[10px] opacity-75 mt-1">نمایش چندتایی</span>
          </div>
        ))}
      </Carousel>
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
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">چرخش خودکار هر ۲.۵ ثانیه + حلقه بی‌نهایت</span>
      </div>
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="relative h-64 w-full rounded-2xl overflow-hidden border border-border shadow-sm group select-none"
          >
            <CarouselImage src={slide.img} alt={slide.title} />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent flex items-end p-5">
              <span className="text-foreground font-semibold text-base">{slide.title}</span>
            </div>
          </div>
        ))}
      </Carousel>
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
 * ۸. حلقه بی‌نهایت دستی (Infinite Loop with Buttons)
 */
export const InfiniteLoop: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className={`flex h-44 flex-col items-center justify-center rounded-2xl border p-4 text-center select-none shadow-xs ${slide.bg}`}
          >
            <span className="text-lg font-bold">{slide.title}</span>
            <span className="text-xs opacity-80 mt-1">تست Loop بدون توقف در ابتدا و انتها</span>
          </div>
        ))}
      </Carousel>
    </div>
  ),
  args: {
    orientation: "horizontal",
    dir: "rtl",
    slidesPerView: 1,
    gap: 16,
    showButtons: true,
    buttonsPosition: "top",
    buttonsVariant: "secondary",
    autoPlay: false,
    loop: true,
    showDots: false,
  },
};

/**
 * ۹. حالت عمودی تک‌اسلایدی (Vertical Single Slide)
 */
export const VerticalWithButtons: Story = {
  render: (args) => (
    <div className="h-100 w-85 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="flex h-full w-full items-center justify-center rounded-xl bg-card border border-border p-4 shadow-sm select-none"
          >
            <div className="text-center">
              <p className="font-bold text-foreground text-sm">{slide.title}</p>
              <p className="text-xs text-muted-foreground mt-1">ناوبری عمودی با کلیک روی فلش بالا/پایین</p>
            </div>
          </div>
        ))}
      </Carousel>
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
 * ۱۰. حالت عمودی چند اسلایدی (Vertical Multi-Slide)
 */
export const VerticalMultiSlide: Story = {
  render: (args) => (
    <div className="h-112 w-85 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className={`flex h-full w-full items-center justify-center rounded-xl border p-4 shadow-xs select-none ${slide.bg}`}
          >
            <div className="text-center">
              <p className="font-bold text-sm">{slide.title}</p>
              <span className="text-[10px] opacity-75">عمودی ۲ تایی</span>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  ),
  args: {
    orientation: "vertical",
    dir: "rtl",
    slidesPerView: 2,
    gap: 12,
    showButtons: true,
    buttonsPosition: "outside",
    buttonsVariant: "secondary",
    showDots: true,
    dotsPosition: "inside",
  },
};

/**
 * ۱۱. نمایش نشانگرهای نقطه‌ای در موقعیت‌های مختلف (Dots Positions Showcase)
 */
export const DotsPositions: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-130 max-w-full mx-auto font-sans py-4">
      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">دات در موقعیت داخل (Inside)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showDots dotsPosition="inside" showButtons buttonsPosition="inside" buttonsVariant="secondary">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="relative h-44 w-full rounded-xl overflow-hidden border border-border select-none">
              <CarouselImage src={slide.img} alt={slide.title} />
              <div className="absolute inset-0 bg-background/30 flex items-center justify-center font-bold text-foreground">
                {slide.title}
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">دات در موقعیت بیرون/پایین (Outside / Bottom)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showDots dotsPosition="outside">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-36 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title}
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">دات در بالا (Top)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showDots dotsPosition="top">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-36 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title}
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  ),
};

/**
 * ۱۲. نمایش شمارنده اسلایدها در موقعیت‌های مختلف (Counter Positions Showcase)
 */
export const CounterPositions: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-130 max-w-full mx-auto font-sans py-4">
      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">شمارنده در بالا گوشه (Top-End)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="inside" buttonsVariant="secondary" showCounter counterPosition="top-end">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="relative h-44 w-full rounded-xl overflow-hidden border border-border select-none">
              <CarouselImage src={slide.img} alt={slide.title} />
              <div className="absolute inset-0 bg-background/30 flex items-center justify-center font-bold text-foreground">
                {slide.title}
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">شمارنده در پایین راست (Bottom-Start)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="inside" buttonsVariant="secondary" showCounter counterPosition="bottom-start">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-36 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title}
            </div>
          ))}
        </Carousel>
      </div>

      <div>
        <p className="text-xs font-bold text-muted-foreground mb-2">شمارنده در پایین وسط (Bottom-Center)</p>
        <Carousel orientation="horizontal" dir="rtl" slidesPerView={1} gap={12} showButtons buttonsPosition="outside" buttonsVariant="secondary" showCounter counterPosition="bottom-center">
          {sampleSlides.map((slide) => (
            <div key={slide.id} className="h-36 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-foreground select-none shadow-xs">
              {slide.title}
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  ),
};

/**
 * ۱۳. حالت ترکیبی کامل (دکمه‌ها + دات‌ها + شمارنده + چرخش خودکار)
 */
export const FullFeatured: Story = {
  render: (args) => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
      <Carousel {...args}>
        {sampleSlides.map((slide) => (
          <div
            key={slide.id}
            className="relative h-64 w-full rounded-2xl overflow-hidden border border-border shadow-sm group select-none"
          >
            <CarouselImage src={slide.img} alt={slide.title} />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent flex items-end p-5">
              <span className="text-foreground font-semibold text-base">{slide.title}</span>
            </div>
          </div>
        ))}
      </Carousel>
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
    showCounter: true,
    counterPosition: "top-end",
    autoPlay: true,
    autoPlayInterval: 3000,
    loop: true,
  },
};

/**
 * ۱۴. حالت اتمیک و سفارشی با تمام المان‌ها (Low-Level Custom Compound Architecture)
 */
export const CustomAtomicCompound: StoryObj<typeof Carousel> = {
  render: () => (
    <div className="w-130 max-w-full overflow-x-hidden mx-auto font-sans">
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
          {sampleSlides.map((slide) => (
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
