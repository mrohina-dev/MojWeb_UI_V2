import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";
import { Dialog } from "@/shared/components/ui/dialog";
import Button from "@/shared/components/ui/button/button";
import { handleDownloadResponse } from "@/shared/lib/file-download.utils";
import { toast } from "@/shared/components/ui/sonner";
import type { PdfPreviewDialogProps, PdfViewerProps } from "./pdf-preview-dialog.types";

function PdfViewer({
  data,
  fileName,
  onBlobReady,
  onLoadingChange,
}: PdfViewerProps) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;
    let createdUrl: string | null = null;

    onLoadingChange(true);

    const resolveBlob = async () => {
      try {
        let blob: Blob;

        if (data instanceof Blob) {
          blob = data;
        } else if (typeof data === "string") {
          const sanitized = data.trim();
          const base64 = sanitized.includes(",")
            ? sanitized.split(",")[1]
            : sanitized;
          const response = await fetch(`data:application/pdf;base64,${base64}`);
          blob = await response.blob();
        } else {
          throw new Error("فرمت دیتای فایل معتبر نیست");
        }

        if (isCancelled) return;

        createdUrl = URL.createObjectURL(blob);
        setObjectUrl(createdUrl);
        onBlobReady(blob);
      } catch {
        if (!isCancelled) {
          toast.error("خطا در پردازش و نمایش فایل پی‌دی‌اف.");
          onBlobReady(null);
        }
      } finally {
        if (!isCancelled) {
          onLoadingChange(false);
        }
      }
    };

    resolveBlob();

    return () => {
      isCancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
      onBlobReady(null);
    };
  }, [data, onBlobReady, onLoadingChange]);

  if (!objectUrl) {
    return null;
  }

  return (
    <iframe
      src={objectUrl}
      title={fileName}
      className="h-full w-full rounded border-0 bg-card"
    />
  );
}

export function PdfPreviewDialog({
  open,
  onOpenChange,
  data,
  fileName = "document.pdf",
  title,
  trackingInfo,
  showDownloadButton = true,
  downloadButtonText = "دانلود فایل",
}: PdfPreviewDialogProps) {
  const [activeBlob, setActiveBlob] = useState<Blob | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleDownload = async (): Promise<void> => {
    if (!activeBlob) return;

    try {
      await handleDownloadResponse(activeBlob, fileName);
      toast.success("فایل با موفقیت دانلود شد.");
    } catch {
      toast.error("خطا در دانلود فایل.");
    }
  };

  const headerTitle = title ?? (
    <div className="flex items-center gap-2 text-base font-semibold">
      <FileText className="size-5 text-primary" />
      <span>پیش‌نمایش سند PDF</span>
      {trackingInfo && (
        <span className="text-xs font-normal text-muted-foreground">
          ({trackingInfo})
        </span>
      )}
    </div>
  );

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="xl"
      showMaximizeButton
      draggable
      title={headerTitle}
      footer={
        <div className="flex w-full items-center justify-between sm:justify-end gap-2">
          <Button
            type="button"
            outline
            onClick={() => onOpenChange(false)}
          >
            بستن
          </Button>

          {showDownloadButton && (
            <Button
              type="button"
              variant="primary"
              disabled={!activeBlob || isLoading}
              iconStart={<Download className="size-4" />}
              onClick={handleDownload}
            >
              {downloadButtonText}
            </Button>
          )}
        </div>
      }
      contentClassName="max-h-[90vh] flex flex-col p-4 sm:p-6 overflow-hidden"
    >
      <div className="relative flex min-h-[60vh] h-[65vh] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/10">
        {open && data ? (
          <>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-card/60 text-sm text-muted-foreground">
                در حال بارگذاری فایل...
              </div>
            )}
            <PdfViewer
              data={data}
              fileName={fileName}
              onBlobReady={setActiveBlob}
              onLoadingChange={setIsLoading}
            />
          </>
        ) : (
          <div className="text-sm text-muted-foreground">
            فایلی جهت نمایش موجود نیست.
          </div>
        )}
      </div>
    </Dialog>
  );
}

export default PdfPreviewDialog;
