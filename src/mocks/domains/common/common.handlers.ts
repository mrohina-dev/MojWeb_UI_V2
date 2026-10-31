import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import { mockCaptcha } from './common.data';

export const commonHandlers = [
  http.get('/api/common/GetCaptcha', async () => {
    await delay();
    return HttpResponse.json({
      data: { captcha: mockCaptcha },
      isSuccess: true,
      statusCode: 0,
    });
  }),
];
