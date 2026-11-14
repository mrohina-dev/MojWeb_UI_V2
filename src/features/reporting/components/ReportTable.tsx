import { useState } from "react";

import PdfPreviewDialog from "@/shared/components/common/pdf-preview-dialog";
import Table from "@/shared/components/ui/table/table";
import { toast } from "@/shared/components/ui/sonner";
import { handleDownloadResponse } from "@/shared/lib/file-download.utils";

import type {
  LoadingActionState,
  ReportDataItem,
  ReportTableProps,
} from "../types/report-data.types";
import { getReportTableColumns } from "./reportTableColumns";

export function ReportTable({
  data,
  service,
  isLoading = false,
  emptyText,
}: ReportTableProps) {
  const [loadingAction, setLoadingAction] = useState<LoadingActionState | null>(null);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<Blob | null>(null);
  const [activeRow, setActiveRow] = useState<ReportDataItem | null>(null);

  const handleGetVJReceipt = async (row: ReportDataItem): Promise<void> => {
    setLoadingAction({ rowId: row.transactionId, action: "download" });

    try {
      const response = await service.getVJReceipt({
        Id: row.transactionId,
      });

      if (!response || response.size === 0) {
        toast.error("فایل رسید یافت نشد.");
        return;
      }

      await handleDownloadResponse(
        response,
        `receipt-${row.transactionId}.pdf`
      );

      toast.success("رسید با موفقیت دانلود شد.");
    } catch (error) {
      console.error("Failed to download receipt:", error);
      toast.error("دریافت رسید با خطا مواجه شد. دوباره تلاش کنید.");
    } finally {
      setLoadingAction(null);
    }
  };

  const handlePreviewVJReceipt = async (row: ReportDataItem): Promise<void> => {
    setLoadingAction({ rowId: row.transactionId, action: "preview" });

    try {
      const response = await service.getVJReceipt({
        Id: row.transactionId,
      });

      if (!response || response.size === 0) {
        toast.error("فایل رسید یافت نشد.");
        return;
      }

      setActiveRow(row);
      setPreviewFile(response);
      setPreviewOpen(true);
    } catch (error) {
      console.error("Failed to preview receipt:", error);
      toast.error("نمایش رسید با خطا مواجه شد. دوباره تلاش کنید.");
    } finally {
      setLoadingAction(null);
    }
  };

  const columns = getReportTableColumns({
    loadingAction,
    onGetVJReceipt: handleGetVJReceipt,
    onPreviewVJReceipt: handlePreviewVJReceipt,
  });

  return (
    <div className="flex flex-col gap-3 min-w-0">
      <Table<ReportDataItem>
        data={data}
        columns={columns}
        rowKey="transactionId"
        isLoading={isLoading}
        loadingRows={5}
        emptyText={emptyText}
        emptyPlaceholder="-"
        selectable
        multiSelect
        selectAllAcrossPages
        pagination
        defaultPageSize={10}
        pageSizeOptions={[10, 20, 50, 100]}
        variant="primary"
      />

      <PdfPreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        data={previewFile}
        fileName={`receipt-${activeRow?.transactionId ?? "download"}.pdf`}
        downloadButtonText="دانلود رسید"
      />
    </div>
  );
}

export default ReportTable;
