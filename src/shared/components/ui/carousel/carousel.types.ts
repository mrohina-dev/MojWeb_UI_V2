import type * as React from "react";
import type { ButtonProps } from "@/shared/components/ui/button";
import type { CarouselDotVariantsProps } from "./carousel.variants";

export type CarouselOrientation = "horizontal" | "vertical";
export type CarouselLayout = "default" | "thumbnail" | "scale";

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

/** تنظیمات نوار بندانگشتی‌ها */
export interface CarouselThumbnailOptions {
  /** ارتفاع نوار بندانگشتی در حالت افقی (px) */
  height?: number; // default 80
  /** اندازه هر بندانگشتی (عرض x ارتفاع) */
  itemWidth?: number; // default 72
  itemHeight?: number; // default 56
  /** فاصله بین بندانگشتی‌ها */
  gap?: number; // default 8
  /** نمایش دکمه‌های ناوبری روی نوار بندانگشتی */
  showButtons?: boolean; // default true
  /** موقعیت نوار بندانگشتی نسبت به اسلاید اصلی */
  position?: "bottom" | "top"; // default "bottom"
  /** گردی گوشه بندانگشتی‌ها */
  radiusClassName?: string; // default "rounded-md"
  /** کلاس سفارشی کانتینر نوار بندانگشتی */
  containerClassName?: string;
  /** کلاس سفارشی آیتم بندانگشتی */
  itemClassName?: string;
  /** کلاس سفارشی آیتم فعال */
  activeItemClassName?: string;
}

/** تنظیمات افکت مقیاس در حالت layout="scale" */
export interface CarouselScaleOptions {
  /** درصد عرض اسلاید مرکزی نسبت به کانتینر (پیش‌فرض 70%) */
  slideWidthPercent?: number;
  /** ضریب اسکیل اسلایدهای غیرفعال مجاور (پیش‌فرض 0.85) */
  inactiveScale?: number;
  /** میزان شفافیت اسلایدهای غیرفعال مجاور (پیش‌فرض 0.5) */
  inactiveOpacity?: number;
}

/** آیتم داده‌محور استاندارد کاروسل */
export interface CarouselSlideItem {
  id?: string | number;
  url?: string;
  alt?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  bg?: string;
  href?: string;
  target?: "_blank" | "_self";
  badge?: React.ReactNode;
  render?: (item: CarouselSlideItem, index: number) => React.ReactNode;
  [key: string]: unknown;
}

/** اطلاعات کانتکست کاروسل */
export interface CarouselContextValue {
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollToIndex: (index: number) => void;
  selectedIndex: number;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  orientation: CarouselOrientation;
  isRtl: boolean;
  refresh: () => void;
  totalSlides: number;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  slidesPerView: 1 | 2 | 3 | 4;
  gap: number;
  imageFit: CarouselImageFit;
  imageBackground: string;
  layout: CarouselLayout;
  scaleOptions?: CarouselScaleOptions;
  dragHandlers: {
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
  };
  /** همگام‌سازی با بندانگشتی‌ها: اجازه اسکرول به index داده شده */
  syncToIndex?: (index: number, source?: "main" | "thumb") => void;
}

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  children?: React.ReactNode;
  items?: CarouselSlideItem[];
  renderItem?: (item: CarouselSlideItem, index: number) => React.ReactNode;

  orientation?: CarouselOrientation;
  dir?: "rtl" | "ltr";
  slidesPerView?: 1 | 2 | 3 | 4;
  gap?: number;
  ariaLabel?: string;
  showButtons?: boolean;
  buttonsPosition?: CarouselButtonPosition;
  buttonsVariant?: ButtonProps["variant"];
  buttonsSize?: ButtonProps["size"];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  pauseOnHover?: boolean;
  loop?: boolean;

  showDots?: boolean;
  dotsPosition?: CarouselDotsPosition;
  /** واریانت رنگی دات‌ها هماهنگ با ButtonVariants */
  dotsVariant?: CarouselDotVariantsProps["variant"];

  showCounter?: boolean;
  counterPosition?: CarouselCounterPosition;

  imageFit?: CarouselImageFit;
  imageBackground?: string;

  /** layout کلی: default ، thumbnail یا scale */
  layout?: CarouselLayout;
  /** تنظیمات نوار بندانگشتی‌ها وقتی layout=thumbnail */
  thumbnailOptions?: CarouselThumbnailOptions;
  /** تنظیمات مقیاس وقتی layout=scale */
  scaleOptions?: CarouselScaleOptions;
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
  autoDisable?: boolean;
}

export interface CarouselDotsProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CarouselDotVariantsProps {
  dotClassName?: string;
  activeDotClassName?: string;
}

export interface CarouselCounterProps extends React.HTMLAttributes<HTMLDivElement> {
  formatText?: (current: number, total: number) => React.ReactNode;
}

export interface UseCarouselControlsProps {
  props: CarouselProps;
  isVertical: boolean;
  isRtl?: boolean;
}

export interface CarouselDefaultSlideProps {
  item: CarouselSlideItem;
  index: number;
  isVertical: boolean;
}

export interface UseCarouselEngineProps {
  orientation: CarouselOrientation;
  dir?: "rtl" | "ltr";
  slidesPerView: 1 | 2 | 3 | 4;
  gap: number;
  autoPlay: boolean;
  autoPlayInterval: number;
  pauseOnHover: boolean;
  loop: boolean;
  items?: CarouselSlideItem[];
}
