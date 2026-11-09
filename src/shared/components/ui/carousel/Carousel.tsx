"use client";

import { Children, cloneElement, forwardRef, Fragment, isValidElement, useContext, useImperativeHandle, useMemo, type CSSProperties, type ReactElement } from "react";
import { cn } from "@/shared/lib/utils";
import { carouselVariants } from "./carousel.variants";
import { CarouselContext } from "./carousel.context";
import { useCarouselEngine } from "./carousel.engine";
import { CarouselDefaultSlide } from "./CarouselDefaultSlide";
import { useCarouselControls } from "./CarouselControls";
import { CarouselImage } from "./CarouselImage";
import { CarouselThumbnails } from "./CarouselThumbnails";
import type {
  CarouselProps,
  CarouselContextValue,
  CarouselContentProps,
  CarouselItemProps,
  CarouselOrientation,
  CarouselLayout,
} from "./carousel.types";

export { CarouselImage };

const DEFAULT_SCALE_SLIDE_WIDTH = 70; // 70% عرض viewport برای اسلاید مرکزی
const DEFAULT_INACTIVE_SCALE = 0.85; // اسکیل آیتم‌های جانبی
const DEFAULT_INACTIVE_OPACITY = 0.5; // شفافیت آیتم‌های جانبی

/** محاسبه استایل پایه هر اسلاید با کسر سهم Gap */
function getSlideStyle(
  orientation: CarouselOrientation,
  slidesPerView: 1 | 2 | 3 | 4,
  gap: number,
  layout: CarouselLayout = "default",
  slideWidthPercent = DEFAULT_SCALE_SLIDE_WIDTH,
  customStyle?: CSSProperties
): CSSProperties {
  const isVertical = orientation === "vertical";

  if (layout === "scale") {
    const basis = `${slideWidthPercent}%`;
    return {
      flex: `0 0 ${basis}`,
      ...(isVertical
        ? { height: basis, maxHeight: basis, minHeight: 0, width: "100%" }
        : { width: basis, maxWidth: basis, minWidth: 0 }),
      ...customStyle,
    };
  }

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

export const CarouselContent = forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, children, ...props }, ref) => {
    const {
      viewportRef,
      orientation,
      isRtl,
      gap,
      slidesPerView,
      dragHandlers,
      layout,
      scaleOptions,
      selectedIndex,
    } = useContext(CarouselContext)!;
    const isVertical = orientation === "vertical";

    useImperativeHandle(ref, () => viewportRef.current as HTMLDivElement);

    const isScale = layout === "scale";
    const slideWidthPercent = scaleOptions?.slideWidthPercent ?? DEFAULT_SCALE_SLIDE_WIDTH;
    const inactiveScale = scaleOptions?.inactiveScale ?? DEFAULT_INACTIVE_SCALE;
    const inactiveOpacity = scaleOptions?.inactiveOpacity ?? DEFAULT_INACTIVE_OPACITY;

    // پدینگ دوطرفه برای در مرکز قرار گرفتن دقیق اسلاید اول و آخر در حالت Scale
    const sidePadding = isScale ? `${(100 - slideWidthPercent) / 2}%` : undefined;

    return (
      <div className="relative h-full w-full overflow-hidden">
        <div
          ref={viewportRef}
          dir={isRtl ? "rtl" : "ltr"}
          {...dragHandlers}
          className={cn(
            "flex outline-none cursor-grab active:cursor-grabbing select-none",
            "scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            isScale ? "snap-x snap-mandatory scroll-smooth" : "",
            isVertical
              ? "h-full w-full flex-col overflow-x-hidden overflow-y-auto snap-y snap-mandatory scroll-smooth"
              : "w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth",
            className
          )}
          style={{
            gap: `${gap}px`,
            ...(isScale && !isVertical
              ? { paddingInlineStart: sidePadding, paddingInlineEnd: sidePadding }
              : {}),
            ...(isScale && isVertical
              ? { paddingTop: sidePadding, paddingBottom: sidePadding }
              : {}),
          }}
          {...props}
        >
          {Children.map(children, (child, idx) => {
            if (!isValidElement(child)) return null;

            const isCustomItem =
              (child.type as { displayName?: string })?.displayName === "CarouselItem";

            const isActive = isScale ? idx === selectedIndex : true;
            const scaleTransform = isScale
              ? isActive
                ? "scale(1)"
                : `scale(${inactiveScale})`
              : undefined;
            const opacityStyle = isScale
              ? isActive
                ? 1
                : inactiveOpacity
              : undefined;

            if (isCustomItem) {
              return cloneElement(child as ReactElement<CarouselItemProps>, {
                style: {
                  ...getSlideStyle(orientation, slidesPerView, gap, layout, slideWidthPercent),
                  transform: scaleTransform,
                  opacity: opacityStyle,
                  transition: "transform 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms ease",
                  transformOrigin: "center center",
                  ...((child.props as CarouselItemProps).style || {}),
                },
              });
            }

            return (
              <div
                data-carousel-slide
                className={cn(
                  "shrink-0 snap-center overflow-hidden transition-all duration-350 ease-out",
                  isVertical ? "w-full min-h-0" : "h-full min-w-0"
                )}
                style={{
                  ...getSlideStyle(orientation, slidesPerView, gap, layout, slideWidthPercent),
                  transform: scaleTransform,
                  opacity: opacityStyle,
                  transformOrigin: "center center",
                }}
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

export const CarouselItem = forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, style, children, ...props }, ref) => {
    const { orientation, slidesPerView, gap, layout, scaleOptions } =
      useContext(CarouselContext)!;
    const isVertical = orientation === "vertical";
    const slideWidthPercent = scaleOptions?.slideWidthPercent ?? DEFAULT_SCALE_SLIDE_WIDTH;

    return (
      <div
        ref={ref}
        data-carousel-slide
        className={cn(
          "shrink-0 snap-center overflow-hidden",
          isVertical ? "w-full min-h-0" : "h-full min-w-0",
          className
        )}
        style={getSlideStyle(
          orientation,
          slidesPerView,
          gap,
          layout,
          slideWidthPercent,
          style
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CarouselItem.displayName = "CarouselItem";

const Carousel = forwardRef<HTMLDivElement, CarouselProps>((props, ref) => {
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
    buttonsVariant = "secondary",
    buttonsSize = "sm",
    autoPlay = false,
    autoPlayInterval = 3000,
    pauseOnHover = true,
    loop = false,
    imageFit = "cover",
    imageBackground = "bg-muted/40",
    layout = "default",
    thumbnailOptions,
    scaleOptions,
    className,
    ...restProps
  } = props;

  const isVertical = orientation === "vertical";
  // در حالت‌های thumbnail و scale همیشه اسلاید اصلی تک‌تایی است
  const slidesPerViewEffective: 1 | 2 | 3 | 4 =
    layout === "thumbnail" || layout === "scale" ? 1 : slidesPerView;

  const engine = useCarouselEngine({
    orientation,
    dir,
    slidesPerView: slidesPerViewEffective,
    gap,
    autoPlay,
    autoPlayInterval,
    pauseOnHover,
    loop,
    items,
  });

  const controls = useCarouselControls({
    props: {
      ...props,
      slidesPerView: slidesPerViewEffective,
      showButtons,
      buttonsPosition,
      buttonsVariant,
      buttonsSize,
    },
    isVertical,
    isRtl: engine.isRtl,
  });

  const contextValue = useMemo<CarouselContextValue>(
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
      slidesPerView: slidesPerViewEffective,
      gap,
      imageFit,
      imageBackground,
      layout,
      scaleOptions,
      dragHandlers: engine.dragHandlers,
      syncToIndex: (i) => engine.scrollToIndex(i),
    }),
    [
      engine,
      orientation,
      slidesPerViewEffective,
      gap,
      imageFit,
      imageBackground,
      layout,
      scaleOptions,
    ]
  );

  const hasCustomContent = Children.toArray(children).some(
    (child) =>
      isValidElement(child) &&
      (child.type as { displayName?: string })?.displayName === "CarouselContent"
  );

  const contentNodes = useMemo(() => {
    if (items && items.length > 0) {
      return items.map((item, index) => (
        <Fragment key={item.id ?? index}>
          {renderItem ? (
            renderItem(item, index)
          ) : (
            <CarouselDefaultSlide item={item} index={index} isVertical={isVertical} />
          )}
        </Fragment>
      ));
    }
    return children;
  }, [children, items, renderItem, isVertical]);

  const core = (
    <div
      className={cn(
        "relative h-full w-full",
        showButtons &&
          buttonsPosition === "outside" &&
          (isVertical ? "py-11" : "px-11")
      )}
    >
      {controls.renderFloatingElements()}
      <CarouselContent>{contentNodes}</CarouselContent>
    </div>
  );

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
        className={cn(
          carouselVariants({ orientation }),
          isVertical && "h-80",
          className
        )}
        {...restProps}
      >
        {layout === "default" && controls.renderTopSection()}

        {layout === "thumbnail" ? (
          <>
            {thumbnailOptions?.position === "top" && items && items.length > 0 && (
              <CarouselThumbnails items={items} options={thumbnailOptions} />
            )}
            {core}
            {(!thumbnailOptions || thumbnailOptions.position !== "top") &&
              items &&
              items.length > 0 && (
                <CarouselThumbnails items={items} options={thumbnailOptions} />
              )}
          </>
        ) : (
          <>
            {hasCustomContent ? children : core}
            {controls.renderBottomSection()}
          </>
        )}
      </div>
    </CarouselContext.Provider>
  );
});

Carousel.displayName = "Carousel";

export default Carousel;
