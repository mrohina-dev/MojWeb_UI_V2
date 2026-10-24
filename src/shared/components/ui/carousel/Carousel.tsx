"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { carouselVariants } from "./carousel.variants";
import { CarouselContext, useCarousel } from "./carousel.context";
import { useCarouselEngine } from "./carousel.engine";
import { CarouselDefaultSlide } from "./CarouselDefaultSlide";
import { useCarouselControls } from "./CarouselControls";
import { CarouselImage } from "./CarouselImage";
import type {
  CarouselProps,
  CarouselContextValue,
  CarouselContentProps,
  CarouselItemProps,
  CarouselOrientation,
} from "./carousel.types";

export { CarouselImage };

/** محاسبه استایل پایه هر اسلاید با کسر سهم Gap */
function getSlideStyle(
  orientation: CarouselOrientation,
  slidesPerView: 1 | 2 | 3 | 4,
  gap: number,
  customStyle?: React.CSSProperties
): React.CSSProperties {
  const isVertical = orientation === "vertical";
  const gapDeduction = ((slidesPerView - 1) * gap) / slidesPerView;
  const slideBasis =
    slidesPerView === 1 ? "100%" : `calc(${100 / slidesPerView}% - ${gapDeduction}px)`;

  return {
    flex: `0 0 ${slideBasis}`,
    ...(isVertical
      ? { height: slideBasis, maxHeight: slideBasis, minHeight: 0, width: "100%" }
      : { width: slideBasis, maxWidth: slideBasis, minWidth: 0 }),
    ...customStyle,
  };
}

export const CarouselContent = React.forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, children, ...props }, ref) => {
    const { viewportRef, orientation, isRtl, gap, slidesPerView, dragHandlers } = useCarousel();
    const isVertical = orientation === "vertical";

    React.useImperativeHandle(ref, () => viewportRef.current as HTMLDivElement);

    return (
      <div className="relative h-full w-full overflow-hidden">
        <div
          ref={viewportRef}
          dir={isRtl ? "rtl" : "ltr"}
          {...dragHandlers}
          className={cn(
            "flex outline-none cursor-grab active:cursor-grabbing select-none",
            "scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            isVertical
              ? "h-full w-full flex-col overflow-x-hidden overflow-y-auto snap-y snap-mandatory scroll-smooth"
              : "w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth",
            className
          )}
          style={{ gap: `${gap}px` }}
          {...props}
        >
          {React.Children.map(children, (child) => {
            if (!React.isValidElement(child)) return null;

            if ((child.type as { displayName?: string })?.displayName === "CarouselItem") {
              return child;
            }

            return (
              <div
                data-carousel-slide
                className={cn("shrink-0 snap-start overflow-hidden", isVertical ? "w-full min-h-0" : "h-full min-w-0")}
                style={getSlideStyle(orientation, slidesPerView, gap)}
              >
                {child}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = React.forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, style, children, ...props }, ref) => {
    const { orientation, slidesPerView, gap } = useCarousel();
    const isVertical = orientation === "vertical";

    return (
      <div
        ref={ref}
        data-carousel-slide
        className={cn("shrink-0 snap-start overflow-hidden", isVertical ? "w-full min-h-0" : "h-full min-w-0", className)}
        style={getSlideStyle(orientation, slidesPerView, gap, style)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CarouselItem.displayName = "CarouselItem";

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>((props, ref) => {
  const {
    children,
    items,
    renderItem,
    orientation = "horizontal",
    dir,
    slidesPerView = 1,
    gap = 16,
    ariaLabel = "Carousel",
    showButtons = false,
    buttonsPosition = "inside",
    autoPlay = false,
    autoPlayInterval = 3000,
    pauseOnHover = true,
    loop = false,
    imageFit = "cover",
    imageBackground = "bg-muted/40",
    className,
    ...restProps
  } = props;

  const isVertical = orientation === "vertical";
  const engine = useCarouselEngine({
    orientation,
    dir,
    slidesPerView,
    gap,
    autoPlay,
    autoPlayInterval,
    pauseOnHover,
    loop,
    items,
  });

  const controls = useCarouselControls({
    props,
    isVertical,
    isRtl: engine.isRtl,
  });

  const contextValue = React.useMemo<CarouselContextValue>(
    () => ({
      scrollPrev: engine.scrollPrev,
      scrollNext: engine.scrollNext,
      scrollToIndex: engine.scrollToIndex,
      selectedIndex: engine.selectedIndex,
      canScrollPrev: engine.canScrollPrev,
      canScrollNext: engine.canScrollNext,
      orientation,
      isRtl: engine.isRtl,
      refresh: engine.refresh,
      totalSlides: engine.snapCount,
      viewportRef: engine.viewportRef,
      slidesPerView,
      gap,
      imageFit,
      imageBackground,
      dragHandlers: engine.dragHandlers,
    }),
    [engine, orientation, slidesPerView, gap, imageFit, imageBackground]
  );

  const hasCustomContent = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && (child.type as { displayName?: string })?.displayName === "CarouselContent"
  );

  const contentNodes = React.useMemo(() => {
    if (items && items.length > 0) {
      return items.map((item, index) => (
        <React.Fragment key={item.id ?? index}>
          {renderItem ? renderItem(item, index) : <CarouselDefaultSlide item={item} index={index} isVertical={isVertical} />}
        </React.Fragment>
      ));
    }
    return children;
  }, [children, items, renderItem, isVertical]);

  return (
    <CarouselContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={engine.handleKeyDown}
        {...engine.containerHoverHandlers}
        className={cn(carouselVariants({ orientation }), isVertical && "h-80", className)}
        {...restProps}
      >
        {controls.renderTopSection()}

        {hasCustomContent ? (
          children
        ) : (
          <div className={cn("relative h-full w-full", showButtons && buttonsPosition === "outside" && (isVertical ? "py-11" : "px-11"))}>
            {controls.renderFloatingElements()}
            <CarouselContent>{contentNodes}</CarouselContent>
          </div>
        )}

        {controls.renderBottomSection()}
      </div>
    </CarouselContext.Provider>
  );
});

Carousel.displayName = "Carousel";

export default Carousel;
