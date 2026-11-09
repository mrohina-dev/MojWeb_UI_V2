import type { ApiPostAction, PaginationParams } from '@/shared/types/api.types';
import type {
  GetSendFileListResponse,
  SvjGetDataWithAcc,
} from '../types/salary-pay.types';
import { http } from '@/shared/services/http/http-service';

export const salaryPayService = {
  /**
   * دریافت لیست فایل‌های ارسالی
   * نمونه درخواست: /api/SalaryPay/GetSendFileList?size=10
   */
  getSendFileList: (params?: PaginationParams) => {
    return http.get<GetSendFileListResponse>('/api/SalaryPay/GetSendFileList', {
      params,
    });
  },

  /**
   * لغو پرداخت (ارسال به‌صورت FormData طبق مستندات )
   */
  postSalaryCancel: (payload: ApiPostAction) => {
    const formData = new FormData();
    formData.append('account', payload.account);
    formData.append('serial', payload.serial);
    formData.append('type', "1");

    return http.post<null>('/api/SalaryPay/Cancel', formData, {
      showSuccessToast: true,
    });
  },

  /**
 * تایید پرداخت
 */
  postSalaryConfirm: (payload: ApiPostAction) => {
    const formData = new FormData();
    formData.append('account', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/SalaryPay/Confirm', formData, {
      showSuccessToast: true,
    });
  },

  postSalaryGetDataWithAcc: (payload: ApiPostAction) => {
    const formData = new FormData();
    formData.append('acc', payload.account);
    formData.append('serial', payload.serial);
    formData.append('index', "0");

    return http.post<SvjGetDataWithAcc[]>('/api/SalaryPay/GetDataWithAcc', formData, {
    });
  },
};

export default salaryPayService;
