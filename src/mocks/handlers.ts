import { authHandlers } from './domains/auth/auth.handlers';
import { commonHandlers } from './domains/common/common.handlers';
import { salaryPayHandlers } from './domains/salary-pay/salary-pay.handlers';
import { payaHandlers } from './domains/paya/paya.handlers';
import { satnaHandlers } from './domains/satna/satna.handlers';

export const handlers = [
  ...authHandlers,
  ...commonHandlers,
  ...salaryPayHandlers,
  ...payaHandlers,
  ...satnaHandlers,
];
