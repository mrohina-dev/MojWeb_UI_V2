import * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type {
  cardVariants,
  cardHeaderVariants,
  cardIconContainerVariants,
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
  extends React.HTMLAttributes<HTMLHeadingElement> {
  dir?: "rtl" | "ltr";
}

export interface BaseCardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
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
  /** واریانت مستقل آیکون کانتینر در صورتی که بخواهیم با واریانت اصلی کارت متفاوت باشد */
  iconVariant?: CardIconVariantProps;
  title?: React.ReactNode;
  description?: React.ReactNode;
  extra?: React.ReactNode;
  /** نمایش خط جداکننده زیر هدر؛ به صورت خودکار در صورتی که محتوا یا فوتر نباشد false می‌شود */
  headerBorder?: boolean;
  headerClassName?: string;
  footer?: React.ReactNode;
  footerClassName?: string;
  contentClassName?: string;
}
