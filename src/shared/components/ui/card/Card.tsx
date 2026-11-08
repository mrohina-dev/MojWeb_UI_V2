import * as React from "react";
import { cn } from "@/shared/lib/utils";
import type {
  BaseCardProps,
  BaseCardHeaderProps,
  BaseCardTitleProps,
  BaseCardDescriptionProps,
  BaseCardContentProps,
  BaseCardFooterProps,
  CardIconContainerProps,
  CardProps,
} from "./card.types";
import {
  cardVariants,
  cardHeaderVariants,
  cardIconContainerVariants,
  cardTitleVariants,
  cardDescriptionVariants,
} from "./card.variants";

/* =========================================================================
   1. Low-Level / Primitive Components
   ========================================================================= */

export function BaseCard({
  ref,
  className,
  variant = "default",
  size = "default",
  dir = "rtl",
  children,
  ...props
}: BaseCardProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(cardVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function BaseCardHeader({
  ref,
  className,
  variant = "default",
  size = "default",
  bordered = true,
  dir = "rtl",
  children,
  ...props
}: BaseCardHeaderProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(
        cardHeaderVariants({ variant, size, bordered }),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BaseCardTitle({
  ref,
  className,
  size = "default",
  dir = "rtl",
  children,
  ...props
}: BaseCardTitleProps & { ref?: React.Ref<HTMLHeadingElement> }) {
  return (
    <h4
      ref={ref}
      dir={dir}
      className={cn(cardTitleVariants({ size }), className)}
      {...props}
    >
      {children}
    </h4>
  );
}

export function BaseCardDescription({
  ref,
  className,
  size = "default",
  dir = "rtl",
  children,
  ...props
}: BaseCardDescriptionProps & { ref?: React.Ref<HTMLParagraphElement> }) {
  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(cardDescriptionVariants({ size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function BaseCardContent({
  ref,
  className,
  dir = "rtl",
  children,
  ...props
}: BaseCardContentProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      dir={dir}
      className={cn("space-y-3 text-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function BaseCardFooter({
  ref,
  className,
  dir = "rtl",
  children,
  ...props
}: BaseCardFooterProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      dir={dir}
      className={cn(
        "flex items-center justify-between border-t border-border/70 pt-3 text-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardIconContainer({
  ref,
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: CardIconContainerProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      className={cn(cardIconContainerVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* =========================================================================
   2. High-Level Developer Component (Card)
   ========================================================================= */

export function Card({
  ref,
  className,
  variant = "default",
  size = "default",
  dir = "rtl",
  icon,
  iconClassName,
  iconVariant,
  title,
  titleClassName,
  description,
  descriptionClassName,
  extra,
  headerBorder,
  headerClassName,
  footer,
  footerClassName,
  contentClassName,
  children,
  ...props
}: CardProps & { ref?: React.Ref<HTMLDivElement> }) {
  const hasHeader = Boolean(icon || title || description || extra);
  const hasContentOrFooter = Boolean(children || footer);

  const isHeaderBordered = headerBorder ?? hasContentOrFooter;

  return (
    <BaseCard
      ref={ref}
      variant={variant}
      size={size}
      dir={dir}
      className={className}
      {...props}
    >
      {hasHeader && (
        <BaseCardHeader
          variant={variant}
          size={size}
          bordered={isHeaderBordered}
          dir={dir}
          className={headerClassName}
        >
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <CardIconContainer
                variant={iconVariant ?? variant}
                size={size}
                className={iconClassName}
              >
                {icon}
              </CardIconContainer>
            )}
            {(title || description) && (
              <div className="space-y-0.5 min-w-0">
                {title && (
                  <BaseCardTitle
                    size={size}
                    dir={dir}
                    className={titleClassName}
                  >
                    {title}
                  </BaseCardTitle>
                )}
                {description && (
                  <BaseCardDescription
                    size={size}
                    dir={dir}
                    className={descriptionClassName}
                  >
                    {description}
                  </BaseCardDescription>
                )}
              </div>
            )}
          </div>
          {extra && <div className="shrink-0">{extra}</div>}
        </BaseCardHeader>
      )}

      {children && (
        <BaseCardContent dir={dir} className={contentClassName}>
          {children}
        </BaseCardContent>
      )}

      {footer && (
        <BaseCardFooter dir={dir} className={footerClassName}>
          {footer}
        </BaseCardFooter>
      )}
    </BaseCard>
  );
}

export default Card;
