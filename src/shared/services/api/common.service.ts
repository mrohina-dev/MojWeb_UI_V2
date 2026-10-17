import { http } from '@/shared/services/http/http-service';
import type { ApiPostAction } from '@/shared/types/api.types';

export const commonService = {

  postCommonGetpdf: (payload: ApiPostAction) => {
    const formData = new FormData();
    formData.append('acc', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/Common/GetPdf', formData, {
      showSuccessToast: true,
      headers: {
        // حذف Content-Type پیش‌فرض JSON تا مرورگر خودش multipart/form-data به همراه boundary بسازد
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default commonService;
