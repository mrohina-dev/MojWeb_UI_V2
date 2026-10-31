import { authHandlers } from './domains/auth/auth.handlers';
import { commonHandlers } from './domains/common/common.handlers';
import { salaryPayHandlers } from './domains/salary-pay/salary-pay.handlers';

export const handlers = [
  ...authHandlers,
  ...commonHandlers,
  ...salaryPayHandlers,
];
