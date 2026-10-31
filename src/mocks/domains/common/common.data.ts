import { mockCredentials } from '../auth/auth.data';

export const mockCaptcha =
  'data:image/svg+xml;base64,' +
  btoa(
    `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="48"><rect width="150" height="48" fill="#e8eef8"/><text x="75" y="32" text-anchor="middle" font-size="24" font-family="sans-serif" fill="#193b70">${mockCredentials.captcha}</text></svg>`
  );
