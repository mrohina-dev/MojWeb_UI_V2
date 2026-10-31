import { http, HttpResponse } from 'msw';
import { delay } from '../../utils/mock.utils';
import { mockAuthResponse, mockCredentials } from './auth.data';

export const authHandlers = [
  http.post('/api/User/Login', async ({ request }) => {
    await delay();
    const body = (await request.json()) as {
      username?: string;
      password?: string;
      captcha?: string;
    };

    if (
      body.username !== mockCredentials.username ||
      body.password !== mockCredentials.password ||
      body.captcha !== mockCredentials.captcha
    ) {
      return HttpResponse.json(
        { message: 'نام کاربری، رمز عبور یا کد امنیتی نادرست است.' },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      data: mockAuthResponse,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  http.get('/api/User/TokenIsValid', async () => {
    await delay();
    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),

  http.post('/api/User/RefreshToken', async () => {
    await delay();
    return HttpResponse.json({
      data: mockAuthResponse,
      isSuccess: true,
      statusCode: 0,
    });
  }),

  http.get('/api/User/Logout', async () => {
    await delay();
    return HttpResponse.json({ data: null, isSuccess: true, statusCode: 0 });
  }),
];
