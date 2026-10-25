"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import { useCarousel } from "./carousel.context";
import type { CarouselButtonProps } from "./carousel.types";

/**
 * دکمه اسکرول به اسلاید قبلی با پشتیبانی خودکار از جهت عمودی/افقی و RTL
 */
export const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  (
    {
      className,
      variant = "secondary",
      size = "sm",
      autoDisable = true,
      shape = "circle",
      ...props
    },
    ref
  ) => {
    const { orientation, scrollPrev, canScrollPrev, isRtl } = useCarousel();
    const isVertical = orientation === "vertical";

    const Icon = isVertical ? ChevronUp : isRtl ? ChevronRight : ChevronLeft;

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        shape={shape}
        iconOnly
        disabled={autoDisable ? !canScrollPrev : false}
        onClick={scrollPrev}
        aria-label="اسلاید قبلی"
        className={cn("shrink-0 shadow-sm transition-opacity duration-200", className)}
        {...props}
      >
        <Icon className="size-4" />
      </Button>
    );
  }
);
CarouselPrevious.displayName = "CarouselPrevious";

/**
 * دکمه اسکرول به اسلاید بعدی با پشتیبانی خودکار از جهت عمودی/افقی و RTL
 */
export const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  (
    {
      className,
      variant = "secondary",
      size = "sm",
      autoDisable = true,
      shape = "circle",
      ...props
    },
    ref
  ) => {
    const { orientation, scrollNext, canScrollNext, isRtl } = useCarousel();
    const isVertical = orientation === "vertical";

    const Icon = isVertical ? ChevronDown : isRtl ? ChevronLeft : ChevronRight;

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        shape={shape}
        iconOnly
        disabled={autoDisable ? !canScrollNext : false}
        onClick={scrollNext}
        aria-label="اسلاید بعدی"
        className={cn("shrink-0 shadow-sm transition-opacity duration-200", className)}
        {...props}
      >
        <Icon className="size-4" />
      </Button>
    );
  }
);
CarouselNext.displayName = "CarouselNext";
