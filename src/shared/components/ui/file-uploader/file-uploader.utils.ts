import type { ButtonVariantProps } from "@/shared/components/ui/button";
import type { ComponentVariant } from "./file-uploader.types";

/**
 * فرمت‌بندی سایز فایل از بایت به واحدهای خوانا (KB, MB, GB)
 */
export function formatFileSize(bytes: number, decimals: number = 1): string {
  if (!+bytes || bytes <= 0) return "0 بایت";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["بایت", "کیلوبایت", "مگابایت", "گیگابایت", "ترابایت"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const safeIndex = Math.min(i, sizes.length - 1);

  return `${parseFloat((bytes / Math.pow(k, safeIndex)).toFixed(dm))} ${sizes[safeIndex]}`;
}

/**
 * بررسی انطباق فرمت فایل با مشخصه accept ورودی استاندارد HTML5
 */
export function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;

  const mimeType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  if (rules.length === 0) return true;

  return rules.some((rule) => {
    // 1. بررسی پسوند مثل .pdf یا .png
    if (rule.startsWith(".")) {
      return fileName.endsWith(rule);
    }

    // 2. بررسی Wildcard مثل image/*
    if (rule.endsWith("/*")) {
      const baseMime = rule.replace("/*", "");
      return mimeType.startsWith(`${baseMime}/`);
    }

    // 3. بررسی مستقیم MIME Type دقیق مثل application/pdf
    return mimeType === rule;
  });
}

/**
 * بررسی اینکه آیا فایل برای پیش‌نمایش در دیالوگ مجاز است (تصویر یا PDF)
 */
export function isPreviewableFile(file?: File | null): boolean {
  if (!file) return false;
  const isImage = file.type.startsWith("image/");
  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  return isImage || isPdf;
}

/**
 * تعیین واریانت دکمه متناسب با تم کانتینر یا مقدار ارسالی صریح
 */
export function resolveButtonVariant(
  containerVariant?: ComponentVariant,
  explicitButtonVariant?: ButtonVariantProps["variant"]
): NonNullable<ButtonVariantProps["variant"]> {
  if (explicitButtonVariant) {
    return explicitButtonVariant;
  }
  return (
    (containerVariant as NonNullable<ButtonVariantProps["variant"]>) || "primary"
  );
}

/**
 * دریافت رنگ آیکون ابتدایی متناسب با تم رنگی
 */
export function resolveIconColorClass(variant: ComponentVariant): string {
  switch (variant) {
    case "primary":
      return "text-primary";
    case "lightPrimary":
      return "text-primary-600";
    case "secondary":
      return "text-secondary-600";
    case "destructive":
      return "text-destructive";
    case "success":
      return "text-success-600";
    case "warning":
      return "text-warning-600";
    default:
      return "text-muted-foreground";
  }
}

/**
 * تطبیق مقیاس سایز آپلودر به سایز دکمه‌های داخلی (Inner Buttons)
 * - input xs (h-7)  --> button xs (h-6)
 * - input sm (h-8)  --> button sm (h-7)
 * - input default (h-10) --> button md (h-8)
 * - input lg (h-12) --> button default (h-10)
 * - input xl (h-14) --> button lg (h-12)
 */
export function resolveButtonSize(
  uploaderSize?: string
): NonNullable<ButtonVariantProps["size"]> {
  switch (uploaderSize) {
    case "xs":
      return "xs";
    case "sm":
      return "sm";
    case "lg":
      return "default";
    case "xl":
      return "lg";
    case "default":
    default:
      return "md";
  }
}
