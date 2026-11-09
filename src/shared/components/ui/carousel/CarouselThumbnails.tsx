"use client";

import { useEffect, useRef, type FC, type HTMLAttributes } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import Button from "@/shared/components/ui/button";
import { useCarousel } from "./carousel.context";
import type { CarouselSlideItem, CarouselThumbnailOptions } from "./carousel.types";

interface CarouselThumbnailsProps extends HTMLAttributes<HTMLDivElement> {
  items: CarouselSlideItem[];
  options?: CarouselThumbnailOptions;
}

const DEFAULT_THUMBNAIL_OPTIONS: Required<
  Omit<
    CarouselThumbnailOptions,
    "containerClassName" | "itemClassName" | "activeItemClassName"
  >
> = {
  position: "bottom",
  height: 80,
  itemWidth: 80,
  itemHeight: 56,
  gap: 10,
  radiusClassName: "rounded-xl",
  showButtons: false,
};

export const CarouselThumbnails: FC<CarouselThumbnailsProps> = ({
  items,
  options,
  className,
  ...props
}) => {
  const { selectedIndex, scrollToIndex, isRtl } = useCarousel();

  const mergedOptions = { ...DEFAULT_THUMBNAIL_OPTIONS, ...options };
  const {
    height,
    itemWidth,
    itemHeight,
    gap,
    position,
    radiusClassName,
    containerClassName,
    itemClassName,
    activeItemClassName,
    showButtons,
  } = mergedOptions;

  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isFirstRender = useRef(true);

  // اسکرول هوشمند برای در مرکز قرار دادن تامبنیل اکتیو
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = listRef.current;
    const active = itemRefs.current[selectedIndex];

    if (!container || !active) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const currentScroll = container.scrollLeft;
    const offsetFromCenter =
      activeRect.left +
      activeRect.width / 2 -
      (containerRect.left + containerRect.width / 2);

    container.scrollTo({
      left: currentScroll + offsetFromCenter,
      behavior: "smooth",
    });
  }, [selectedIndex]);

  // اسکرول دستی نوار تامبنیل با دکمه‌های ناوبری
  const handleScrollThumbnails = (direction: "prev" | "next") => {
    const container = listRef.current;
    if (!container) return;

    const scrollAmount = (itemWidth + gap) * 2;
    const factor = direction === "next" ? 1 : -1;
    const rtlMultiplier = isRtl ? -1 : 1;

    container.scrollBy({
      left: scrollAmount * factor * rtlMultiplier,
      behavior: "smooth",
    });
  };

  const dir = isRtl ? "rtl" : "ltr";

  return (
    <div
      className={cn(
        "relative w-full select-none",
        position === "bottom" ? "mt-3" : "mb-3",
        className
      )}
      dir={dir}
      {...props}
    >
      <div className="flex items-center gap-1.5">
        {/* دکمه ناوبری قبلی نوار بندانگشتی */}
        {showButtons && (
          <Button
            type="button"
            variant="secondary"
            size="xs"
            iconOnly
            shape="square"
            onClick={() => handleScrollThumbnails("prev")}
            className="shrink-0"
            aria-label="اسکرول بندانگشتی قبلی"
          >
            {isRtl ? <ChevronRight /> : <ChevronLeft />}
          </Button>
        )}

        {/* لیست اسکرول‌پذیر تصاویر بندانگشتی */}
        <div
          ref={listRef}
          className={cn(
            "relative w-full overflow-x-auto overflow-y-hidden scroll-smooth p-1",
            "scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            containerClassName
          )}
          style={{ height }}
        >
          <div
            className="flex items-center"
            style={{ gap: `${gap}px`, paddingInline: "4px" }}
          >
            {items.map((it, idx) => {
              const isActive = idx === selectedIndex;
              const label =
                it.alt ||
                (typeof it.title === "string" ? it.title : `thumbnail-${idx + 1}`);

              return (
                <Button
                  key={it.id ?? idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  variant="ghost"
                  tabIndex={0}
                  aria-label={`رفتن به اسلاید ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => scrollToIndex(idx)}
                  className={cn(
                    "relative shrink-0 overflow-hidden p-0! transition-all duration-200",
                    radiusClassName,
                    isActive
                      ? "opacity-100 shadow-md ring-2 ring-primary ring-offset-2 ring-offset-background"
                      : "opacity-60 hover:opacity-100 ring-1 ring-border/80 hover:ring-foreground/40",
                    itemClassName,
                    isActive && activeItemClassName
                  )}
                  style={{ width: itemWidth, height: itemHeight }}
                  title={typeof label === "string" ? label : undefined}
                >
                  {it.url ? (
                    <img
                      src={it.url}
                      alt={typeof label === "string" ? label : ""}
                      className={cn(
                        "h-full w-full object-cover pointer-events-none select-none",
                        radiusClassName
                      )}
                      draggable={false}
                    />
                  ) : (
                    <div
                      className={cn(
                        "grid h-full w-full place-items-center text-xs font-medium text-muted-foreground bg-muted",
                        radiusClassName
                      )}
                    >
                      {typeof it.title === "string" ? it.title : idx + 1}
                    </div>
                  )}
                </Button>
              );
            })}
          </div>
        </div>

        {/* دکمه ناوبری بعدی نوار بندانگشتی */}
        {showButtons && (
          <Button
            type="button"
            variant="secondary"
            size="xs"
            iconOnly
            shape="square"
            onClick={() => handleScrollThumbnails("next")}
            className="shrink-0"
            aria-label="اسکرول بندانگشتی بعدی"
          >
            {isRtl ? <ChevronLeft /> : <ChevronRight />}
          </Button>
        )}
      </div>
    </div>
  );
};
