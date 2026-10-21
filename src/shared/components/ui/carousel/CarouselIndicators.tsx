"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { useCarousel } from "./carousel.context";
import type { CarouselDotsProps, CarouselCounterProps } from "./carousel.types";

/**
 * نشانگرهای نقطه‌ای اسلایدها با امکان کلیک و انتخاب مستقیم اسلاید
 */
export const CarouselDots = React.forwardRef<HTMLDivElement, CarouselDotsProps>(
  ({ className, dotClassName, activeDotClassName, ...props }, ref) => {
    const { totalSlides, selectedIndex, scrollToIndex, orientation } = useCarousel();
    const isVertical = orientation === "vertical";

    if (totalSlides <= 1) return null;

    return (
      <div
        ref={ref}
        role="tablist"
        aria-label="اسلایدهای کاروسل"
        className={cn(
          "flex items-center justify-center gap-1.5 z-10",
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
              aria-selected={isActive}
              aria-label={`رفتن به اسلاید ${index + 1}`}
              onClick={() => scrollToIndex(index)}
              className={cn(
                "rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 cursor-pointer",
                isVertical
                  ? isActive
                    ? "h-5 w-2 bg-primary"
                    : "h-2 w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  : isActive
                    ? "w-5 h-2 bg-primary"
                    : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50",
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
          "inline-flex items-center justify-center rounded-full bg-background/80 backdrop-blur-xs px-2.5 py-1 text-xs font-medium text-foreground border border-border shadow-xs tabular-nums select-none z-10",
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
