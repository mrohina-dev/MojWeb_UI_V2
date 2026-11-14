import type * as React from "react";

export interface PdfPreviewDialogProps {
  /**
   * وضعیت باز/بسته بودن دیالوگ
   */
  open: boolean;
  /**
   * کالبک تغییر وضعیت باز/بسته بودن
   */
  onOpenChange: (open: boolean) => void;
  /**
   * دیتای فایل PDF (می‌تواند Blob، File یا رشته Base64 باشد)
   */
  data: Blob | File | string | null;
  /**
   * نام پیش‌فرض فایل هنگام دانلود
   * @default "document.pdf"
   */
  fileName?: string;
  /**
   * عنوان دلخواه برای هدر مودال
   */
  title?: React.ReactNode;
  /**
   * متن اختیاری کد پیگیری یا اطلاعات جانبی در هدر
   */
  trackingInfo?: string;
  /**
   * نمایش یا عدم نمایش دکمه دانلود در فوتر
   * @default true
   */
  showDownloadButton?: boolean;
  /**
   * متن دلخواه برای دکمه دانلود
   * @default "دانلود فایل"
   */
  downloadButtonText?: string;
}

export interface PdfViewerProps {
  data: Blob | File | string;
  fileName: string;
  onBlobReady: (blob: Blob | null) => void;
  onLoadingChange: (loading: boolean) => void;
}
