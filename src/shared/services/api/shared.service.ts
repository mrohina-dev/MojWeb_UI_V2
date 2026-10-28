import { http } from '@/shared/services/http/http-service';

export const sharedService = {
  getAccountBalance: () => {
    return http.get<string>('/api/SalaryPay/GetAccountBalance');
  },
};

export default sharedService;
