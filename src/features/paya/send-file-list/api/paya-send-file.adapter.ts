import type { SendFileListService } from '@/features/send-file-list/types/send-file.types';

import payaService from './paya.service';

export const payaSendFileAdapter: SendFileListService = {
  getSendFileList: (params) =>
    payaService.getSendFileList(params),

  confirm: (row) =>
    payaService.postPayaConfirm({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),

  cancel: (row) =>
    payaService.postPayaCancel({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),
};
