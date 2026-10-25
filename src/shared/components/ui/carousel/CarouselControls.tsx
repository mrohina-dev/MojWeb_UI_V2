"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { CarouselPrevious, CarouselNext } from "./CarouselButtons";
import { CarouselDots, CarouselCounter } from "./CarouselIndicators";
import type { UseCarouselControlsProps } from "./carousel.types";

export function useCarouselControls({ props, isVertical, isRtl = false }: UseCarouselControlsProps) {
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

  // در LTR دکمه Previous سمت چپ و Next سمت راست است. در RTL دکمه Previous راست و Next چپ است.
  const prevPositionClass = React.useMemo(() => {
    if (isVertical) {
      return buttonsPosition === "inside"
        ? "inset-x-0 top-3 justify-center"
        : "top-1 inset-x-0 justify-center";
    }
    if (isRtl) {
      return buttonsPosition === "inside"
        ? "inset-y-0 right-3 items-center"
        : "right-1 inset-y-0 items-center";
    }
    return buttonsPosition === "inside"
      ? "inset-y-0 left-3 items-center"
      : "left-1 inset-y-0 items-center";
  }, [buttonsPosition, isRtl, isVertical]);

  const nextPositionClass = React.useMemo(() => {
    if (isVertical) {
      return buttonsPosition === "inside"
        ? "inset-x-0 bottom-3 justify-center"
        : "bottom-1 inset-x-0 justify-center";
    }
    if (isRtl) {
      return buttonsPosition === "inside"
        ? "inset-y-0 left-3 items-center"
        : "left-1 inset-y-0 items-center";
    }
    return buttonsPosition === "inside"
      ? "inset-y-0 right-3 items-center"
      : "right-1 inset-y-0 items-center";
  }, [buttonsPosition, isRtl, isVertical]);

  const renderTopSection = React.useCallback(() => {
    if (isBothTop) {
      return (
        <div className="mb-3 flex items-center justify-center gap-3" dir={isRtl ? "rtl" : "ltr"}>
          <CarouselPrevious {...buttonProps} />
          <CarouselDots variant={dotsVariant} />
          <CarouselNext {...buttonProps} />
        </div>
      );
    }
    return (
      <>
        {showButtons && buttonsPosition === "top" && (
          <div
            className={cn(
              "mb-3 flex items-center gap-2",
              isRtl ? "justify-start" : "justify-end"
            )}
            dir={isRtl ? "rtl" : "ltr"}
          >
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
  }, [buttonProps, buttonsPosition, dotsPosition, dotsVariant, isBothTop, isRtl, showButtons, showDots]);

  const renderBottomSection = React.useCallback(() => {
    if (isBothBottom) {
      return (
        <div className="mt-3 flex items-center justify-center gap-3" dir={isRtl ? "rtl" : "ltr"}>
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
          <div className="mt-3 flex items-center justify-center gap-2" dir={isRtl ? "rtl" : "ltr"}>
            <CarouselPrevious {...buttonProps} />
            <CarouselNext {...buttonProps} />
          </div>
        )}
      </>
    );
  }, [buttonProps, buttonsPosition, dotsPosition, dotsVariant, isBothBottom, isRtl, isVertical, showButtons, showDots]);

  const renderFloatingElements = React.useCallback(() => {
    return (
      <>
        {/* دکمه‌های ناوبری شناور */}
        {showButtons && (buttonsPosition === "inside" || buttonsPosition === "outside") && (
          <>
            <div className={cn("pointer-events-none absolute z-10 flex", prevPositionClass)}>
              <CarouselPrevious
                {...buttonProps}
                className={cn("pointer-events-auto", buttonsPosition === "inside" && "backdrop-blur-xs")}
              />
            </div>
            <div className={cn("pointer-events-none absolute z-10 flex", nextPositionClass)}>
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
              isVertical
                ? isRtl
                  ? "inset-y-0 left-3 items-center"
                  : "inset-y-0 right-3 items-center"
                : "inset-x-0 bottom-3 justify-center"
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
                "top-start": isRtl ? "top-3 right-3" : "top-3 left-3",
                "top-end": isRtl ? "top-3 left-3" : "top-3 right-3",
                "bottom-start": isRtl ? "bottom-3 right-3" : "bottom-3 left-3",
                "bottom-end": isRtl ? "bottom-3 left-3" : "bottom-3 right-3",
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
    isRtl,
    isVertical,
    nextPositionClass,
    prevPositionClass,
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
