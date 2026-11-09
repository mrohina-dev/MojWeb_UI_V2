/**
 * دانلود عمومی فایل‌ها در مرورگر
 * پشتیبانی از: Blob خام، رشته Base64 (همراه یا بدون پیشوند data:url)، و Response Wrapperها
 * نکته: این تابع به صورت async عمل می‌کند تا فرآیند تبدیل Base64 بهینه انجام شود.
 */
export const handleDownloadResponse = async (
  response: unknown,
  fileName: string,
  defaultMimeType: string = "application/pdf"
): Promise<void> => {
  if (!response) return;

  // ۱. Unwrap کردن در صورت وجود پاسخ Wrapper (مانند AxiosResponse)
  if (typeof response === "object" && response !== null && "data" in response) {
    return handleDownloadResponse((response as { data: unknown }).data, fileName, defaultMimeType);
  }

  let targetBlob: Blob;

  // ۲. مدیریت Blob مستقیم
  if (response instanceof Blob) {
    targetBlob = response;
  }
  // ۳. مدیریت رشته Base64 (با استفاده از fetch برای پرفرمنس بالاتر)
  else if (typeof response === "string") {
    const sanitizedString = response.trim();
    const base64Content = sanitizedString.includes(",") 
      ? sanitizedString.split(",")[1] 
      : sanitizedString;

    // استفاده از fetch برای تبدیل بومی و سریع Base64 به Blob
    const responseData = await fetch(`data:${defaultMimeType};base64,${base64Content}`);
    targetBlob = await responseData.blob();
  } else {
    throw new Error("فرمت داده دریافتی برای تولید فایل قابل شناسایی نیست.");
  }

  // ۴. ایجاد تریگر دانلود
  const downloadUrl = URL.createObjectURL(targetBlob);
  const linkElement = document.createElement("a");
  linkElement.href = downloadUrl;
  linkElement.download = fileName;
  document.body.appendChild(linkElement);
  linkElement.click();
  document.body.removeChild(linkElement);

  // حذف ObjectURL با تأخیر بسیار کوتاه برای اطمینان از انجام دانلود در مرورگرهای مختلف
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 100);
};
