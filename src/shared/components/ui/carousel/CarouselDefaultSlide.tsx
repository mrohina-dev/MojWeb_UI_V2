"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { CarouselImage } from "./CarouselImage";
import type { CarouselDefaultSlideProps } from "./carousel.types";

export const CarouselDefaultSlide: React.FC<CarouselDefaultSlideProps> = ({
    item,
    index,
    isVertical,
}) => {
    if (item.render) {
        return <>{item.render(item, index)}</>;
    }

    const badgeElement = item.badge ? (
        <div className="absolute top-3 inset-s-3 z-10 pointer-events-none">
            <span className="inline-flex items-center rounded-md bg-background/85 px-2 py-0.5 text-xs font-semibold text-foreground backdrop-blur-xs border border-border shadow-xs">
                {item.badge}
            </span>
        </div>
    ) : null;

    // اسلاید تصویری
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

    // اسلاید متنی / ساده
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
};
