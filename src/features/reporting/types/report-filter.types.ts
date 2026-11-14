
import type { z } from "zod";
import type { 
  reportFilterSchema, 
} from "../schemas/report-filter.schema";

export type ReportFilterValues = z.infer<typeof reportFilterSchema>;

export type ReportType = "svj" | "paya" | "satna";

export interface ReportFilterBarProps {
  initialValues?: Partial<ReportFilterValues>;
  onSearch: (values: ReportFilterValues) => void | Promise<void>;
  onReset?: () => void;
  isLoading?: boolean;
  reportType?: ReportType;
  accountLabel?: string;
  accountPlaceholder?: string;
}
