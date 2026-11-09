import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import {
  mockAccountBalance,
  mockBabat,
  mockCheckStructureOk,
  mockDefaultSalaryDetails,
  mockFiles,
  mockPayTypes,
  mockReportData,
  mockSalaryDetails,
} from './salary-pay.data';

export const salaryPayHandlers = [
  http.get('/api/SalaryPay/GetSendFileList', async ({ request }) => {
    await delay();
    const url = new URL(request.url);
    const page = Math.max(Number(url.searchParams.get('page') ?? 1), 1);
    const size = Math.max(Number(url.searchParams.get('size') ?? 10), 1);
    const start = (page - 1) * size;

    return HttpResponse.json({
      data: {
        uploadedFile: mockFiles.slice(start, start + size),
        totalCount: mockFiles.length,
        page,
        size,
        totalPages: Math.ceil(mockFiles.length / size),
        isBranchUser: false,
        isSonati: false,
      },
      isSuccess: true,
      statusCode: 0,
      message: 'لیست فایل‌ها با موفقیت دریافت شد',
    });
  }),

  http.post('/api/SalaryPay/Cancel', async ({ request }) => {
    await delay();

    let account = '';
    let serial = '';

    try {
      const formData = await request.formData();
      account = String(formData.get('account') ?? '');
      serial = String(formData.get('serial') ?? '');

      if (!account || !serial) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 400,
            message: 'اطلاعات درخواست جهت لغو (شماره حساب و سریال) ناقص است.',
          },
          { status: 400 }
        );
      }

      // استفاده از account و serial برای یافتن دقیق رکورد و به‌روزرسانی وضعیت در دیتای ماک
      const targetFile = mockFiles.find(
        (f) => f.serial === serial && (f.accNumber === account || !f.accNumber)
      );
      if (targetFile) {
        targetFile.statusName = 'لغو درخواست';
      }
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'فرمت داده‌های ارسالی نامعتبر است.',
        },
        { status: 400 }
      );
    }

    return HttpResponse.json({
      data: null,
      isSuccess: true,
      statusCode: 0,
      message: 'درخواست پرداخت با موفقیت لغو شد.',
    });
  }),

  http.post('/api/SalaryPay/Confirm', async ({ request }) => {
    await delay();

    let account = '';
    let serial = '';

    try {
      const formData = await request.formData();
      account = String(formData.get('account') ?? '');
      serial = String(formData.get('serial') ?? '');

      if (!account || !serial) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 400,
            message: 'اطلاعات درخواست جهت تایید (شماره حساب و سریال) ناقص است.',
          },
          { status: 400 }
        );
      }

      // استفاده از account و serial برای یافتن دقیق رکورد و تغییر وضعیت در دیتای ماک
      const targetFile = mockFiles.find(
        (f) => f.serial === serial && (f.accNumber === account || !f.accNumber)
      );
      if (targetFile) {
        targetFile.statusName = 'تایید شده';
      }
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'فرمت داده‌های ارسالی نامعتبر است.',
        },
        { status: 400 }
      );
    }

    return HttpResponse.json({
      data: null,
      isSuccess: true,
      statusCode: 0,
      message: 'درخواست پرداخت با موفقیت تایید شد.',
    });
  }),

  http.get('/api/SalaryPay/GetPayType', async () => {
    await delay();
    return HttpResponse.json({
      data: mockPayTypes,
      isSuccess: true,
      statusCode: 0,
      message: 'انواع پرداخت با موفقیت دریافت شد',
    });
  }),

  http.get('/api/Satna/GetBabat', async () => {
    await delay();
    return HttpResponse.json({
      data: mockBabat,
      isSuccess: true,
      statusCode: 0,
      message: 'اطلاعات بابت با موفقیت دریافت شد',
    });
  }),

  http.post('/api/SalaryPay/fileCheck', async ({ request }) => {
    await delay();
    try {
      const form = await request.formData();
      const payType = form.get('PayType');
      const fileType = form.get('FileType');
      const babat = form.get('Babat');

      // فقط فیلدهای متنی (PayType, FileType, Babat) را چک می‌کنیم
      if (!payType || !fileType || !babat) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 400,
            message: 'پارامترهای اصلی فرم ناقص هستند.',
          },
          { status: 400 }
        );
      }
    } catch {
      // اگر مشکل در پارس فرم‌دیتا بود (در حالت عادی ماک، این بخش نباید اجرا شود)
    }

    // بازگشت موفقیت‌آمیز بدون توجه به وجود فایل
    return HttpResponse.json({
      data: mockCheckStructureOk,
      isSuccess: true,
      statusCode: 0,
      message: 'ساختار فایل با موفقیت بررسی شد',
    });
  }),

  http.post('/api/SalaryPay/Register', async ({ request }) => {
    await delay();

    try {
      const formData = await request.formData();

      const account = String(formData.get('Account') ?? '').trim();
      const serial = String(formData.get('Serial') ?? '').trim();
      const sumPrice = String(formData.get('SumPrice') ?? '').trim();
      const totalCount = String(formData.get('TotalCount') ?? '').trim();
      const otp = String(formData.get('Otp') ?? '').trim();

      if (!account || !serial || !sumPrice || !totalCount || !otp) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 422,
            message: 'اطلاعات ثبت فایل ناقص است.',
          },
          { status: 422 }
        );
      }

      if (!/^\d+$/.test(sumPrice) || Number(sumPrice) <= 0) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 422,
            message: 'مبلغ کل فایل نامعتبر است.',
          },
          { status: 422 }
        );
      }

      if (!/^\d+$/.test(totalCount) || Number(totalCount) <= 0) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 422,
            message: 'تعداد رکوردهای فایل نامعتبر است.',
          },
          { status: 422 }
        );
      }

      if (!/^\d{4,8}$/.test(otp)) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 422,
            message: 'رمز امنیتی واردشده نامعتبر است.',
          },
          { status: 422 }
        );
      }

      const duplicateFile = mockFiles.some(
        (item) => item.accNumber === account && item.serial === serial
      );

      if (duplicateFile) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 409,
            message: 'این فایل قبلاً ثبت شده است.',
          },
          { status: 409 }
        );
      }

      const nextId =
        mockFiles.length > 0
          ? Math.max(...mockFiles.map((item) => Number(item.id) || 0)) + 1
          : 1;

      mockFiles.unshift({
        id: nextId,
        accNumber: account,
        shebaNumber: '',
        count: Number(totalCount),
        createDate: new Intl.DateTimeFormat('fa-IR-u-nu-latn', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date()),
        serial,
        statusName: 'ثبت شده',
        sumPrice: Number(sumPrice),
      });

      return HttpResponse.json({
        data: null,
        isSuccess: true,
        statusCode: 0,
        message: 'فایل با موفقیت ثبت شد.',
      });
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'فرمت اطلاعات ارسالی نامعتبر است.',
        },
        { status: 400 }
      );
    }
  }),

  http.post('/api/Svj/SubmitSendFile', async ({ request }) => {
    await delay();
    try {
      const form = await request.formData();
      const payTypes = form.get('payTypes');
      const babatType = form.get('babatType');
      const fileFormat = form.get('fileFormat');
      const acceptTerms = form.get('acceptTerms');
      const file = form.get('file');

      if (!payTypes || !babatType || !fileFormat || acceptTerms !== 'true' || !file) {
        return HttpResponse.json(
          {
            data: null,
            isSuccess: false,
            statusCode: 422,
            message: 'اطلاعات فرم ناقص یا نامعتبر است.',
          },
          { status: 422 }
        );
      }
    } catch {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'اطلاعات فرم نامعتبر است.',
        },
        { status: 400 }
      );
    }

    return HttpResponse.json({
      data: null,
      isSuccess: true,
      statusCode: 0,
      message: 'فایل با موفقیت ارسال و ثبت شد.',
    });
  }),

  http.post('/api/SalaryPay/GetDataWithAcc', async ({ request }) => {
    await delay();
    let serial = '';

    try {
      const formData = await request.formData();
      serial = String(formData.get('serial') ?? '');
    } catch {
      // استفاده از مقدار پیش‌فرض در صورت خطا در FormData
    }

    const details = mockSalaryDetails[serial] ?? mockDefaultSalaryDetails;

    return HttpResponse.json({
      data: details,
      isSuccess: true,
      statusCode: 0,
      message: 'اطلاعات با موفقیت دریافت شد',
    });
  }),

  http.get('/api/SalaryPay/GetAccountBalance', async () => {
    await delay();

    return HttpResponse.json({
      data: mockAccountBalance,
      isSuccess: true,
      statusCode: 0,
      message: 'مانده حساب با موفقیت دریافت شد',
    });
  }),

  http.post('/api/SalaryPay/GetReportData', async ({ request }) => {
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
        { status: 400 }
      );
    }

    const getText = (key: string): string => {
      const value = formData.get(key);
      return typeof value === 'string' ? value.trim() : '';
    };

    const serial = getText('Serial');
    const desAccNumber = getText('DesAccNumber');
    const firstName = getText('FirstName').toLowerCase();
    const lastName = getText('LastName').toLowerCase();
    const vaziat = getText('Vaziat').toUpperCase();

    if (!serial) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'شماره سریال الزامی است.',
        },
        { status: 422 }
      );
    }

    const results = mockReportData.filter((item) => {
      if (item.serial !== serial) return false;

      if (desAccNumber && item.desAccNumber !== desAccNumber) {
        return false;
      }

      if (firstName && !item.firstName.toLowerCase().includes(firstName)) {
        return false;
      }

      if (lastName && !item.lastName.toLowerCase().includes(lastName)) {
        return false;
      }

      if (vaziat && item.paymentStatus.toUpperCase() !== vaziat) {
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

  http.post('/api/SalaryPay/GetVJReceipt', async ({ request }) => {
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
        { status: 400 }
      );
    }

    const id = String(formData.get('Id') ?? '').trim();

    if (!id) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'شناسه رسید (Id) الزامی است.',
        },
        { status: 422 }
      );
    }

    // ساخت محتوای استاندارد PDF نمونه
    const textContent = `Receipt ID: ${id}`;
    const streamContent = `BT\n/F1 14 Tf\n50 700 Td\n(${textContent}) Tj\nET`;
    const streamLength = streamContent.length;

    const samplePdf = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>
endobj
4 0 obj
<< /Length ${streamLength} >>
stream
${streamContent}
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000267 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
${338 + streamLength}
%%EOF`;

    // ارسال پاسخ به شکل Blob باینری کامل و استاندارد
    const blob = new Blob([samplePdf], { type: 'application/pdf' });
    return new HttpResponse(blob, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="receipt-${id}.pdf"`,
      },
    });
  }),
];
