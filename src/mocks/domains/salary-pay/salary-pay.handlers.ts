import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import {
  mockBabat,
  mockCheckStructureOk,
  mockDefaultSalaryDetails,
  mockFiles,
  mockPayTypes,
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
    });
  }),

  http.post('/api/SalaryPay/Cancel', async () => {
    await delay();
    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),

  http.get('/api/SalaryPay/GetPayType', async () => {
    await delay();
    return HttpResponse.json({
      data: mockPayTypes,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  http.get('/api/Satna/GetBabat', async () => {
    await delay();
    return HttpResponse.json({
      data: mockBabat,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  http.post('/api/SalaryPay/fileCheck', async ({ request }) => {
    await delay();
    try {
      const form = await request.formData();
      const payType = form.get('PayType');
      const fileType = form.get('FileType');
      const babat = form.get('Babat');
      const file = form.get('file');

      if (!payType || !fileType || !babat || !file) {
        return HttpResponse.json(
          { message: 'پارامترهای بررسی ساختار ناقص هستند.' },
          { status: 400 }
        );
      }
    } catch {
      // فرمت غیراز FormData
    }

    return HttpResponse.json({
      data: mockCheckStructureOk,
      isSuccess: true,
      statusCode: 0,
    });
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
          { message: 'اطلاعات فرم ناقص یا نامعتبر است.' },
          { status: 422 }
        );
      }
    } catch {
      return HttpResponse.json(
        { message: 'اطلاعات فرم نامعتبر است.' },
        { status: 400 }
      );
    }

    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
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
];
