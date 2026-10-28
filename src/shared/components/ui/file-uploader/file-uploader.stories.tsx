import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { FileUploader } from "./FileUploader";
import { Button } from "@/shared/components/ui/button";
import { Send, UploadCloud } from "lucide-react";
import { toast } from "sonner";

// ایمپورت تصاویر لوکال استوری‌بوک
import accessibilityPng from "@/stories/assets/accessibility.png";
import addonLibraryPng from "@/stories/assets/addon-library.png";

/**
 * تبدیل URL ایمپورت‌شده توسط Vite به آبجکت استاندارد File
 */
async function urlToFile(url: string, filename: string, mimeType: string): Promise<File> {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
}

const meta = {
  title: "Components/UI/FileUploader",
  component: FileUploader,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  // تعریف آرگومان پیش‌فرض برای تمام استوری‌ها جهت پشتیبانی از Playground
  args: {
    dir: "rtl",
  },
  argTypes: {
    dir: {
      control: "radio",
      options: ["rtl", "ltr"],
      description: "جهت‌گیری متن و المان‌ها (پیش‌فرض rtl)",
    },
    displayMode: {
      control: "radio",
      options: ["input", "button"],
      description: "حالت نمایش کامپوننت به شکل اینپوت یا دکمه خالص",
    },
    fileListMode: {
      control: "select",
      options: ["none", "dialog", "bottom", "side"],
      description: "حالت مدیریت و نمایش لیست فایل‌های چندگانه",
    },
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "lightPrimary",
        "default",
        "ghost",
        "destructive",
        "warning",
        "success",
        "muted",
      ],
      description: "پالت رنگی حاشیه و هماهنگی خودکار دکمه با واریانت",
    },
    size: {
      control: "select",
      options: ["xs", "sm", "default", "lg", "xl", "full"],
      description: "مقیاس اندازه کامپوننت",
    },
    buttonVariant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "ghost",
        "lightPrimary",
        "destructive",
        "success",
        "warning",
        "muted",
      ],
      description: "واریانت دکمه (در صورت خالی بودن خودکار مپ می‌شود)",
    },
    multiple: {
      control: "boolean",
      description: "امکان انتخاب همزمان چند فایل",
    },
    disabled: {
      control: "boolean",
      description: "غیرفعال‌سازی فیلد آپلود",
    },
    enableDragDrop: {
      control: "boolean",
      description: "فعال‌سازی قابلیت درگ و دراپ",
    },
    showClearButton: {
      control: "boolean",
      description: "نمایش دکمه پاکسازی تمام فایل‌های انتخاب‌شده",
    },
    showPreviewButton: {
      control: "boolean",
      description: "نمایش دکمه پیش‌نمایش فایل در دیالوگ",
    },
  },
} satisfies Meta<typeof FileUploader>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * ۱. حالت پیش‌فرض اینپوت با قابلیت Drag & Drop (دریافت dir از args استوری‌بوک)
 */
export const Default: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);
    return (
      <div className="mx-auto w-115 max-w-full">
        <FileUploader
          {...args}
          label="پیوست تصویر مدرک"
          helperText="فرمت‌های مجاز: JPG، PNG حداکثر تا ۲ مگابایت"
          placeholder="فایل مدرک را انتخاب یا درگ کنید..."
          value={files}
          onValueChange={setFiles}
          accept="image/*"
          maxSize={2 * 1024 * 1024}
        />
      </div>
    );
  },
};

/**
 * ۱-الف. حالت LTR (چپ به راست) اختصاصی
 */
export const LtrMode: Story = {
  args: {
    dir: "ltr",
  },
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);
    return (
      <div className="mx-auto w-120 max-w-full">
        <FileUploader
          {...args}
          label="Document Upload (LTR Mode)"
          helperText="Allowed formats: PDF, PNG up to 5MB"
          placeholder="Choose or drop your document here..."
          value={files}
          onValueChange={setFiles}
          multiple
          showPreviewButton
          showClearButton
        />
      </div>
    );
  },
};

/**
 * ۲. آپلود چندفایله به صورت تک‌خطی همراه با نشانگر شمارنده +N
 */
