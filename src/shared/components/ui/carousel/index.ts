// ==========================================
// 1. Root Orchestrator Component
// ==========================================
export { default as Carousel, default } from "./Carousel";

// ==========================================
// 2. Sub-Components
// ==========================================
export { CarouselContent, CarouselItem } from "./Carousel";
export { CarouselPrevious, CarouselNext } from "./CarouselButtons";
export { CarouselDots, CarouselCounter } from "./CarouselIndicators";
export { CarouselImage } from "./CarouselImage";
export { CarouselDefaultSlide } from "./CarouselDefaultSlide";

// ==========================================
// 3. Hooks & Context
// ==========================================
export { CarouselContext, useCarousel } from "./carousel.context";
export { useCarouselEngine, getEffectiveDir } from "./carousel.engine";
export { useCarouselControls } from "./CarouselControls";

// ==========================================
// 4. Variants (CVA)
// ==========================================
export { carouselVariants, type CarouselVariantsProps } from "./carousel.variants";

// ==========================================
// 5. Types
// ==========================================
export type {
  CarouselOrientation,
  CarouselButtonPosition,
  CarouselDotsPosition,
  CarouselCounterPosition,
  CarouselImageFit,
  CarouselSlideItem,
  CarouselContextValue,
  CarouselProps,
  CarouselContentProps,
  CarouselItemProps,
  CarouselImageProps,
  CarouselButtonProps,
  CarouselDotsProps,
  CarouselCounterProps,
  UseCarouselControlsProps,
  CarouselDefaultSlideProps,
  UseCarouselEngineProps,
} from "./carousel.types";
