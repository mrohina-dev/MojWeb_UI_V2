export const mockCredentials = {
  username: 'admin',
  password: '123456',
  captcha: '1234',
};

export const mockAuthResponse = {
  token: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
  expiration: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
};
