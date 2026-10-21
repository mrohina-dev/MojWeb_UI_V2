"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { UseCarouselEngineProps } from "./carousel.types";

/** تعیین جهت موثر بر اساس جهت سند یا پراپ ورودی */
export function getEffectiveDir(dirProp?: "rtl" | "ltr"): boolean {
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

export function useCarouselEngine({
    orientation,
    dir,
    slidesPerView,
    gap,
    autoPlay,
    autoPlayInterval,
    pauseOnHover,
    loop,
}: UseCarouselEngineProps) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const isRtl = useMemo(() => getEffectiveDir(dir), [dir]);

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [snapCount, setSnapCount] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // متغیرهای درگ با ماوس
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const startYRef = useRef(0);
    const scrollLeftRef = useRef(0);
    const scrollTopRef = useRef(0);

    const getSlides = useCallback((): HTMLElement[] => {
        const el = viewportRef.current;
        if (!el) return [];
        return Array.from(el.querySelectorAll<HTMLElement>("[data-carousel-slide]"));
    }, []);

    const getScrollStep = useCallback((): number => {
        const el = viewportRef.current;
        const slides = getSlides();
        if (!el || slides.length === 0) return 0;
        const first = slides[0];

        return orientation === "horizontal"
            ? first.offsetWidth + gap
            : first.offsetHeight + gap;
    }, [gap, getSlides, orientation]);

    const updateState = useCallback(() => {
        const el = viewportRef.current;
        const slides = getSlides();
        if (!el || slides.length === 0) return;

        const maxIndex = Math.max(0, slides.length - slidesPerView);
        setSnapCount(maxIndex + 1);

        const step = getScrollStep();
        const isVertical = orientation === "vertical";
        const currentScroll = isVertical ? el.scrollTop : el.scrollLeft;
        const maxScroll = isVertical
            ? el.scrollHeight - el.clientHeight
            : el.scrollWidth - el.clientWidth;

        let index = 0;
        if (step > 0) {
            index = Math.min(
                maxIndex,
                Math.max(0, Math.round(Math.abs(currentScroll) / step))
            );
        }

        if (Math.abs(currentScroll) >= maxScroll - 2) {
            index = maxIndex;
        }

        setSelectedIndex(index);

        if (loop) {
            setCanScrollPrev(true);
            setCanScrollNext(true);
        } else {
            setCanScrollPrev(currentScroll < -1 || currentScroll > 1);
            setCanScrollNext(
                Math.abs(currentScroll) < maxScroll - 1 && index < maxIndex
            );
        }
    }, [getScrollStep, getSlides, loop, orientation, slidesPerView]);

    const scrollToIndex = useCallback(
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

    const scrollPrev = useCallback(() => {
        scrollToIndex(selectedIndex - 1);
    }, [scrollToIndex, selectedIndex]);

    const scrollNext = useCallback(() => {
        scrollToIndex(selectedIndex + 1);
    }, [scrollToIndex, selectedIndex]);

    // رویدادهای درگ ماوس
    const handleMouseDown = useCallback(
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

    // چرخش خودکار (AutoPlay)
    useEffect(() => {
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

    // لیسنرهای اسکرول و تغییر سایز
    useEffect(() => {
        const el = viewportRef.current;
        if (!el) return;
        updateState();

        const onScroll = () => {
            if (typeof window !== "undefined") {
                window.requestAnimationFrame(updateState);
            } else {
                updateState();
            }
        };

        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
    }, [updateState]);

    useEffect(() => {
        const el = viewportRef.current;
        if (!el || typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(() => updateState());
        observer.observe(el);
        return () => observer.disconnect();
    }, [updateState]);

    // کنترل ناوبری با کلیدهای جهت‌نما
    const handleKeyDown = useCallback(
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

    return {
        viewportRef,
        isRtl,
        selectedIndex,
        canScrollPrev,
        canScrollNext,
        snapCount,
        scrollPrev,
        scrollNext,
        scrollToIndex,
        refresh: updateState,
        dragHandlers: useMemo(() => ({ onMouseDown: handleMouseDown }), [handleMouseDown]),
        handleKeyDown,
        containerHoverHandlers: useMemo(
            () => ({
                onMouseEnter: () => pauseOnHover && setIsPaused(true),
                onMouseLeave: () => pauseOnHover && setIsPaused(false),
            }),
            [pauseOnHover]
        ),
    };
}
