import { useState } from 'react';

import SendFileList from '@/features/send-file-list/components/SendFileList';
import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';
import { handleDownloadResponse } from '@/shared/lib/file-download.utils';
import commonService from '@/shared/services/api/common.service';

import { payaSendFileAdapter } from '../api/paya-send-file.adapter';
import payaService from '../api/paya.service';
import type { PayaFileDetail } from '../types/paya-file-details.types';
import { PayaFileDetailsDialog } from './PayaFileDetailsDialog';

export default function PayaSendFileList() {
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] =
    useState(false);
  const [detailsData, setDetailsData] =
    useState<PayaFileDetail[] | null>(null);

  const handleDetailsDialogOpenChange = (open: boolean) => {
    setIsDetailsDialogOpen(open);

    if (!open) {
      setDetailsData(null);
    }
  };

  const handleViewDetails = async (row: SendFileListItem) => {
    if (!row.shebaNumber || !row.serial) {
      throw new Error(
        'شماره شبا و سریال برای دریافت جزئیات پایا الزامی هستند.',
      );
    }

    const response = await payaService.postPayaGetListDetails({
      shebaNumber: row.shebaNumber,
      serial: row.serial,
    });

    const records: unknown =
      typeof response === 'object' &&
      response !== null &&
      'data' in response
        ? response.data
        : response;

    if (!Array.isArray(records)) {
      throw new Error('ساختار پاسخ جزئیات پایا معتبر نیست.');
    }

    setDetailsData(records as PayaFileDetail[]);
    setIsDetailsDialogOpen(true);
  };

  const handleDownloadPdf = async (row: SendFileListItem) => {
    const response = await commonService.postCommonGetpdf({
      account: row.accNumber,
      serial: row.serial ?? '',
    });

    await handleDownloadResponse(
      response,
      `paya-report-${row.serial || row.accNumber}.pdf`,
      'application/pdf',
    );
  };

  return (
    <SendFileList
      listType="paya"
      service={payaSendFileAdapter}
      onViewDetails={handleViewDetails}
      onDownloadPdf={handleDownloadPdf}
    >
      <PayaFileDetailsDialog
        open={isDetailsDialogOpen}
        onOpenChange={handleDetailsDialogOpenChange}
        records={detailsData}
      />
    </SendFileList>
  );
}
