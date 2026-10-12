// src/features/svj/sendFileList/api/svj.service.ts
import type { PaginationParams } from '@/shared/types/api.types';
import type {
  GetSendFileListResponse,
  SalaryPayAction,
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
   * لغو پرداخت (ارسال به‌صورت FormData طبق مستندات سرور قبلی)
   */
  postSalaryCancel: (payload: SalaryPayAction) => {
    const formData = new FormData();
    formData.append('account', payload.account);
    formData.append('serial', payload.serial);
    formData.append('type', String(payload.type));

    return http.post<null>('/api/SalaryPay/Cancel', formData, {
      showSuccessToast: true,
      headers: {
        // حذف Content-Type پیش‌فرض JSON تا مرورگر خودش multipart/form-data به همراه boundary بسازد
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default salaryPayService;
