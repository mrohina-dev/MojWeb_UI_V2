import { createReportService } from "@/features/reporting/api/report-service.factory";

export const satnaReportService = createReportService({
  getReportData: "/api/Satna/GetReportData",
  getVJReceipt: "/api/Satna/GetVJReceipt",
});
