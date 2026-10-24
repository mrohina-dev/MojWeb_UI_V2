"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { useCarousel } from "./carousel.context";
import { carouselDotVariants } from "./carousel.variants";
import type { CarouselDotsProps, CarouselCounterProps } from "./carousel.types";

/**
 * نشانگرهای نقطه‌ای اسلایدها با امکان کلیک و انتخاب مستقیم اسلاید
 */
export const CarouselDots = React.forwardRef<HTMLDivElement, CarouselDotsProps>(
  (
    {
      className,
      dotClassName,
      activeDotClassName,
      variant = "primary",
      ...props
    },
    ref
  ) => {
    const { totalSlides, selectedIndex, scrollToIndex, orientation } = useCarousel();
    const isVertical = orientation === "vertical";

    if (totalSlides <= 1) return null;

    return (
      <div
        ref={ref}
        role="tablist"
        aria-label="اسلایدهای کاروسل"
        className={cn(
          "z-10 flex items-center justify-center gap-1.5",
          isVertical ? "flex-col" : "flex-row",
          className
        )}
        {...props}
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = selectedIndex === index;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              data-active={isActive}
              aria-selected={isActive}
              aria-label={`رفتن به اسلاید ${index + 1}`}
              onClick={() => scrollToIndex(index)}
              className={cn(
                carouselDotVariants({ variant }),
                isVertical
                  ? isActive
                    ? "h-5 w-2"
                    : "h-2 w-2"
                  : isActive
                    ? "h-2 w-5"
                    : "h-2 w-2",
                dotClassName,
                isActive && activeDotClassName
              )}
            />
          );
        })}
      </div>
    );
  }
);
CarouselDots.displayName = "CarouselDots";

/**
 * شمارنده عددی اسلایدها (مثلاً 1 / 4)
 */
export const CarouselCounter = React.forwardRef<HTMLDivElement, CarouselCounterProps>(
  ({ className, formatText, ...props }, ref) => {
    const { totalSlides, selectedIndex } = useCarousel();

    if (totalSlides <= 1) return null;

    const current = selectedIndex + 1;

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn(
          "z-10 inline-flex select-none items-center justify-center rounded-full border border-border bg-background/80 px-2.5 py-1 text-xs font-medium tabular-nums text-foreground shadow-xs backdrop-blur-xs",
          className
        )}
        {...props}
      >
        {formatText ? formatText(current, totalSlides) : `${current} / ${totalSlides}`}
      </div>
    );
  }
);
CarouselCounter.displayName = "CarouselCounter";
