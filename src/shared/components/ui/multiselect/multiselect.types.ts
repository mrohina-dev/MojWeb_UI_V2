import type { ReactNode } from "react";
import type { ComponentSize, ComponentVariant } from "@/shared/types/ui.types";

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectOptionGroup {
  label: string;
  options: MultiSelectOption[];
}

export type MultiSelectOptions = (MultiSelectOption | MultiSelectOptionGroup)[];

/**
 * سایزهای مجاز برای MultiSelect (به استثنای full که با fullWidth هندل می‌شود)
 */
export type MultiSelectSize = Exclude<ComponentSize, "full">;
export type MultiSelectVariant = Exclude<ComponentVariant, "destructive" | "success" | "warning" | "muted">;

export interface SimplifiedMultiSelectProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  size?: MultiSelectSize;
  variant?: MultiSelectVariant;
  className?: string;
  wrapperClassName?: string;

  // Value control
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;

  // Options & Visuals
  options?: MultiSelectOptions;
  iconStart?: ReactNode;
  emptyText?: string;

  // Search feature
  searchable?: boolean;
  searchPlaceholder?: string;
  searchDebounceMs?: number;
  maxPopupHeightClass?: string;

  // Loading state
  isLoading?: boolean;
  loadingText?: string;

  // UX Behaviors
  closeOnSelect?: boolean;
  maxVisibleLabels?: number;
  showClearButton?: boolean;
}
