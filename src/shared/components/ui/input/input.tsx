import { forwardRef, useId } from "react";
import { cn } from "@/shared/lib/utils";
import { Label } from "../label";
import type { InputProps } from "./input.type";
import { inputVariants } from "./input.variants";

type InputSize = NonNullable<InputProps["size"]>;

const inputIconStyles = {
  xs: { icon: "size-3.5", start: "ps-7", end: "pe-7" },
  sm: { icon: "size-4", start: "ps-8", end: "pe-8" },
  default: { icon: "size-4", start: "ps-9", end: "pe-9" },
  lg: { icon: "size-5", start: "ps-10", end: "pe-10" },
  xl: { icon: "size-6", start: "ps-12", end: "pe-12" },
  full: { icon: "size-4", start: "ps-9", end: "pe-9" },
} satisfies Record<InputSize, { icon: string; start: string; end: string }>;

const iconWrapperClassName =
  "pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center justify-center text-muted-foreground [&>svg]:size-full";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size = "default",
      variant = "default",
      label,
      helperText,
      error,
      iconStart,
      iconEnd,
      id,
      disabled,
      required,
      plain = false,
      isTableInline = false,
      wrapperClassName,
      dir = "rtl",
      hasError: hasErrorProp,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError =
      Boolean(error) ||
      Boolean(hasErrorProp) ||
      ariaInvalid === true ||
      ariaInvalid === "true" ||
      ariaInvalid === "grammar" ||
      ariaInvalid === "spelling";

    const messageId = plain
      ? undefined
      : error
        ? errorId
        : helperText
          ? helperId
          : undefined;

    const describedBy =
      [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;

    const iconStyles = inputIconStyles[size ?? "default"];

    const inputCore = (
      <div dir={dir} className="relative flex w-full items-center">
        {iconStart && (
          <div
            aria-hidden="true"
            className={cn(iconWrapperClassName, "inset-s-2.5", iconStyles.icon)}
          >
            {iconStart}
          </div>
        )}

        <input
          {...props}
          id={inputId}
          type={type}
          ref={ref}
          dir={dir}
          disabled={disabled}
          required={required}
          aria-invalid={ariaInvalid === "grammar" || ariaInvalid === "spelling"
            ? ariaInvalid
            : hasError}
          aria-describedby={describedBy}
          className={cn(
            inputVariants({ size, variant, hasError, isTableInline }),
            iconStart && iconStyles.start,
            iconEnd && iconStyles.end,
            className
          )}
        />

        {iconEnd && (
          <div
            aria-hidden="true"
            className={cn(iconWrapperClassName, "inset-e-2.5", iconStyles.icon)}
          >
            {iconEnd}
          </div>
        )}
      </div>
    );

    if (plain) {
      return inputCore;
    }

    return (
      <div
        dir={dir}
        className={cn("flex w-full flex-col gap-1.5 text-start", wrapperClassName)}
      >
        {label && (
          <Label
            htmlFor={inputId}
            disabled={disabled}
            hasError={hasError}
            required={required}
          >
            {label}
          </Label>
        )}

        {inputCore}

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="animate-in fade-in-50 text-start text-xs font-medium text-destructive"
          >
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-start text-xs text-muted-foreground">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