export const MultipleFilesSingleLine: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    React.useEffect(() => {
      let isMounted = true;
      urlToFile(accessibilityPng, "national_id_card.png", "image/png").then(
        (imageFile) => {
          if (isMounted) {
            setFiles([
              imageFile,
              new File(["%PDF-1.4 mock content"], "employment_contract.pdf", {
                type: "application/pdf",
              }),
              new File(["%PDF-1.4 mock content"], "tax_document_1402.pdf", {
                type: "application/pdf",
              }),
              new File(["%PDF-1.4 mock content"], "financial_statement_q3.pdf", {
                type: "application/pdf",
              }),
            ]);
          }
        }
      );

      return () => {
        isMounted = false;
      };
    }, []);

    return (
      <div className="mx-auto w-120 max-w-full">
        <FileUploader
          {...args}
          label="ضمائم قرارداد و مستندات (تک‌خطی)"
          helperText="نام فایل اول در کادر جا می‌شود و بقیه با بج شمارنده +N نمایش داده می‌شوند."
          multiple
          showPreviewButton
          showClearButton
          value={files}
          onValueChange={setFiles}
        />
      </div>
    );
  },
};

/**
 * ۳. حالت دکمه خالص (Button Only Mode) با فایل PDF رزومه
 */
export const ButtonOnlyMode: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>(() => [
      new File(["%PDF-1.4 sample-resume-content"], "resume_software_engineer.pdf", {
        type: "application/pdf",
      }),
    ]);

    return (
      <div className="mx-auto w-120 max-w-full">
        <FileUploader
          {...args}
          displayMode="button"
          label="بارگذاری رزومه کاری (PDF)"
          helperText="حداکثر حجم مجاز: ۵ مگابایت"
          buttonText="انتخاب یا تغییر رزومه"
          variant="primary"
          value={files}
          onValueChange={setFiles}
          accept=".pdf"
          actionSlot={(selectedFiles) =>
            selectedFiles.length > 0 && (
              <Button
                type="button"
                variant="primary"
                outline
                size="xs"
                className="h-6 px-2 text-[11px]"
                onClick={() => toast.success("رزومه با موفقیت ارسال شد")}
              >
                ارسال
              </Button>
            )
          }
        />
      </div>
    );
  },
};

/**
 * ۴. تمام مقیاس‌های سایزبندی
 */
export const AllSizes: Story = {
  render: (args) => (
    <div className="mx-auto flex w-120 max-w-full flex-col gap-4 font-sans">
      <FileUploader {...args} size="xs" placeholder="سایز خیلی کوچک (xs)" />
      <FileUploader {...args} size="sm" placeholder="سایز کوچک (sm)" />
      <FileUploader {...args} size="default" placeholder="سایز پیش‌فرض (default)" />
      <FileUploader {...args} size="lg" placeholder="سایز بزرگ (lg)" />
      <FileUploader {...args} size="xl" placeholder="سایز خیلی کوچک (xl)" />
      <FileUploader {...args} size="full" placeholder="سایز تمام‌عرض (full)" />
    </div>
  ),
};

/**
 * ۵. تمام واریانت‌های استایل
 */
export const AllVariantsWithAutoButtonColor: Story = {
  render: (args) => (
    <div className="mx-auto flex w-120 max-w-full flex-col gap-3 font-sans">
      <FileUploader {...args} variant="default" placeholder="واریانت default" />
      <FileUploader {...args} variant="primary" placeholder="واریانت primary" />
      <FileUploader {...args} variant="lightPrimary" placeholder="واریانت lightPrimary" />
      <FileUploader {...args} variant="secondary" placeholder="واریانت secondary" />
      <FileUploader {...args} variant="success" placeholder="واریانت success" />
      <FileUploader {...args} variant="warning" placeholder="واریانت warning" />
      <FileUploader {...args} variant="destructive" placeholder="واریانت destructive" />
      <FileUploader {...args} variant="muted" placeholder="واریانت muted" />
      <FileUploader {...args} variant="ghost" placeholder="واریانت ghost" />
    </div>
  ),
};

/**
 * ۶. اسلات اکشن سفارشی
 */
export const WithCustomActionSlot: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    const handleSend = () => {
      toast.success(`${files.length} فایل با موفقیت ارسال شد.`);
    };

    return (
      <div className="mx-auto w-130 max-w-full">
        <FileUploader
          {...args}
          label="بارگذاری اسناد با دکمه ارسال اختصاصی"
          placeholder="فایل‌ها را انتخاب یا رها کنید..."
          showPreviewButton
          multiple
          value={files}
          onValueChange={setFiles}
          iconStart={<UploadCloud className="size-4" />}
          actionSlot={(selectedFiles) =>
            selectedFiles.length > 0 && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                iconStart={<Send className="size-3.5" />}
                onClick={handleSend}
                className="gap-1 animate-in fade-in-50"
              >
                ارسال به سرور
              </Button>
            )
          }
        />
      </div>
    );
  },
};

