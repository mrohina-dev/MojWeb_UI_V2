import { createContext, useContext } from "react";
import type { CollapsibleContextValue } from "./collapsible.types";

export const CollapsibleContext = createContext<CollapsibleContextValue | null>(null);

export const useCollapsibleContext = (): CollapsibleContextValue => {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error(
      "Collapsible sub-components must be used within <BaseCollapsible />"
    );
  }
  return context;
};
