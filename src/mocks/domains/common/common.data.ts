import { mockCredentials } from '../auth/auth.data';

export const mockCaptcha =
  'data:image/svg+xml;base64,' +
  btoa(
    `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="48"><rect width="150" height="48" fill="#e8eef8"/><text x="75" y="32" text-anchor="middle" font-size="24" font-family="sans-serif" fill="#193b70">${mockCredentials.captcha}</text></svg>`
  );


// مینیمال‌ترین بایت‌های یک فایل PDF معتبر جهت تست دانلود
const minimalPdfBase64 =
  'JVBERi0xLjcNCiW1tbW1DQoxIDAgb2JqDQo8PA0KL1R5cGUgL0NhdGFsb2cNCi9QYWdlcyAyIDAgUg0KPj4NCmVuZG9iag0KMiAwIG9iag0KPDANCi9UeXBlIC9QYWdlcw0KL0tpZHMgWzMgMCBSXQ0KL0NvdW50IDENCj4+DQplbmRvYmoNCjMgMCBvYmoNCjw8DQovVHlwZSAvUGFnZQ0KL1BhcmVudCAyIDAgUg0KL01lZGlhQm94IFswIDAgNjEyIDc5Ml0NCi9Db250ZW50cyA0IDAgUg0KPj4NCmVuZG9iag0KNCAwIG9iag0KPDANCi9MZW5ndGggNTYNCj4+DQpzdHJlYW0NCkJUDQovRjEgMjQgVGYNCjEwMCA3MDAgVGRODQooU2FsYXJ5IFBheSBNb2NrIFJlcG9ydCkgVGoNCkVUDQplbmRzdHJlYW0NCmVuZG9iag0KeHJlZg0KMCA1DQowMDAwMDAwMDAwIDY1NTM1IGYNCjAwMDAwMDAwMTggMDAwMDAgbg0KMDAwMDAwMDA3NyAwMDAwMCBuDQowMDAwMDAwMTMwIDAwMDAwIG4NCjAwMDAwMDAyMjUgMDAwMDAgbg0KdHJhaWxlcg0KPDANCi9TaXplIDUNCi9Sb290IDEgMCBSDQo+Pg0Kc3RhcnR4cmVmDQozMzENCiUlRU9GDQo=';

export const mockPdfBlob = new Blob(
  [Uint8Array.from(atob(minimalPdfBase64), (c) => c.charCodeAt(0))],
  { type: 'application/pdf' }
);
