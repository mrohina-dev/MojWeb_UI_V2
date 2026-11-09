// src/features/reporting/schemas/report-filter.schema.ts

import { z } from "zod";

export type ReportType = "svj" | "paya" | "satna";

export interface CreateReportFilterSchemaOptions {
  reportType?: ReportType;
}

export const createReportFilterSchema = (
  options: CreateReportFilterSchemaOptions = {}
) => {
  const { reportType = "svj" } = options;
  
  const maxAccountLength = reportType === "paya" ? 24 : 13;
  const accountLabelName = reportType === "paya" ? "شماره شبا" : "شماره حساب";

  return z.object({
    serialNumber: z
      .string()
      .trim()
      .min(1, "شماره سریال اجباری است"),
    accountNumber: z
      .string()
      .trim()
      .max(
        maxAccountLength,
        `${accountLabelName} نمی‌تواند بیشتر از ${maxAccountLength} کاراکتر باشد`
      )
      .optional()
      .or(z.literal("")),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    status: z.string().optional(),
  });
};

// برای استفاده پیش‌فرض
export const reportFilterSchema = createReportFilterSchema();
