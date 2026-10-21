"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { carouselVariants } from "./carousel.variants";
import { CarouselContext, useCarousel } from "./carousel.context";
import { CarouselPrevious, CarouselNext } from "./CarouselButtons";
import { CarouselDots, CarouselCounter } from "./CarouselIndicators";
import type {
  CarouselProps,
  CarouselContextValue,
  CarouselContentProps,
  CarouselItemProps,
  CarouselImageProps,
  CarouselOrientation,
  CarouselSlideItem,
} from "./carousel.types";

/** تعیین جهت فعال بر اساس پراپ یا المان ریشه سند */
function getEffectiveDir(dirProp?: "rtl" | "ltr"): boolean {
  if (dirProp) return dirProp === "rtl";
  if (typeof document !== "undefined") {
    return (
      document.documentElement.dir === "rtl" ||
      document.body?.dir === "rtl" ||
      getComputedStyle(document.documentElement).direction === "rtl"
    );
  }
  return true;
}

/** 
 * محاسبه استایل پایه هر اسلاید با کسر سهم Gap به طور دقیق:
 * calc((100% / N) - ((N - 1) * gap / N))
 */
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

/**
 * کامپوننت تصویر هوشمند کاروسل با پشتیبانی از Aspect Fit و بک‌گراند تطبیقی
 */
