import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "@/shared/components/ui/button/button";
import { PdfPreviewDialog } from "./pdf-preview-dialog";

const SAMPLE_PDF_BASE64 =
  "JVBERi0xLjQKJeLjz9MKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+ZW5kb2JqCjIgMCBvYmo8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PmVuZG9iagozIDAgb2JqPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9NZWRpYUJveFswIDAgNTk1IDg0Ml0vQ29udGVudHMgNCAwIFIvUmVzb3VyY2VzPDwvRm9udDw8L0YxIDUgMCBSPj4+Pj4+ZW5kb2JqCjQgMCBvYmo8PC9MZW5ndGggNzE+PnN0cmVhbQpCVAovRjEgMjQgVGYKNjAgNzUwIFRkCihTYW1wbGUgUERGIERvY3VtZW50IC0gU2F5YSBQcmV2aWV3KSBUagpFVAplbmRzdHJlYW0KZW5kb2JqCjUgMCBvYmo8PC9UeXBlL0ZvbnQvU3VidHlwZS9UeXBlMS9CYXNlRm9udC9IZWx2ZXRpY2E+PmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTYgMDAwMDAgbiAKMDAwMDAwMDA2NyAwMDAwMC GAPGPTMASKTOKEN5uibn5rrxh7X0X";

const meta = {
  title: "Components/Common/PdfPreviewDialog",
  component: PdfPreviewDialog,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "دیالوگ پیش‌نمایش و دانلود فایل PDF با قابلیت پیش‌نمایش آی‌فریم و دانلود مستقیم.",
      },
    },
  },
  // تعریف مقادیر پیش‌فرض برای پراپ‌های اجباری کامپوننت جهت رفع کامل خطای TypeScript
  args: {
    open: false,
    onOpenChange: () => {},
    data: SAMPLE_PDF_BASE64,
    fileName: "document.pdf",
    showDownloadButton: true,
    downloadButtonText: "دانلود فایل",
  },
  argTypes: {
    open: {
      control: "boolean",
      description: "وضعیت باز/بسته بودن دیالوگ",
    },
    onOpenChange: {
      table: { disable: true },
    },
    data: {
      control: false,
      description: "دیتای فایل PDF",
    },
    fileName: {
      control: "text",
      description: "نام فایل هنگام دانلود",
    },
    trackingInfo: {
      control: "text",
      description: "کد رهگیری یا توضیحات هدر",
    },
    showDownloadButton: {
      control: "boolean",
      description: "نمایش دکمه دانلود",
    },
    downloadButtonText: {
      control: "text",
      description: "متن دکمه دانلود",
    },
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.open);
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8">
        <Button type="button" variant="primary" onClick={() => setIsOpen(true)}>
          مشاهده پیش‌نمایش سند PDF
        </Button>
        <PdfPreviewDialog
          {...args}
          open={isOpen}
          onOpenChange={(nextOpen) => {
            setIsOpen(nextOpen);
            args.onOpenChange?.(nextOpen);
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof PdfPreviewDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    fileName: "svj-report-1403.pdf",
    trackingInfo: "کد پیگیری: ۹۸۴۲۵۷۱",
    showDownloadButton: true,
    downloadButtonText: "دریافت فایل نهایی",
  },
};

export const EmptyData: Story = {
  args: {
    data: null,
    fileName: "empty.pdf",
    trackingInfo: "سند یافت نشد",
  },
};

export const WithoutDownloadButton: Story = {
  args: {
    fileName: "read-only-preview.pdf",
    trackingInfo: "فقط پیش‌نمایش",
    showDownloadButton: false,
  },
};

export const CustomTitle: Story = {
  args: {
    fileName: "custom-header.pdf",
    title: (
      <div className="flex items-center gap-2 font-bold text-primary">
        <span>گزارش تجمیعی اسناد پایا</span>
        <span className="rounded bg-primary/10 px-2 py-0.5 text-xs">
          نسخه تایید شده
        </span>
      </div>
    ),
  },
};
