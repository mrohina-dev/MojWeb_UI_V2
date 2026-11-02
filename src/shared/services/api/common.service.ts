import { http } from '@/shared/services/http/http-service';
import type { ApiPostAction } from '@/shared/types/api.types';

export const commonService = {
  postCommonGetpdf: (payload: ApiPostAction) => {
    const formData = new FormData();
    formData.append('acc', payload.account);
    formData.append('serial', payload.serial);

    return http.post<Blob>('/api/Common/GetPdf', formData, {
      responseType: 'blob',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default commonService;
