"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { CarouselPrevious, CarouselNext } from "./CarouselButtons";
import { CarouselDots, CarouselCounter } from "./CarouselIndicators";
import type { UseCarouselControlsProps } from "./carousel.types";

export function useCarouselControls({ props, isVertical }: UseCarouselControlsProps) {
  const {
    showButtons,
    buttonsPosition = "inside",
    buttonsVariant = "secondary",
    buttonsSize = "sm",
    showDots,
    dotsPosition = "inside",
    dotsVariant = "primary",
    showCounter,
    counterPosition = "top-end",
  } = props;

  const buttonProps = React.useMemo(
    () => ({ variant: buttonsVariant, size: buttonsSize }),
    [buttonsVariant, buttonsSize]
  );

  const isBothTop = Boolean(
    showButtons && buttonsPosition === "top" && showDots && dotsPosition === "top"
  );
  const isBothBottom = Boolean(
    showButtons &&
      buttonsPosition === "bottom" &&
      showDots &&
      (dotsPosition === "bottom" || dotsPosition === "outside")
  );

  const renderTopSection = React.useCallback(() => {
    if (isBothTop) {
      return (
        <div className="mb-3 flex items-center justify-center gap-3">
          <CarouselPrevious {...buttonProps} />
          <CarouselDots variant={dotsVariant} />
          <CarouselNext {...buttonProps} />
        </div>
      );
    }
    return (
      <>
        {showButtons && buttonsPosition === "top" && (
          <div className="mb-3 flex items-center justify-end gap-2">
            <CarouselPrevious {...buttonProps} />
            <CarouselNext {...buttonProps} />
          </div>
        )}
        {showDots && dotsPosition === "top" && (
          <div className="mb-3 flex justify-center">
            <CarouselDots variant={dotsVariant} />
          </div>
        )}
      </>
    );
  }, [buttonProps, buttonsPosition, dotsPosition, dotsVariant, isBothTop, showButtons, showDots]);

  const renderBottomSection = React.useCallback(() => {
    if (isBothBottom) {
      return (
        <div className="mt-3 flex items-center justify-center gap-3">
          <CarouselPrevious {...buttonProps} />
          <CarouselDots variant={dotsVariant} />
          <CarouselNext {...buttonProps} />
        </div>
      );
    }
    return (
      <>
        {showDots && (dotsPosition === "outside" || dotsPosition === "bottom") && (
          <div className={cn("flex justify-center", isVertical ? "ms-3 items-center" : "mt-3")}>
            <CarouselDots variant={dotsVariant} />
          </div>
        )}
        {showButtons && buttonsPosition === "bottom" && (
          <div className="mt-3 flex items-center justify-center gap-2">
            <CarouselPrevious {...buttonProps} />
            <CarouselNext {...buttonProps} />
          </div>
        )}
      </>
    );
  }, [buttonProps, buttonsPosition, dotsPosition, dotsVariant, isBothBottom, isVertical, showButtons, showDots]);

  const renderFloatingElements = React.useCallback(() => {
    return (
      <>
        {/* دکمه‌های ناوبری در حالت داخل یا حاشیه بیرونی */}
        {showButtons && (buttonsPosition === "inside" || buttonsPosition === "outside") && (
          <>
            <div
              className={cn(
                "pointer-events-none absolute z-10 flex",
                buttonsPosition === "inside"
                  ? isVertical
                    ? "inset-x-0 top-3 justify-center"
                    : "inset-y-0 inset-s-3 items-center"
                  : isVertical
                    ? "top-1 inset-x-0 justify-center"
                    : "inset-s-1 inset-y-0 items-center"
              )}
            >
              <CarouselPrevious
                {...buttonProps}
                className={cn("pointer-events-auto", buttonsPosition === "inside" && "backdrop-blur-xs")}
              />
            </div>
            <div
              className={cn(
                "pointer-events-none absolute z-10 flex",
                buttonsPosition === "inside"
                  ? isVertical
                    ? "inset-x-0 bottom-3 justify-center"
                    : "inset-y-0 inset-e-3 items-center"
                  : isVertical
                    ? "bottom-1 inset-x-0 justify-center"
                    : "inset-e-1 inset-y-0 items-center"
              )}
            >
              <CarouselNext
                {...buttonProps}
                className={cn("pointer-events-auto", buttonsPosition === "inside" && "backdrop-blur-xs")}
              />
            </div>
          </>
        )}

        {/* نشانگر دات داخل */}
        {showDots && dotsPosition === "inside" && (
          <div
            className={cn(
              "pointer-events-none absolute z-10 flex",
              isVertical ? "inset-y-0 inset-e-3 items-center" : "inset-x-0 bottom-3 justify-center"
            )}
          >
            <CarouselDots
              variant={dotsVariant}
              className="pointer-events-auto rounded-full bg-background/50 p-1.5 backdrop-blur-xs"
            />
          </div>
        )}

        {/* شمارنده */}
        {showCounter && (
          <div
            className={cn(
              "pointer-events-none absolute z-10",
              {
                "top-start": "top-3 inset-s-3",
                "top-end": "top-3 inset-e-3",
                "bottom-start": "bottom-3 inset-s-3",
                "bottom-end": "bottom-3 inset-e-3",
                "bottom-center": "bottom-3 inset-x-0 mx-auto w-fit",
              }[counterPosition]
            )}
          >
            <CarouselCounter className="pointer-events-auto shadow-sm" />
          </div>
        )}
      </>
    );
  }, [
    buttonProps,
    buttonsPosition,
    counterPosition,
    dotsPosition,
    dotsVariant,
    isVertical,
    showButtons,
    showCounter,
    showDots,
  ]);

  return {
    renderTopSection,
    renderBottomSection,
    renderFloatingElements,
  };
}
