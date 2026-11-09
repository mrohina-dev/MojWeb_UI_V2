import { useId, type ComponentPropsWithoutRef } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";

import type { CheckboxProps } from "./checkbox.types";
import {
  checkboxControlVariants,
  checkboxDescriptionVariants,
  checkboxIconVariants,
  checkboxLabelVariants,
  checkboxRootVariants,
} from "./checkbox.variants";
import { cn } from "@/shared/lib/utils";
import Label from "../label/label";

type BaseCheckboxClickEvent = Parameters<
  NonNullable<
    ComponentPropsWithoutRef<typeof BaseCheckbox.Root>["onClick"]
  >
>[0];

const Checkbox = ({
  ref,
  label,
  description,
  size = "default",
  variant = "default",
  hasError = false,
  isTableInline = false,
  stopPropagation = false,
  className,
  indicatorClassName,
  labelWrapperClassName,
  labelClassName,
  descriptionClassName,
  disabled,
  required,
  onClick,
  children,
  id,
  ...props
}: CheckboxProps) => {
  const generatedId = useId();
  const checkboxId = id || generatedId;
  const finalLabel = children ?? label;

  const handleClick = (event: BaseCheckboxClickEvent) => {
    if (stopPropagation) {
      event.stopPropagation();
    }

    onClick?.(event);
  };

  const checkboxElement = (
    <BaseCheckbox.Root
      ref={ref}
      id={checkboxId}
      disabled={disabled}
      required={required}
      className={cn(
        checkboxControlVariants({
          size,
          variant: hasError ? "destructive" : variant,
          isTableInline,
        }),
        className
      )}
      onClick={handleClick}
      {...props}
    >
      <BaseCheckbox.Indicator
        className={cn(
          "flex items-center justify-center text-current transition-none",
          indicatorClassName
        )}
      >
        <Check
          className={cn(
            "hidden [[data-checked]:not([data-indeterminate])_&]:block",
            checkboxIconVariants({ size })
          )}
        />
        <Minus
          className={cn(
            "hidden in-[data-indeterminate]:block",
            checkboxIconVariants({ size })
          )}
        />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  if (!finalLabel && !description) {
    return checkboxElement;
  }

  return (
    <div
      className={checkboxRootVariants({ size, isTableInline })}
      onClick={stopPropagation ? (event) => event.stopPropagation() : undefined}
    >
      {checkboxElement}

      <div
        className={cn(
          "flex flex-col select-none leading-none",
          !disabled && "cursor-pointer",
          disabled && "cursor-not-allowed opacity-50",
          labelWrapperClassName
        )}
      >
        {finalLabel && (
          <Label
            htmlFor={checkboxId}
            hasError={hasError}
            size={size === "xl" ? "lg" : size}
            disabled={Boolean(disabled)}
            required={required}
            className={cn(
              "cursor-pointer",
              disabled && "cursor-not-allowed",
              checkboxLabelVariants({ size, disabled: Boolean(disabled) }),
              labelClassName
            )}
          >
            {finalLabel}
          </Label>
        )}

        {description && (
          <span
            className={cn(
              checkboxDescriptionVariants({ size }),
              "mt-1",
              descriptionClassName
            )}
          >
            {description}
          </span>
        )}
      </div>
    </div>
  );
};

export default Checkbox;
