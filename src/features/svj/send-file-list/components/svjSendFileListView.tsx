import { useState } from 'react';

import SendFileList from '@/features/send-file-list/components/SendFileList';
import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';
import commonService from '@/shared/services/api/common.service';
import { handleDownloadResponse } from '@/shared/lib/file-download.utils';

import salaryPayService from '../api/svj.service';
import { svjSendFileAdapter } from '../api/svj-send-file.adapter';
import type { SvjGetDataWithAcc } from '../types/salary-pay.types';
import { SvjFileDetailsDialog } from './SvjFileDetailsDialog';

export default function SvjSendFileList() {
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] =
    useState(false);

  const [detailsData, setDetailsData] =
    useState<SvjGetDataWithAcc[] | null>(null);

  const handleDetailsDialogOpenChange = (open: boolean) => {
    setIsDetailsDialogOpen(open);

    if (!open) {
      setDetailsData(null);
    }
  };

  const handleViewDetails = async (row: SendFileListItem) => {
    const response = await salaryPayService.postSalaryGetDataWithAcc({
      account: row.accNumber,
      serial: row.serial ?? '',
    });

    const records: unknown =
      typeof response === 'object' &&
      response !== null &&
      'data' in response
        ? response.data
        : response;

    if (!Array.isArray(records)) {
      throw new Error('ساختار پاسخ جزئیات فایل معتبر نیست.');
    }

    setDetailsData(records as SvjGetDataWithAcc[]);
    setIsDetailsDialogOpen(true);
  };

  const handleDownloadPdf = async (row: SendFileListItem) => {
    const response = await commonService.postCommonGetpdf({
      account: row.accNumber,
      serial: row.serial ?? '',
    });

    await handleDownloadResponse(
      response,
      `salary-report-${row.serial || row.accNumber}.pdf`,
      'application/pdf',
    );
  };

  return (
    <SendFileList
      listType="svj"
      service={svjSendFileAdapter}
      onViewDetails={handleViewDetails}
      onDownloadPdf={handleDownloadPdf}
    >
      <SvjFileDetailsDialog
        open={isDetailsDialogOpen}
        onOpenChange={handleDetailsDialogOpenChange}
        records={detailsData}
      />
    </SendFileList>
  );
}
