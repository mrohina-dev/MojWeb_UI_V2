import { http, HttpResponse } from 'msw';

import { delay } from '../../utils/mock.utils';
import { createReportHandlers } from '../report/report.mock.utils';
import { mockSatnaFileDetails, mockSatnaFiles, mockSatnaReportData, mockCheckStructureOk } from './satna.data';

type SatnaAction = 'confirm' | 'cancel';

const getPageParam = (
  value: string | null,
  fallback: number,
): number => {
  const parsed = Number(value);

  return Number.isFinite(parsed) && parsed >= 1
    ? Math.floor(parsed)
    : fallback;
};

const getFormValue = (
  formData: FormData,
  key: string,
): string => {
  const value = formData.get(key);

  return typeof value === 'string' ? value.trim() : '';
};

const handleSatnaAction = async (
  request: Request,
  action: SatnaAction,
) => {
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

  const account = getFormValue(formData, 'account');
  const serial = getFormValue(formData, 'serial');

  if (!account || !serial) {
    return HttpResponse.json(
      {
        data: null,
        isSuccess: false,
        statusCode: 400,
        message: 'شماره حساب و سریال الزامی هستند.',
      },
      { status: 400 },
    );
  }

  const file = mockSatnaFiles.find(
    (item) =>
      item.accNumber === account &&
      item.serial === serial,
  );

  if (!file) {
    return HttpResponse.json(
      {
        data: null,
        isSuccess: false,
        statusCode: 404,
        message: 'فایل موردنظر در ساتنا پیدا نشد.',
      },
      { status: 404 },
    );
  }

  file.statusName =
    action === 'confirm' ? 'تایید شده' : 'لغو درخواست';

  return HttpResponse.json({
    data: null,
    isSuccess: true,
    statusCode: 0,
    message:
      action === 'confirm'
        ? 'درخواست پرداخت ساتنا با موفقیت تایید شد.'
        : 'درخواست پرداخت ساتنا با موفقیت لغو شد.',
  });
};

export const satnaHandlers = [
  ...createReportHandlers({
    reportDataEndpoint: '/api/Satna/GetReportData',
    receiptEndpoint: '/api/Satna/GetVJReceipt',
    data: mockSatnaReportData,
  }),

  // دریافت لیست فایل‌های ارسال ساتنا با صفحه‌بندی
  http.get('/api/Satna/GetSendFileList', async ({ request }) => {
    await delay();

    const url = new URL(request.url);
    const page = getPageParam(url.searchParams.get('page'), 1);
    const size = getPageParam(url.searchParams.get('size'), 10);
    const start = (page - 1) * size;

    return HttpResponse.json({
      data: {
        uploadedFile: mockSatnaFiles.slice(start, start + size),
        totalCount: mockSatnaFiles.length,
        page,
        size,
        totalPages: Math.ceil(mockSatnaFiles.length / size),
        isBranchUser: false,
        isSonati: false,
      },
      isSuccess: true,
      statusCode: 0,
      message: 'لیست فایل‌های ساتنا با موفقیت دریافت شد.',
    });
  }),

  // لغو پرداخت ساتنا
  http.post('/api/Satna/Cancel', ({ request }) =>
    handleSatnaAction(request, 'cancel'),
  ),

  // تایید پرداخت ساتنا (هم مسیر اختصاصی Satna و هم در صورت فراخوانی Paya/Confirm)
  http.post('/api/Satna/Confirm', ({ request }) =>
    handleSatnaAction(request, 'confirm'),
  ),

  http.post('/api/Satna/GetListDetails', async ({ request }) => {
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

    const shebaNumber = getFormValue(formData, 'shebaNumber');
    const serial = getFormValue(formData, 'serial');

    if (!shebaNumber || !serial) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'شماره شبا و سریال الزامی هستند.',
        },
        { status: 422 },
      );
    }

    const file = mockSatnaFiles.find(
      (item) =>
        item.shebaNumber === shebaNumber &&
        item.serial === serial,
    );

    if (!file) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 404,
          message: 'فایل موردنظر در ساتنا پیدا نشد.',
        },
        { status: 404 },
      );
    }

    const details = mockSatnaFileDetails
      .filter(
        (item) =>
          item.accNumber === file.accNumber &&
          item.serial === file.serial,
      )
      .map(({ desShebaNumber, personName, price }) => ({
        desShebaNumber,
        personName,
        price,
      }));

    return HttpResponse.json({
      data: details,
      isSuccess: true,
      statusCode: 0,
      message: 'جزئیات فایل ساتنا با موفقیت دریافت شد.',
    });
  }),

  // بررسی ساختار فایل فرم ارسال ساتنا
  http.post('/api/Satna/SatnaFileCheck', async ({ request }) => {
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

    const payType = getFormValue(formData, 'PayType');
    const babat = getFormValue(formData, 'Babat');
    const file = formData.get('file');

    // مقادیر صفر نیز معتبرند؛ چون getFormValue رشته برمی‌گرداند.
    if (!payType || !babat) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'نوع پرداخت و بابت الزامی هستند.',
        },
        { status: 422 },
      );
    }

    if (!file || typeof file === 'string' || file.size === 0) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'لطفاً یک فایل غیرخالی انتخاب کنید.',
        },
        { status: 422 },
      );
    }

    return HttpResponse.json({
      data: mockCheckStructureOk,
      isSuccess: true,
      statusCode: 0,
      message: 'ساختار فایل ساتنا با موفقیت بررسی شد.',
    });
  }),

  // ثبت نهایی فرم ارسال فایل ساتنا
  http.post('/api/Satna/Register', async ({ request }) => {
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

    const account = getFormValue(formData, 'Account');
    const serial = getFormValue(formData, 'Serial');
    const sumPrice = getFormValue(formData, 'SumPrice');
    const totalCount = getFormValue(formData, 'TotalCount');
    const otp = getFormValue(formData, 'Otp');

    if (!account || !serial || !sumPrice || !totalCount || !otp) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message:
            'شماره حساب، سریال، مبلغ کل، تعداد رکوردها و رمز یک‌بارمصرف الزامی هستند.',
        },
        { status: 422 },
      );
    }

    const parsedSumPrice = Number(sumPrice);
    const parsedTotalCount = Number(totalCount);

    if (
      !Number.isFinite(parsedSumPrice) ||
      parsedSumPrice <= 0 ||
      !Number.isSafeInteger(parsedTotalCount) ||
      parsedTotalCount <= 0
    ) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message:
            'مبلغ کل باید عددی مثبت و تعداد رکوردها باید عدد صحیح مثبت باشد.',
        },
        { status: 422 },
      );
    }

    // اطلاعات ثبت باید با خروجی بررسی ساختار فایل مطابقت داشته باشد.
    if (
      account !== mockCheckStructureOk.Account ||
      serial !== mockCheckStructureOk.Serial ||
      sumPrice !== mockCheckStructureOk.SumPrice ||
      totalCount !== mockCheckStructureOk.TotalCount
    ) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message:
            'اطلاعات ثبت با نتیجهٔ بررسی ساختار فایل مطابقت ندارد.',
        },
        { status: 422 },
      );
    }

    // در ماک فقط وجود رمز بررسی می‌شود؛ اعتبارسنجی واقعی OTP انجام نمی‌شود.
    return HttpResponse.json({
      data: null,
      isSuccess: true,
      statusCode: 0,
      message: 'فایل ساتنا با موفقیت ثبت شد.',
    });
  }),
];
