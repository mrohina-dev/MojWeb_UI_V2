import { cva, type VariantProps } from "class-variance-authority";

export const carouselVariants = cva("relative isolate", {
  variants: {
    orientation: {
      horizontal: "",
      vertical: "",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type CarouselVariantsProps = VariantProps<typeof carouselVariants>;
