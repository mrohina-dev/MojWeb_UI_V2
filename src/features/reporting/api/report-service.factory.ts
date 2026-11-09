import { http } from "@/shared/services/http/http-service";
import type {
  GetReportDataPayload,
  GetVJReceiptPayload,
  ReportDataItem,
} from "../types/report-data.types";
import type {
  ReportService,
  ReportServiceEndpoints,
} from "../types/report-service.types";

export function createReportService(
  endpoints: ReportServiceEndpoints,
): ReportService {
  return {
    getReportData: async (
      payload: GetReportDataPayload,
    ): Promise<ReportDataItem[]> => {
      const formData = new FormData();

      formData.append("Serial", payload.Serial.trim());

      if (payload.DesAccNumber?.trim()) {
        formData.append(
          "DesAccNumber",
          payload.DesAccNumber.trim(),
        );
      }

      if (payload.FirstName?.trim()) {
        formData.append("FirstName", payload.FirstName.trim());
      }

      if (payload.LastName?.trim()) {
        formData.append("LastName", payload.LastName.trim());
      }

      if (payload.Vaziat?.trim()) {
        formData.append("Vaziat", payload.Vaziat.trim());
      }

      return http.post<ReportDataItem[]>(
        endpoints.getReportData,
        formData,
      );
    },

    getVJReceipt: async (
      payload: GetVJReceiptPayload,
    ): Promise<Blob> => {
      const formData = new FormData();

      formData.append("Id", String(payload.Id).trim());

      return http.post<Blob>(
        endpoints.getVJReceipt,
        formData,
        { responseType: "blob" },
      );
    },
  };
}
