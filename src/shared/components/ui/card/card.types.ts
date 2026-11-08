import * as React from "react";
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
  extends React.HTMLAttributes<HTMLDivElement>,
    CardVariantProps {
  dir?: "rtl" | "ltr";
}

export interface BaseCardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof cardTitleVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof cardDescriptionVariants> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  dir?: "rtl" | "ltr";
}

export interface CardIconContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardIconContainerVariants> {}

/* --- High-Level Card Types --- */

export interface CardProps extends Omit<BaseCardProps, "title"> {
  icon?: React.ReactNode;
  iconClassName?: string;
  iconVariant?: CardIconVariantProps;
  title?: React.ReactNode;
  titleClassName?: string;
  description?: React.ReactNode;
  descriptionClassName?: string;
  extra?: React.ReactNode;
  headerBorder?: boolean;
  headerClassName?: string;
  footer?: React.ReactNode;
  footerClassName?: string;
  contentClassName?: string;
}
