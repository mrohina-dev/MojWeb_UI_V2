import type { SendFileListService } from '@/features/send-file-list/types/send-file.types';

import satnaService from './satna.service';

export const satnaSendFileAdapter: SendFileListService = {
  getSendFileList: (params) =>
    satnaService.getSendFileList(params),

  confirm: (row) =>
    satnaService.postSatnaConfirm({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),

  cancel: (row) =>
    satnaService.postSatnaCancel({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),
};
