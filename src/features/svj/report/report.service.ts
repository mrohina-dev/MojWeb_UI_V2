import { createReportService } from "@/features/reporting/api/report-service.factory";

export const svjReportService = createReportService({
  getReportData: "/api/SalaryPay/GetReportData",
  getVJReceipt: "/api/SalaryPay/GetVJReceipt",
});
