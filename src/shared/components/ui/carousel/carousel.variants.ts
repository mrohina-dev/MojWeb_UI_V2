import { cva, type VariantProps } from "class-variance-authority";

export const carouselVariants = cva("relative isolate select-none outline-none", {
  variants: {
    orientation: {
      horizontal: "w-full",
      vertical: "min-h-0",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type CarouselVariantsProps = VariantProps<typeof carouselVariants>;
