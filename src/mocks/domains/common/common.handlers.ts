import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import { mockCaptcha, mockPdfBlob } from './common.data';

export const commonHandlers = [
  http.get('/api/common/GetCaptcha', async () => {
    await delay();
    return HttpResponse.json({
      data: { captcha: mockCaptcha },
      isSuccess: true,
      statusCode: 0,
    });
  }),

  // ماک دانلود گزارش PDF
  http.post('/api/Common/Getpdf', async ({ request }) => {
    await delay();

    const formData = await request.formData();
    const acc = formData.get('acc');
    const serial = formData.get('serial');

    // در صورت نیاز به بررسی پارامترها
    if (!acc) {
      return new HttpResponse('Account number is required', { status: 400 });
    }

    return new HttpResponse(mockPdfBlob, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="salary-report-${serial || acc}.pdf"`,
      },
    });
  }),
];
