import type { HTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import type {
  cardVariants,
  cardHeaderVariants,
  cardIconContainerVariants,
  cardTitleVariants,
  cardDescriptionVariants,
} from "./card.variants";

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardSizeProps = CardVariantProps["size"];
export type CardColorVariantProps = CardVariantProps["variant"];
export type CardIconVariantProps = VariantProps<typeof cardIconContainerVariants>["variant"];

/* --- Base / Primitive Types --- */

export interface BaseCardProps
  extends HTMLAttributes<HTMLDivElement>,
    CardVariantProps {
  dir?: "rtl" | "ltr";
}

export interface BaseCardHeaderProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardTitleProps
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof cardTitleVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardDescriptionProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof cardDescriptionVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardContentProps
  extends HTMLAttributes<HTMLDivElement> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardFooterProps
  extends HTMLAttributes<HTMLDivElement> {
  dir?: "rtl" | "ltr";
}

export interface CardIconContainerProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardIconContainerVariants> {}

/* --- High-Level Card Types --- */

export interface CardProps extends Omit<BaseCardProps, "title"> {
  icon?: ReactNode;
  iconClassName?: string;
  iconVariant?: CardIconVariantProps;
  title?: ReactNode;
  titleClassName?: string;
  description?: ReactNode;
  descriptionClassName?: string;
  extra?: ReactNode;
  headerBorder?: boolean;
  headerClassName?: string;
  footer?: ReactNode;
  footerClassName?: string;
  contentClassName?: string;
}
