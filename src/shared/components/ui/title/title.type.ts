import type { HTMLAttributes, ReactNode } from "react";
import { type VariantProps } from "class-variance-authority";
import { pageTitleVariants } from "./title.variants";

export interface PageTitleProps
  extends HTMLAttributes<HTMLHeadingElement>,
          VariantProps<typeof pageTitleVariants> {
  title: string;
  description?: string | ReactNode;
}
