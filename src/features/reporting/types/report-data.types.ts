import type { ReactNode } from "react";
import type { ReportService } from "./report-service.types";
import type { ReportType } from "./report-filter.types";

export interface GetReportDataPayload {
  Serial: string;
  DesAccNumber?: string;
  FirstName?: string;
  LastName?: string;
  Vaziat?: string;
}

export interface GetVJReceiptPayload {
  Id: number | string;
}

export interface ReportDataItem {
  transactionId: number;
  accNumber: string;
  desAccNumber: string;
  serial: string;
  price: string;
  description: string;
  firstName: string;
  lastName: string;
  verification?: boolean;
  errorMsg: string | null;
  trackingCode: string;
  paymentStatus: string;
  paymentDate: string;
}

export interface ReportPageProps {
  reportType?: ReportType;
  service: ReportService;
}

export interface ReportTableProps {
  data: readonly ReportDataItem[];
  service: ReportService;
  isLoading?: boolean;
  emptyText?: ReactNode;
}

export type ReceiptActionType = "preview" | "download";

export interface LoadingActionState {
  rowId: number;
  action: ReceiptActionType;
}

export interface ReportColumnsProps {
  loadingAction?: LoadingActionState | null;
  onGetVJReceipt?: (row: ReportDataItem) => Promise<void> | void;
  onPreviewVJReceipt?: (row: ReportDataItem) => Promise<void> | void;
}
