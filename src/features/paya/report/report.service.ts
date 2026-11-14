import { createReportService } from "@/features/reporting/api/report-service.factory";

export const payaReportService = createReportService({
  getReportData: "/api/Paya/GetReportData",
  getVJReceipt: "/api/Paya/GetVJReceipt",
});
