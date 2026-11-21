import type { SendFileListResponse } from '@/features/send-file-list/types/send-file.types';
import { http } from '@/shared/services/http/http-service';
import type {
  ApiPostAction,
  PaginationParams,
} from '@/shared/types/api.types';

import type {
  SatnaFileDetail,
  SatnaGetListDetailsPayload,
} from '../types/satna-file-details.types';

export const satnaService = {
  getSendFileList: (params: PaginationParams) =>
    http.get<SendFileListResponse>(
      '/api/Satna/GetSendFileList',
      { params },
    ),

  postSatnaCancel: (payload: ApiPostAction) => {
    const formData = new FormData();

    formData.append('account', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/Satna/Cancel', formData, {
      showSuccessToast: true,
    });
  },

  postSatnaConfirm: (payload: ApiPostAction) => {
    const formData = new FormData();

    formData.append('account', payload.account);
    formData.append('serial', payload.serial);

    return http.post<null>('/api/Satna/Confirm', formData, {
      showSuccessToast: true,
    });
  },

  postSatnaGetListDetails: (
    payload: SatnaGetListDetailsPayload,
  ) => {
    const formData = new FormData();

    formData.append('shebaNumber', payload.shebaNumber);
    formData.append('serial', payload.serial);

    return http.post<SatnaFileDetail[]>(
      '/api/Satna/GetListDetails',
      formData,
    );
  },
};

export default satnaService;
