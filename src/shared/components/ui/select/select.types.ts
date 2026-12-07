import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  FC,
  ForwardRefExoticComponent,
  ReactNode,
  RefAttributes,
} from "react";
import type { Select as SelectPrimitive } from "@base-ui/react/select";
import type { VariantProps } from "class-variance-authority";
import type { ComponentSize, ComponentVariant } from "@/shared/types/ui.types";
import type {
  selectItemVariants,
  selectPopupVariants,
  selectTriggerVariants,
} from "./select.variants";

type PrimitiveName = keyof typeof SelectPrimitive;
type PrimitiveProps<Name extends PrimitiveName> = ComponentPropsWithoutRef<
  (typeof SelectPrimitive)[Name]
>;
type RefComponent<Props, Name extends PrimitiveName> = ForwardRefExoticComponent<
  Props & RefAttributes<ComponentRef<(typeof SelectPrimitive)[Name]>>
>;

export type SelectSize = ComponentSize;
export type SelectVariant = ComponentVariant;
export type SelectDirection = "rtl" | "ltr";
export type SelectAlign = "start" | "center" | "end";
export type SelectSide = "top" | "bottom" | "left" | "right";

interface SelectAppearanceProps {
  size?: SelectSize;
  variant?: SelectVariant;
  dir?: SelectDirection;
}

interface SelectPlacementProps {
  side?: SelectSide;
  align?: SelectAlign;
  sideOffset?: number;
  alignOffset?: number;
}

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectOptionGroup {
  readonly label: string;
  readonly options: readonly SelectOption[];
}

export type SelectOptions = readonly (SelectOption | SelectOptionGroup)[];

export interface SelectRootProps
  extends PrimitiveProps<"Root">, SelectAppearanceProps {}

export interface SelectTriggerProps
  extends PrimitiveProps<"Trigger">, VariantProps<typeof selectTriggerVariants> {
  hasError?: boolean;
  hideDefaultIndicator?: boolean;
}

export type SelectValueProps = PrimitiveProps<"Value">;
export type SelectIconProps = PrimitiveProps<"Icon">;
export type SelectGroupProps = PrimitiveProps<"Group">;
export type SelectGroupLabelProps = PrimitiveProps<"GroupLabel">;
export type SelectSeparatorProps = PrimitiveProps<"Separator">;

export interface SelectContentProps
  extends PrimitiveProps<"Popup">,
    VariantProps<typeof selectPopupVariants>,
    SelectPlacementProps {
  children?: ReactNode;
}

export type SelectItemProps = PrimitiveProps<"Item"> &
  VariantProps<typeof selectItemVariants>;

export interface SimplifiedSelectProps
  extends SelectAppearanceProps, SelectPlacementProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  className?: string;
  wrapperClassName?: string;
  ariaLabel?: string;
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options?: SelectOptions;
  iconStart?: ReactNode;
  emptyText?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchDebounceMs?: number;
  maxPopupHeightClass?: string;
  isLoading?: boolean;
  loadingText?: string;
}

export type SelectComponentType = RefComponent<SimplifiedSelectProps, "Trigger"> & {
  Root: FC<SelectRootProps>;
  Trigger: RefComponent<SelectTriggerProps, "Trigger">;
  Value: RefComponent<SelectValueProps, "Value">;
  Icon: RefComponent<SelectIconProps, "Icon">;
  Content: RefComponent<SelectContentProps, "Popup">;
  Item: RefComponent<SelectItemProps, "Item">;
  Group: RefComponent<SelectGroupProps, "Group">;
  GroupLabel: RefComponent<SelectGroupLabelProps, "GroupLabel">;
  Separator: RefComponent<SelectSeparatorProps, "Separator">;
};