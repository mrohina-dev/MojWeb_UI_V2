import type {
  ApiPostAction,
  PaginationParams,
} from '@/shared/types/api.types';
import { http } from '@/shared/services/http/http-service';

import type {
  SvjGetDataWithAcc,
} from '../types/salary-pay.types';
import type { SendFileListResponse } from '@/features/send-file-list/types/send-file.types';

export const salaryPayService = {
  getSendFileList: (params: PaginationParams) =>
    http.get<SendFileListResponse>(
      '/api/SalaryPay/GetSendFileList',
      { params },
    ),

  postSalaryCancel: (payload: ApiPostAction) => {
    const formData = new FormData();

    formData.append('account', payload.account);
    formData.append('serial', payload.serial);
    formData.append('type', '1');

    return http.post<null>('/api/SalaryPay/Cancel', formData, {
      showSuccessToast: true,
    });
  },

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
    formData.append('index', '0');

    return http.post<SvjGetDataWithAcc[]>(
      '/api/SalaryPay/GetDataWithAcc',
      formData,
    );
  },
};

export default salaryPayService;
