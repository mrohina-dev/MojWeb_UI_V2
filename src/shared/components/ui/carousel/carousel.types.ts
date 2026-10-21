import type React from "react";
import type { ButtonProps } from "@/shared/components/ui/button";

export type CarouselOrientation = "horizontal" | "vertical";

/** موقعیت قرارگیری دکمه‌های ناوبری */
export type CarouselButtonPosition = "inside" | "outside" | "top" | "bottom";

/** موقعیت قرارگیری نشانگرهای نقطه‌ای (Dots) */
export type CarouselDotsPosition = "inside" | "outside" | "top" | "bottom";

/** موقعیت قرارگیری شمارنده اسلایدها (Counter) */
export type CarouselCounterPosition =
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end"
  | "bottom-center";

/** نحوه فیت شدن تصویر در اسلاید */
export type CarouselImageFit = "cover" | "contain";

/** اطلاعات کامل هر اسلاید */
export interface CarouselSlide {
  id: string | number;
  content: React.ReactNode;
}

export interface CarouselContextValue {
  /** اسکرول به اسلاید قبلی (هوشمند نسبت به dir) */
  scrollPrev: () => void;
  /** اسکرول به اسلاید بعدی (هوشمند نسبت به dir) */
  scrollNext: () => void;
  /** اسکرول به ایندکس مشخص */
  scrollToIndex: (index: number) => void;
  /** ایندکس صفحه یا اسلاید فعال فعلی (0-indexed) */
  selectedIndex: number;
  /** آیا امکان رفتن به عقب وجود دارد */
  canScrollPrev: boolean;
  /** آیا امکان رفتن به جلو وجود دارد */
  canScrollNext: boolean;
  orientation: CarouselOrientation;
  isRtl: boolean;
  /** رفرش دستی محاسبات */
  refresh: () => void;
  /** تعداد صفحات و موقعیت‌های اسکرول فعال (Snaps Count) */
  totalSlides: number;
  /** رفرنس المنت ویپورت اسلایدر */
  viewportRef: React.RefObject<HTMLDivElement | null>;
  /** تنظیمات ظاهری مشترک */
  slidesPerView: 1 | 2 | 3 | 4;
  gap: number;
  /** شیوه فیت تصویر (cover یا contain بدون کراپ) */
  imageFit: CarouselImageFit;
  /** کلاس رنگ پس‌زمینه در اطراف عکس contain */
  imageBackground: string;
  /** هندلرهای موس برای درگ */
  dragHandlers: {
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
    onMouseUp: () => void;
    onMouseLeave: () => void;
  };
}

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  children: React.ReactNode;
  orientation?: CarouselOrientation;
  /** جهت اسکرول - پیش‌فرض RTL */
  dir?: "rtl" | "ltr";
  /** تعداد اسلاید قابل مشاهده در هر نما */
  slidesPerView?: 1 | 2 | 3 | 4;
  /** فاصله بین اسلایدها (px) */
  gap?: number;
  /** متن برای screen reader */
  ariaLabel?: string;
  /** نمایش خودکار دکمه‌های ناوبری */
  showButtons?: boolean;
  /** موقعیت دکمه‌های ناوبری */
  buttonsPosition?: CarouselButtonPosition;
  /** نوع استایل دکمه‌های ناوبری طبق ButtonVariants */
  buttonsVariant?: ButtonProps["variant"];
  /** سایز دکمه‌های ناوبری */
  buttonsSize?: ButtonProps["size"];
  /** فعال‌سازی اسلاید خودکار */
  autoPlay?: boolean;
  /** بازه زمانی چرخش خودکار (میلی‌ثانیه) - پیش‌فرض: 3000 */
  autoPlayInterval?: number;
  /** حلقه بی‌نهایت اسلایدها */
  loop?: boolean;

  /** نمایش نشانگرهای دات (Dots) */
  showDots?: boolean;
  /** موقعیت قرارگیری دات‌ها */
  dotsPosition?: CarouselDotsPosition;

  /** نمایش شمارنده اسلایدها */
  showCounter?: boolean;
  /** موقعیت قرارگیری شمارنده */
  counterPosition?: CarouselCounterPosition;

  /** شیوه نمایش تصاویر داخل اسلایدها: cover یا contain (جلوگیری از کراپ) */
  imageFit?: CarouselImageFit;
  /** رنگ پس‌زمینه حاشیه اسلاید در حالت contain (مانند bg-muted/50 یا bg-neutral-900) */
  imageBackground?: string;
}

export interface CarouselContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CarouselItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CarouselImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
}

export interface CarouselButtonProps extends Omit<ButtonProps, "onClick"> {
  /** جلوگیری از غیرفعال شدن خودکار هنگام رسیدن به ابتدا یا انتها */
  autoDisable?: boolean;
}

export interface CarouselDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** استایل سفارشی برای دات‌ها */
  dotClassName?: string;
  /** استایل سفارشی برای دات فعال */
  activeDotClassName?: string;
}

export interface CarouselCounterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** فرمت‌بندی سفارشی متن (پیش‌فرض: N / Total) */
  formatText?: (current: number, total: number) => React.ReactNode;
}
