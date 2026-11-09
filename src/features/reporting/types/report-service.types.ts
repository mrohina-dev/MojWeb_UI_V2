import type {
  GetReportDataPayload,
  GetVJReceiptPayload,
  ReportDataItem,
} from "../types/report-data.types";

export interface ReportService {
  getReportData(
    payload: GetReportDataPayload,
  ): Promise<ReportDataItem[]>;

  getVJReceipt(
    payload: GetVJReceiptPayload,
  ): Promise<Blob>;
}

export interface ReportServiceEndpoints {
  getReportData: string;
  getVJReceipt: string;
}
