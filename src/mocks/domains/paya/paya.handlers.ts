import { http, HttpResponse } from 'msw';

import { delay } from '../../utils/mock.utils';
import { createReportHandlers } from '../report/report.mock.utils';
import {
  mockCheckStructureOk,
  mockPayaFileDetails,
  mockPayaFiles,
  mockPayaReportData,
} from './paya.data';

type PayaAction = 'confirm' | 'cancel';

const getPageParam = (
  value: string | null,
  fallback: number,
): number => {
  if (value === null || value.trim() === '') {
    return fallback;
  }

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

const readFormData = async (
  request: Request,
): Promise<FormData | null> => {
  try {
    return await request.formData();
  } catch {
    return null;
  }
};

const invalidFormResponse = () =>
  HttpResponse.json(
    {
      data: null,
      isSuccess: false,
      statusCode: 400,
      message: 'فرمت اطلاعات ارسالی نامعتبر است.',
    },
    { status: 400 },
  );

const handlePayaAction = async (
  request: Request,
  action: PayaAction,
) => {
  await delay();

  const formData = await readFormData(request);

  if (!formData) {
    return invalidFormResponse();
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

  const file = mockPayaFiles.find(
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
        message: 'فایل موردنظر پیدا نشد.',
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
        ? 'درخواست پرداخت با موفقیت تایید شد.'
        : 'درخواست پرداخت با موفقیت لغو شد.',
  });
};

export const payaHandlers = [
  ...createReportHandlers({
    reportDataEndpoint: '/api/Paya/GetReportData',
    receiptEndpoint: '/api/Paya/GetVJReceipt',
    data: mockPayaReportData,
  }),

  http.get('/api/Paya/GetSendFileList', async ({ request }) => {
    await delay();

    const url = new URL(request.url);
    const page = getPageParam(url.searchParams.get('page'), 1);
    const size = getPageParam(url.searchParams.get('size'), 10);
    const start = (page - 1) * size;

    return HttpResponse.json({
      data: {
        uploadedFile: mockPayaFiles.slice(start, start + size),
        totalCount: mockPayaFiles.length,
        page,
        size,
        totalPages: Math.ceil(mockPayaFiles.length / size),
        isBranchUser: false,
        isSonati: false,
      },
      isSuccess: true,
      statusCode: 0,
      message: 'لیست فایل‌های پایا با موفقیت دریافت شد.',
    });
  }),

  http.post('/api/Paya/GetListDetails', async ({ request }) => {
    await delay();

    const formData = await readFormData(request);

    if (!formData) {
      return invalidFormResponse();
    }

    const shebaNumber = getFormValue(formData, 'shebaNumber');
    const serial = getFormValue(formData, 'serial');

    if (!shebaNumber || !serial) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 400,
          message: 'شماره شبا و سریال الزامی هستند.',
        },
        { status: 400 },
      );
    }

    const file = mockPayaFiles.find(
      (item) =>
        item.shebaNumber === shebaNumber &&
        item.serial === serial,
    );

    const details = mockPayaFileDetails.find(
      (item) =>
        item.shebaNumber === shebaNumber &&
        item.serial === serial,
    );

    if (!file || !details) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 404,
          message: 'جزئیات فایل پایا پیدا نشد.',
        },
        { status: 404 },
      );
    }

    return HttpResponse.json({
      data: details.records,
      isSuccess: true,
      statusCode: 0,
      message: 'جزئیات فایل پایا با موفقیت دریافت شد.',
    });
  }),

  http.post('/api/Paya/Cancel', ({ request }) =>
    handlePayaAction(request, 'cancel'),
  ),

  http.post('/api/Paya/Confirm', ({ request }) =>
    handlePayaAction(request, 'confirm'),
  ),

    // بررسی ساختار فایل فرم ارسال پایا
  http.post('/api/Paya/PayaFileCheck', async ({ request }) => {
    await delay();

    const formData = await readFormData(request);

    if (!formData) {
      return invalidFormResponse();
    }

    const babat = getFormValue(formData, 'Babat');
    const file = formData.get('file');

    if (!babat) {
      return HttpResponse.json(
        {
          data: null,
          isSuccess: false,
          statusCode: 422,
          message: 'انتخاب بابت الزامی است.',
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
      message: 'ساختار فایل پایا با موفقیت بررسی شد.',
    });
  }),

  // ثبت نهایی فرم ارسال فایل پایا
  http.post('/api/Paya/Register', async ({ request }) => {
    await delay();

    const formData = await readFormData(request);

    if (!formData) {
      return invalidFormResponse();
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

    // در محیط ماک فقط وجود OTP بررسی می‌شود، نه اعتبار واقعی آن.
    return HttpResponse.json({
      data: null,
      isSuccess: true,
      statusCode: 0,
      message: 'فایل پایا با موفقیت ثبت شد.',
    });
  }),

];
