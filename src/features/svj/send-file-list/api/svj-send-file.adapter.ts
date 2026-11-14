import type { SendFileListService } from '@/features/send-file-list/types/send-file.types';

import salaryPayService from './svj.service';

export const svjSendFileAdapter: SendFileListService = {
  getSendFileList: (params) =>
    salaryPayService.getSendFileList(params),

  confirm: (row) =>
    salaryPayService.postSalaryConfirm({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),

  cancel: (row) =>
    salaryPayService.postSalaryCancel({
      account: row.accNumber,
      serial: row.serial ?? '',
    }),
};
