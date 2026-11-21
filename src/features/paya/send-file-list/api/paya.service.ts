import type { SendFileListResponse } from '@/features/send-file-list/types/send-file.types';
import { http } from '@/shared/services/http/http-service';
import type {
  ApiPostAction,
  PaginationParams,
} from '@/shared/types/api.types';

import type {
  PayaFileDetail,
  PayaGetListDetailsPayload,
} from '../types/paya-file-details.types';

export const payaService = {
  getSendFileList: (params: PaginationParams) =>
    http.get<SendFileListResponse>(
      '/api/Paya/GetSendFileList',
      { params },
    ),

  postPayaCancel: (payload: ApiPostAction) => {
    const formData = new FormData();

    formData.append('account', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/Paya/Cancel', formData, {
      showSuccessToast: true,
    });
  },

  postPayaConfirm: (payload: ApiPostAction) => {
    const formData = new FormData();

    formData.append('account', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/Paya/Confirm', formData, {
      showSuccessToast: true,
    });
  },

  postPayaGetListDetails: (
    payload: PayaGetListDetailsPayload,
  ) => {
    const formData = new FormData();

    formData.append('shebaNumber', payload.shebaNumber);
    formData.append('serial', payload.serial);

    return http.post<PayaFileDetail[]>(
      '/api/Paya/GetListDetails',
      formData,
    );
  },
};

export default payaService;