/**
 * ۷. مدیریت اعتبارسنجی
 */
export const ValidationErrorAndLimits: Story = {
  render: (args) => {
    const [mockFiles] = React.useState<File[]>(() => [
      new File(["error-file"], "corrupted_archive.zip"),
    ]);

    return (
      <div className="mx-auto flex w-120 max-w-full flex-col gap-4">
        <FileUploader
          {...args}
          label="محدودیت حجم (حداکثر ۲۰۰ کیلوبایت)"
          helperText="تست اعتبارسنجی حجم فایل"
          maxSize={200 * 1024}
          onValidationError={(errs) => {
            toast.error(errs[0].message);
          }}
        />

        <FileUploader
          {...args}
          label="خطای صریح ورودی (Server Error State)"
          error="فرمت فایل ارسالی توسط سرور تایید نشد."
          defaultValue={mockFiles}
        />
      </div>
    );
  },
};

/**
 * ۸. حالت غیرفعال (Disabled)
 */
export const DisabledState: Story = {
  render: (args) => (
    <div className="mx-auto w-120 max-w-full">
      <FileUploader
        {...args}
        disabled
        label="بارگذاری مدارک (غیرفعال)"
        helperText="در این مرحله امکان بارگذاری مدارک وجود ندارد."
        placeholder="فیلد غیرفعال است..."
      />
    </div>
  ),
};

/**
 * سناریوی ۱: نمایش دیالوگ مدیریت فایل‌ها
 */
export const MultipleFilesWithListDialog: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    React.useEffect(() => {
      let isMounted = true;
      urlToFile(accessibilityPng, "identity_card.png", "image/png").then(
        (imageFile) => {
          if (isMounted) {
            setFiles([
              new File(["%PDF-1.4 contract"], "contract_document.pdf", {
                type: "application/pdf",
              }),
              imageFile,
              new File(["%PDF-1.4 presentation"], "presentation_slides.pdf", {
                type: "application/pdf",
              }),
            ]);
          }
        }
      );

      return () => {
        isMounted = false;
      };
    }, []);

    return (
      <div className="mx-auto w-130 max-w-full">
        <FileUploader
          {...args}
          multiple
          fileListMode="dialog"
          label="مدارک هویتی (کلیک روی بج +N)"
          helperText="برای مدیریت، پیش‌نمایش یا حذف تکی فایل‌ها روی بج کلیک کنید"
          value={files}
          onValueChange={setFiles}
          showClearButton
          showPreviewButton
        />
      </div>
    );
  },
};

/**
 * سناریوی ۲ (الف): نمایش کامل لیست کارت‌ها در پایین اینپوت
 */
export const MultipleFilesBottomList: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    React.useEffect(() => {
      let isMounted = true;
      urlToFile(addonLibraryPng, "receipt_bank.png", "image/png").then(
        (imageFile) => {
          if (isMounted) {
            setFiles([
              new File(["%PDF-1.4 invoice"], "invoice_1403_01.pdf", {
                type: "application/pdf",
              }),
              imageFile,
            ]);
          }
        }
      );

      return () => {
        isMounted = false;
      };
    }, []);

    return (
      <div className="mx-auto w-130 max-w-full">
        <FileUploader
          {...args}
          multiple
          fileListMode="bottom"
          label="فاکتورها و رسیدها (لیست زیر اینپوت)"
          helperText="هر فایل به‌صورت مجزا قابل مشاهده و حذف است"
          value={files}
          onValueChange={setFiles}
          showClearButton
          showPreviewButton
        />
      </div>
    );
  },
};

/**
 * سناریوی ۲ (ب): نمایش لیست فایل‌ها در کنار اینپوت (Side-by-Side)
 */
export const MultipleFilesSideList: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    React.useEffect(() => {
      let isMounted = true;
      urlToFile(accessibilityPng, "design_layout.png", "image/png").then(
        (imageFile) => {
          if (isMounted) {
            setFiles([
              imageFile,
              new File(["%PDF-1.4 architecture"], "architecture_doc.pdf", {
                type: "application/pdf",
              }),
            ]);
          }
        }
      );

      return () => {
        isMounted = false;
      };
    }, []);

    return (
      <div className="mx-auto w-190 max-w-full">
        <FileUploader
          {...args}
          multiple
          fileListMode="side"
          label="فایل‌های پروژه (نمایش دو ستونه در کنار هم)"
          value={files}
          onValueChange={setFiles}
          showClearButton
          showPreviewButton
        />
      </div>
    );
  },
};
