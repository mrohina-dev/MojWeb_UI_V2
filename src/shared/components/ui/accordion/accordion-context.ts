import { createContext, useContext } from "react";
import type { AccordionContextValue } from "./accordion.types";

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export const useAccordionContext = (): AccordionContextValue => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error(
      "Accordion sub-components must be used within <BaseAccordion />"
    );
  }
  return context;
};
