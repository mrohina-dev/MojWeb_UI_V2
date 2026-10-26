import { http, HttpResponse } from 'msw';
import { mockAuthResponse, mockBabat, mockCaptcha, mockCheckStructureOk, mockCredentials, mockFiles, mockPayTypes } from './data';

const delay = () => new Promise((resolve) => setTimeout(resolve, 350));

export const handlers = [
  http.get('/api/common/GetCaptcha', async () => {
    await delay();
    return HttpResponse.json({ data: { captcha: mockCaptcha }, isSuccess: true, statusCode: 0 });
  }),

  http.post('/api/User/Login', async ({ request }) => {
    await delay();
    const body = (await request.json()) as { username?: string; password?: string; captcha?: string };

    if (
      body.username !== mockCredentials.username ||
      body.password !== mockCredentials.password ||
      body.captcha !== mockCredentials.captcha
    ) {
      return HttpResponse.json({ message: 'نام کاربری، رمز عبور یا کد امنیتی نادرست است.' }, { status: 401 });
    }

    return HttpResponse.json({ data: mockAuthResponse, isSuccess: true, statusCode: 0 });
  }),

  http.get('/api/User/TokenIsValid', async () => {
    await delay();
    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),

  http.post('/api/User/RefreshToken', async () => {
    await delay();
    return HttpResponse.json({ data: mockAuthResponse, isSuccess: true, statusCode: 0 });
  }),

  http.get('/api/User/Logout', async () => {
    await delay();
    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),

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
   // دریافت نوع واریز (PayTypes)
  http.get('/api/SalaryPay/GetPayType', async () => {
    await delay();
    return HttpResponse.json({
      data: mockPayTypes,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  // دریافت بابت‌ها (Babat)
  http.get('/api/Satna/GetBabat', async () => {
    await delay();
    return HttpResponse.json({
      data: mockBabat,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  // بررسی ساختار فایل (بدون استفاده از any)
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
      // اگر فرمت درخواست به هر دلیلی FormData نبود، عبور می‌کنیم یا ارور می‌دهیم
    }

    return HttpResponse.json({ data: mockCheckStructureOk, isSuccess: true, statusCode: 0 });
  }),

  // ارسال نهایی فایل (بدون استفاده از any)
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
        return HttpResponse.json({ message: 'اطلاعات فرم ناقص یا نامعتبر است.' }, { status: 422 });
      }
    } catch {
      return HttpResponse.json({ message: 'اطلاعات فرم نامعتبر است.' }, { status: 400 });
    }

    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),
];
