import { useState } from 'react';

import SendFileList from '@/features/send-file-list/components/SendFileList';
import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';
import { handleDownloadResponse } from '@/shared/lib/file-download.utils';
import commonService from '@/shared/services/api/common.service';

import { satnaSendFileAdapter } from '../api/satna-send-file.adapter';
import satnaService from '../api/satna.service';
import type { SatnaFileDetail } from '../types/satna-file-details.types';
import { SatnaFileDetailsDialog } from './SatnaFileDetailsDialog';

export default function SatnaSendFileList() {

    const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
    const [detailsData, setDetailsData] = useState<SatnaFileDetail[] | null>(null);
    
    const handleDetailsDialogOpenChange = (open: boolean) => {
        setIsDetailsDialogOpen(open);

        if (!open) {
            setDetailsData(null);
        }
    };

    const handleViewDetails = async (row: SendFileListItem) => {
        if (!row.shebaNumber || !row.serial) {
            throw new Error(
                'شماره شبا و سریال برای دریافت جزئیات ساتنا الزامی هستند.',
            );
        }

        const response = await satnaService.postSatnaGetListDetails({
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
            throw new Error('ساختار پاسخ جزئیات ساتنا معتبر نیست.');
        }

        setDetailsData(records as SatnaFileDetail[]);
        setIsDetailsDialogOpen(true);
    };

    const handleDownloadPdf = async (row: SendFileListItem) => {
        const response = await commonService.postCommonGetpdf({
            account: row.accNumber,
            serial: row.serial ?? '',
        });

        await handleDownloadResponse(
            response,
            `satna-report-${row.serial || row.accNumber}.pdf`,
            'application/pdf',
        );
    };

    return (
        <SendFileList
            listType="satna"
            service={satnaSendFileAdapter}
            onViewDetails={handleViewDetails}
            onDownloadPdf={handleDownloadPdf}
        >
            <SatnaFileDetailsDialog
                open={isDetailsDialogOpen}
                onOpenChange={handleDetailsDialogOpenChange}
                records={detailsData}
            />
        </SendFileList>
    );
}
