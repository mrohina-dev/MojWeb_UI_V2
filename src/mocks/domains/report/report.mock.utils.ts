import { http, HttpResponse } from 'msw';

import { delay } from '../../utils/mock.utils';
import type { ReportDataItem } from '@/features/reporting/types/report-data.types';

interface CreateReportHandlersOptions {
  reportDataEndpoint: string;
  receiptEndpoint: string;
  data: readonly ReportDataItem[];
}

const STATUS_LABELS: Record<string, string> = {
  SUCCESS: 'ارسال موفق',
  FAILED: 'ارسال ناموفق',
  RUNNING: 'در حال اجرا',
  SYSTEM_ERROR: 'خطای سیستمی',
};

const getFormValue = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

const createReceiptPdf = (id: string): Blob => {
  const streamContent = [
    'BT',
    '/F1 14 Tf',
    '50 700 Td',
    `(Receipt ID: ${id}) Tj`,
    'ET',
  ].join('\n');

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    [
      '<< /Type /Page /Parent 2 0 R',
      '/MediaBox [0 0 595 842]',
      '/Resources << /Font << /F1 5 0 R >> >>',
      '/Contents 4 0 R >>',
    ].join(' '),
    `<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;

  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';

  for (const offset of offsets.slice(1)) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }

  pdf += [
    'trailer',
    `<< /Size ${objects.length + 1} /Root 1 0 R >>`,
    'startxref',
    String(xrefOffset),
    '%%EOF',
  ].join('\n');

  return new Blob([pdf], { type: 'application/pdf' });
};

export const createReportHandlers = ({
  reportDataEndpoint,
  receiptEndpoint,
  data,
}: CreateReportHandlersOptions) => [
  http.post(reportDataEndpoint, async ({ request }) => {
    await delay();

    let formData: FormData;

    try {
      formData = await request.formData();
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'فرمت اطلاعات جستجو نامعتبر است.',
        },
        { status: 400 },
      );
    }

    const serial = getFormValue(formData, 'Serial');
    const desAccNumber = getFormValue(formData, 'DesAccNumber');
    const firstName = getFormValue(formData, 'FirstName').toLowerCase();
    const lastName = getFormValue(formData, 'LastName').toLowerCase();

    const rawStatus = getFormValue(formData, 'Vaziat').toUpperCase();
    const paymentStatus = STATUS_LABELS[rawStatus] ?? rawStatus;

    if (!serial) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'شماره سریال الزامی است.',
        },
        { status: 422 },
      );
    }

    const results = data.filter((item) => {
      if (item.serial !== serial) return false;

      // در پایا این فیلد شامل شباست و در ساتنا شماره حساب؛
      // نام فیلد API در هر دو حالت DesAccNumber باقی می‌ماند.
      if (desAccNumber && item.desAccNumber !== desAccNumber) {
        return false;
      }

      if (firstName && !item.firstName.toLowerCase().includes(firstName)) {
        return false;
      }

      if (lastName && !item.lastName.toLowerCase().includes(lastName)) {
        return false;
      }

      if (paymentStatus && item.paymentStatus !== paymentStatus) {
        return false;
      }

      return true;
    });

    return HttpResponse.json({
      data: results,
      isSuccess: true,
      statusCode: 0,
      message: 'اطلاعات گزارش با موفقیت دریافت شد.',
    });
  }),

  http.post(receiptEndpoint, async ({ request }) => {
    await delay();

    let formData: FormData;

    try {
      formData = await request.formData();
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'فرمت اطلاعات ارسالی نامعتبر است.',
        },
        { status: 400 },
      );
    }

    const id = getFormValue(formData, 'Id');

    if (!id) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'شناسه رسید (Id) الزامی است.',
        },
        { status: 422 },
      );
    }

    return new HttpResponse(createReceiptPdf(id), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="receipt-${id}.pdf"`,
      },
    });
  }),
];
