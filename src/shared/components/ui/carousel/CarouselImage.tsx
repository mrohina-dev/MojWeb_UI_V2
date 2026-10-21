"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { useCarousel } from "./carousel.context";
import type { CarouselImageProps } from "./carousel.types";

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
