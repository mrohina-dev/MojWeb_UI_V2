import * as React from "react";
import type { CarouselContextValue } from "./carousel.types";

export const CarouselContext = React.createContext<CarouselContextValue | null>(null);

export function useCarousel(): CarouselContextValue {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel /> component");
  }
  return context;
}