export const CarouselImage = React.forwardRef<HTMLImageElement, CarouselImageProps>(
  ({ className, containerClassName, alt = "", ...props }, ref) => {
    const { imageFit, imageBackground } = useCarousel();
    const isContain = imageFit === "contain";

    return (
      <div
        className={cn(
          "relative h-full w-full min-h-0 min-w-0 flex items-center justify-center overflow-hidden",
          isContain ? imageBackground : "bg-transparent",
          containerClassName
        )}
      >
        <img
          ref={ref}
          alt={alt}
          draggable={false}
          className={cn(
            "transition-transform duration-300 pointer-events-none select-none",
            isContain
              ? "max-h-full max-w-full object-contain"
              : "h-full w-full object-cover",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
CarouselImage.displayName = "CarouselImage";

/**
 * کانتینر ویپورت اسلایدها (مخصوص اسکرول و درگ)
 */
export const CarouselContent = React.forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, children, ...props }, ref) => {
    const { viewportRef, orientation, isRtl, gap, slidesPerView, dragHandlers } =
      useCarousel();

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
                className={cn(
                  "shrink-0 snap-start overflow-hidden",
                  isVertical ? "w-full min-h-0" : "h-full min-w-0"
                )}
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

/**
 * هر اسلاید تکی در حالت ترکیب اتمیک
 */
export const CarouselItem = React.forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, style, children, ...props }, ref) => {
    const { orientation, slidesPerView, gap } = useCarousel();
    const isVertical = orientation === "vertical";

    return (
      <div
        ref={ref}
        data-carousel-slide
        className={cn(
          "shrink-0 snap-start overflow-hidden",
          isVertical ? "w-full min-h-0" : "h-full min-w-0",
          className
        )}
        style={getSlideStyle(orientation, slidesPerView, gap, style)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CarouselItem.displayName = "CarouselItem";

/**
 * رندر پیش‌فرض آیتم‌های داده‌محور بر پایه استایل استاندارد
 */
function renderDefaultSlide(item: CarouselSlideItem, index: number, isVertical: boolean) {
  // اگر آیتم رندر اختصاصی داشت
  if (item.render) {
    return item.render(item, index);
  }

  const badgeElement = item.badge ? (
    <div className="absolute top-3 inset-s-3 z-10 pointer-events-none">
      <span className="inline-flex items-center rounded-md bg-background/85 px-2 py-0.5 text-xs font-semibold text-foreground backdrop-blur-xs border border-border shadow-xs">
        {item.badge}
      </span>
    </div>
  ) : null;

  // اگر تصویر داشت
  if (item.url) {
    const slideContent = (
      <div
        className={cn(
          "relative w-full rounded-2xl overflow-hidden border border-border shadow-xs group select-none transition-shadow",
          item.bg,
          isVertical ? "h-full" : "h-64",
          item.href && "cursor-pointer hover:shadow-md"
        )}
      >
        {badgeElement}
        <CarouselImage
          src={item.url}
          alt={item.alt || (typeof item.title === "string" ? item.title : `slide-${index + 1}`)}
        />
        {(item.title || item.description) && (
          <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-background/90 via-transparent to-transparent flex flex-col justify-end p-4">
            {item.title && (
              <span className="text-foreground font-semibold text-sm line-clamp-1">
                {item.title}
              </span>
            )}
            {item.description && (
              <span className="text-muted-foreground text-xs line-clamp-1 mt-0.5">
                {item.description}
              </span>
            )}
          </div>
        )}
      </div>
    );

    if (item.href) {
      return (
        <a
          href={item.href}
          target={item.target}
          rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
          className="block h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
        >
          {slideContent}
        </a>
      );
    }

    return slideContent;
  }

  // اگر تصویر نداشت (حالت متنی یا بک‌گراند رنگی)
  const textSlideContent = (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center rounded-2xl border p-4 text-center select-none shadow-xs transition-shadow",
        isVertical ? "h-full w-full" : "h-40 w-full",
        item.bg ? item.bg : "bg-card border-border text-foreground",
        item.href && "cursor-pointer hover:shadow-md"
      )}
    >
      {badgeElement}
      {item.title && <span className="font-semibold text-sm">{item.title}</span>}
      {item.description && <span className="text-xs opacity-75 mt-1">{item.description}</span>}
    </div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.target}
        rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
        className="block h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
      >
        {textSlideContent}
      </a>
    );
  }

  return textSlideContent;
}

/**
 * کامپوننت والد اصلی Carousel
 */
const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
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
      showDots = false,
      dotsPosition = "inside",
      showCounter = false,
      counterPosition = "top-end",
      imageFit = "cover",
      imageBackground = "bg-muted/40",
      className,
      ...props
    },
    ref
  ) => {
    const viewportRef = React.useRef<HTMLDivElement | null>(null);
    const isRtl = React.useMemo(() => getEffectiveDir(dir), [dir]);

    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);
    const [snapCount, setSnapCount] = React.useState(0);
    const [isPaused, setIsPaused] = React.useState(false);

    // مدیریت درگ روان در سطح پنجره (Window)
    const isDraggingRef = React.useRef(false);
    const startXRef = React.useRef(0);
    const startYRef = React.useRef(0);
    const scrollLeftRef = React.useRef(0);
    const scrollTopRef = React.useRef(0);

    const handleMouseDown = React.useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        const el = viewportRef.current;
        if (!el) return;
        isDraggingRef.current = true;
        startXRef.current = e.pageX - el.offsetLeft;
        startYRef.current = e.pageY - el.offsetTop;
        scrollLeftRef.current = el.scrollLeft;
        scrollTopRef.current = el.scrollTop;

        const handleMouseMoveWindow = (moveEvent: MouseEvent) => {
          if (!isDraggingRef.current || !viewportRef.current) return;
          moveEvent.preventDefault();
          const currentEl = viewportRef.current;
          const x = moveEvent.pageX - currentEl.offsetLeft;
          const y = moveEvent.pageY - currentEl.offsetTop;
          const walkX = (x - startXRef.current) * 1.5;
          const walkY = (y - startYRef.current) * 1.5;

          if (orientation === "horizontal") {
            currentEl.scrollLeft = scrollLeftRef.current - walkX;
          } else {
            currentEl.scrollTop = scrollTopRef.current - walkY;
          }
        };

        const handleMouseUpWindow = () => {
          isDraggingRef.current = false;
          window.removeEventListener("mousemove", handleMouseMoveWindow);
          window.removeEventListener("mouseup", handleMouseUpWindow);
        };

        window.addEventListener("mousemove", handleMouseMoveWindow);
        window.addEventListener("mouseup", handleMouseUpWindow);
      },
      [orientation]
    );

    const getSlides = React.useCallback((): HTMLElement[] => {
      const el = viewportRef.current;
      if (!el) return [];
      return Array.from(el.querySelectorAll<HTMLElement>("[data-carousel-slide]"));
    }, []);

    const getScrollStep = React.useCallback((): number => {
      const el = viewportRef.current;
      const slides = getSlides();
      if (!el || slides.length === 0) return 0;
      const first = slides[0];

      return orientation === "horizontal"
        ? first.offsetWidth + gap
        : first.offsetHeight + gap;
    }, [gap, getSlides, orientation]);

    const updateState = React.useCallback(() => {
      const el = viewportRef.current;
      const slides = getSlides();
      if (!el || slides.length === 0) return;

      const calculatedMaxIndex = Math.max(0, slides.length - slidesPerView);
      const calculatedSnapCount = calculatedMaxIndex + 1;
      setSnapCount(calculatedSnapCount);

      const step = getScrollStep();
      const isVertical = orientation === "vertical";
      const currentScroll = isVertical ? el.scrollTop : el.scrollLeft;
      const maxScroll = isVertical
        ? el.scrollHeight - el.clientHeight
        : el.scrollWidth - el.clientWidth;

      let index = 0;
      if (step > 0) {
        index = Math.min(
          calculatedMaxIndex,
          Math.max(0, Math.round(Math.abs(currentScroll) / step))
        );
      }

      if (Math.abs(currentScroll) >= maxScroll - 2) {
        index = calculatedMaxIndex;
      }

      setSelectedIndex(index);

      if (loop) {
        setCanScrollPrev(true);
        setCanScrollNext(true);
      } else {
        setCanScrollPrev(currentScroll < -1 || currentScroll > 1);
        setCanScrollNext(
          Math.abs(currentScroll) < maxScroll - 1 && index < calculatedMaxIndex
        );
      }
    }, [getScrollStep, getSlides, loop, orientation, slidesPerView]);

    const scrollToIndex = React.useCallback(
      (index: number) => {
        const el = viewportRef.current;
        const slides = getSlides();
        if (!el || slides.length === 0) return;
        const step = getScrollStep();
        const maxIndex = Math.max(0, slides.length - slidesPerView);

        let clamped = index;
        if (loop) {
          if (index > maxIndex) clamped = 0;
          else if (index < 0) clamped = maxIndex;
        } else {
          clamped = Math.min(Math.max(index, 0), maxIndex);
        }

        if (orientation === "vertical") {
          el.scrollTo({ top: clamped * step, behavior: "smooth" });
        } else {
          const offset = isRtl ? -clamped * step : clamped * step;
          el.scrollTo({ left: offset, behavior: "smooth" });
        }
      },
      [getScrollStep, getSlides, isRtl, loop, orientation, slidesPerView]
    );

    const scrollPrev = React.useCallback(() => {
      scrollToIndex(selectedIndex - 1);
    }, [scrollToIndex, selectedIndex]);

    const scrollNext = React.useCallback(() => {
      scrollToIndex(selectedIndex + 1);
    }, [scrollToIndex, selectedIndex]);

    // اسلاید خودکار به همراه توقف در هاور
    React.useEffect(() => {
      if (!autoPlay || isPaused) return;

      const intervalId = setInterval(() => {
        const slides = getSlides();
        if (slides.length === 0) return;

        const maxIndex = Math.max(0, slides.length - slidesPerView);

        setSelectedIndex((prev) => {
          const nextIndex = prev + 1;
          if (nextIndex > maxIndex) {
            if (loop) {
              scrollToIndex(0);
              return 0;
            }
            return prev;
          }
          scrollToIndex(nextIndex);
          return nextIndex;
        });
      }, autoPlayInterval);

      return () => clearInterval(intervalId);
    }, [autoPlay, autoPlayInterval, getSlides, isPaused, loop, scrollToIndex, slidesPerView]);

    const handleScroll = React.useCallback(() => {
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(updateState);
      } else {
        updateState();
      }
    }, [updateState]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        const isVertical = orientation === "vertical";

        if (!isVertical && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
          event.preventDefault();
          const forward = event.key === "ArrowRight";

          if (isRtl) {
            if (forward) {
              scrollNext();
            } else {
              scrollPrev();
            }
          } else {
            if (forward) {
              scrollPrev();
            } else {
              scrollNext();
            }
          }
        } else if (isVertical && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
          event.preventDefault();
          if (event.key === "ArrowDown") {
            scrollNext();
          } else {
            scrollPrev();
          }
        }
      },
      [isRtl, orientation, scrollNext, scrollPrev]
    );

    React.useEffect(() => {
      const el = viewportRef.current;
      if (!el) return;
      updateState();
      el.addEventListener("scroll", handleScroll, { passive: true });
      return () => el.removeEventListener("scroll", handleScroll);
    }, [handleScroll, updateState]);

    React.useEffect(() => {
      const el = viewportRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;

      const observer = new ResizeObserver(() => updateState());
      observer.observe(el);
      return () => observer.disconnect();
    }, [updateState]);

    const dragHandlers = React.useMemo(
      () => ({
        onMouseDown: handleMouseDown,
      }),
      [handleMouseDown]
    );

    const contextValue = React.useMemo<CarouselContextValue>(
      () => ({
        scrollPrev,
        scrollNext,
        scrollToIndex,
        selectedIndex,
        canScrollPrev,
        canScrollNext,
        orientation,
        isRtl,
        refresh: updateState,
        totalSlides: snapCount,
        viewportRef,
        slidesPerView,
        gap,
        imageFit,
        imageBackground,
        dragHandlers,
      }),
      [
        scrollPrev,
        scrollNext,
        scrollToIndex,
        selectedIndex,
        canScrollPrev,
        canScrollNext,
        orientation,
        isRtl,
        updateState,
        snapCount,
        slidesPerView,
        gap,
        imageFit,
        imageBackground,
        dragHandlers,
      ]
    );

    const isVertical = orientation === "vertical";
    const hasCustomContent = React.Children.toArray(children).some(
      (child) =>
        React.isValidElement(child) &&
        (child.type as { displayName?: string })?.displayName === "CarouselContent"
    );

    const buttonProps = { variant: buttonsVariant, size: buttonsSize };

    const isBothBottom =
      showButtons &&
      buttonsPosition === "bottom" &&
      showDots &&
      (dotsPosition === "bottom" || dotsPosition === "outside");

    const isBothTop =
      showButtons && buttonsPosition === "top" && showDots && dotsPosition === "top";

    const isOutside = showButtons && buttonsPosition === "outside";

    const renderButtons = () => {
      if (!showButtons) return null;

      if (buttonsPosition === "inside") {
        return (
          <>
            <div
              className={cn(
                "pointer-events-none absolute z-10 flex",
                isVertical
                  ? "inset-x-0 top-3 justify-center"
                  : "inset-y-0 inset-s-3 items-center"
              )}
            >
              <CarouselPrevious
                {...buttonProps}
                className="pointer-events-auto backdrop-blur-xs"
              />
            </div>
            <div
              className={cn(
                "pointer-events-none absolute z-10 flex",
                isVertical
                  ? "inset-x-0 bottom-3 justify-center"
                  : "inset-y-0 inset-e-3 items-center"
              )}
            >
              <CarouselNext
                {...buttonProps}
                className="pointer-events-auto backdrop-blur-xs"
              />
            </div>
          </>
        );
      }

      if (buttonsPosition === "outside") {
        return (
          <>
            <div
              className={cn(
                "pointer-events-none absolute z-20 flex",
                isVertical
                  ? "top-1 inset-x-0 justify-center"
                  : "inset-s-1 inset-y-0 items-center"
              )}
            >
              <CarouselPrevious {...buttonProps} className="pointer-events-auto" />
            </div>
            <div
              className={cn(
                "pointer-events-none absolute z-20 flex",
                isVertical
                  ? "bottom-1 inset-x-0 justify-center"
                  : "inset-e-1 inset-y-0 items-center"
              )}
            >
              <CarouselNext {...buttonProps} className="pointer-events-auto" />
            </div>
          </>
        );
      }

      if (buttonsPosition === "top" && !isBothTop) {
        return (
          <div className="mb-3 flex items-center justify-end gap-2">
            <CarouselPrevious {...buttonProps} />
            <CarouselNext {...buttonProps} />
          </div>
        );
      }

      if (buttonsPosition === "bottom" && !isBothBottom) {
        return (
          <div className="mt-3 flex items-center justify-center gap-2">
            <CarouselPrevious {...buttonProps} />
            <CarouselNext {...buttonProps} />
          </div>
        );
      }

      return null;
    };

    const renderInsideDots = () => {
      if (!showDots || dotsPosition !== "inside") return null;

      return (
        <div
          className={cn(
            "absolute z-10 pointer-events-none flex",
            isVertical
              ? "inset-y-0 inset-e-3 items-center"
              : "inset-x-0 bottom-3 justify-center"
          )}
        >
          <CarouselDots className="pointer-events-auto bg-background/50 backdrop-blur-xs p-1.5 rounded-full" />
        </div>
      );
    };

    const renderOutsideDots = () => {
      if (!showDots || dotsPosition === "inside") return null;
      if (dotsPosition === "top" && isBothTop) return null;
      if ((dotsPosition === "outside" || dotsPosition === "bottom") && isBothBottom) return null;

      return (
        <div
          className={cn(
            "flex justify-center",
            dotsPosition === "top" ? "mb-3" : isVertical ? "ms-3 items-center" : "mt-3"
          )}
        >
          <CarouselDots />
        </div>
      );
    };

    const renderCounter = () => {
      if (!showCounter) return null;

      const positionClasses: Record<typeof counterPosition, string> = {
        "top-start": "top-3 inset-s-3",
        "top-end": "top-3 inset-e-3",
        "bottom-start": "bottom-3 inset-s-3",
        "bottom-end": "bottom-3 inset-e-3",
        "bottom-center": "bottom-3 inset-x-0 mx-auto w-fit",
      };

      return (
        <div className={cn("absolute pointer-events-none z-10", positionClasses[counterPosition])}>
          <CarouselCounter className="pointer-events-auto shadow-sm" />
        </div>
      );
    };

    // آماده‌سازی محتوای داخلی (اگر items بود یا children)
    const contentNodes = React.useMemo(() => {
      if (items && items.length > 0) {
        return items.map((item, index) => (
          <React.Fragment key={item.id ?? index}>
            {renderItem
              ? renderItem(item, index)
              : renderDefaultSlide(item, index, isVertical)}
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
          onKeyDown={handleKeyDown}
          onMouseEnter={() => pauseOnHover && setIsPaused(true)}
          onMouseLeave={() => pauseOnHover && setIsPaused(false)}
          className={cn(
            carouselVariants({ orientation }),
            isVertical && "h-80",
            className
          )}
          {...props}
        >
          {/* ترکیب بالا */}
          {isBothTop && (
            <div className="mb-3 flex items-center justify-center gap-3">
              <CarouselPrevious {...buttonProps} />
              <CarouselDots />
              <CarouselNext {...buttonProps} />
            </div>
          )}

          {!isBothTop && buttonsPosition === "top" && renderButtons()}
          {!isBothTop && dotsPosition === "top" && renderOutsideDots()}

          {/* محتوا */}
          {hasCustomContent ? (
            children
          ) : (
            <div
              className={cn(
                "relative h-full w-full",
                // ایجاد فضای امن برای دکمه‌های خارج اسلایدر
                isOutside && (isVertical ? "py-11" : "px-11")
              )}
            >
              {(buttonsPosition === "inside" || buttonsPosition === "outside") && renderButtons()}
              {renderInsideDots()}
              {renderCounter()}
              <CarouselContent>{contentNodes}</CarouselContent>
            </div>
          )}

          {/* ترکیب پایین */}
          {isBothBottom && (
            <div className="mt-3 flex items-center justify-center gap-3">
              <CarouselPrevious {...buttonProps} />
              <CarouselDots />
              <CarouselNext {...buttonProps} />
            </div>
          )}

          {!isBothBottom && (dotsPosition === "outside" || dotsPosition === "bottom") && renderOutsideDots()}
          {!isBothBottom && buttonsPosition === "bottom" && renderButtons()}
        </div>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

export default Carousel;
