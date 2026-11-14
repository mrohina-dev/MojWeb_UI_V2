import { z } from "zod";

export type ReportType = "svj" | "paya" | "satna";

export interface CreateReportFilterSchemaOptions {
  reportType?: ReportType;
}

export const createReportFilterSchema = (
  options: CreateReportFilterSchemaOptions = {}
) => {
  const { reportType = "svj" } = options;

  const isPaya = reportType === "paya";
  const accountLabelName = isPaya ? "شماره شبا" : "شماره حساب";
  const minLength = isPaya ? 22 : 10;
  const maxLength = isPaya ? 24 : 15;

  return z.object({
    serialNumber: z
      .string()
      .trim()
      .min(1, "شماره سریال اجباری است"),
    accountNumber: z
      .string()
      .trim()
      .refine(
        (val) => !val || (val.length >= minLength && val.length <= maxLength),
        {
          message: `${accountLabelName} باید بین ${minLength} تا ${maxLength} رقم باشد`,
        }
      )
      .optional()
      .or(z.literal("")),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    status: z.string().optional(),
  });
};

export const reportFilterSchema = createReportFilterSchema();
export type ReportFilterSchema = z.infer<ReturnType<typeof createReportFilterSchema>>;
