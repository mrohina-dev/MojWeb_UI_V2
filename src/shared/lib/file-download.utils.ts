/**
 * دانلود عمومی فایل‌ها در مرورگر
 * پشتیبانی از Blob، ArrayBuffer، رشته Base64 و پاسخ‌های wrapper مانند AxiosResponse
 */
export const handleDownloadResponse = async (
  response: unknown,
  fileName: string,
  defaultMimeType = 'application/pdf',
): Promise<void> => {
  if (response == null) return;

  // باز کردن wrapperهایی مانند AxiosResponse
  if (
    typeof response === 'object' &&
    response !== null &&
    'data' in response
  ) {
    return handleDownloadResponse(
      response.data,
      fileName,
      defaultMimeType,
    );
  }

  let blob: Blob;

  if (response instanceof Blob) {
    blob = response;
  } else if (response instanceof ArrayBuffer) {
    blob = new Blob([response], { type: defaultMimeType });
  } else if (typeof response === 'string') {
    const value = response.trim();
    const base64Content = value.includes(',')
      ? value.slice(value.indexOf(',') + 1)
      : value;

    const base64Response = await fetch(
      `data:${defaultMimeType};base64,${base64Content}`,
    );

    if (!base64Response.ok) {
      throw new Error('تبدیل فایل Base64 به Blob انجام نشد.');
    }

    blob = await base64Response.blob();
  } else {
    throw new Error('فرمت دادهٔ دریافتی برای دانلود قابل شناسایی نیست.');
  }

  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');

  try {
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();

    // کمی تأخیر برای اطمینان از شروع دانلود در مرورگر
    window.setTimeout(() => {
      URL.revokeObjectURL(downloadUrl);
    }, 100);
  }
};
