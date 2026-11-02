import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import {
  mockAccountBalance,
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

];
