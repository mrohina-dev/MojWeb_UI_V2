import { useState } from 'react';

import ConfirmDialog from '@/shared/components/common/confirm-dialog';
import { Table } from '@/shared/components/ui/table';

import { useSendFileList } from '../api/useSendFileList';
import type {
  SendFileActionType,
  SendFileActiveAction,
  SendFileListItem,
  SendFileListProps,
} from '../types/send-file.types';
import { getSendFileListColumns } from './sendFileListColumns';

type PaymentAction = 'confirm' | 'cancel';

interface PendingPayment {
  type: PaymentAction;
  row: SendFileListItem;
}

export default function SendFileList({
  listType,
  service,
  onViewDetails,
  onDownloadPdf,
  children,
}: SendFileListProps) {
  const {
    data,
    totalCount,
    isLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
    refetch,
  } = useSendFileList(service.getSendFileList);

  const [pendingPayment, setPendingPayment] =
    useState<PendingPayment | null>(null);

  const [activeAction, setActiveAction] =
    useState<SendFileActiveAction | null>(null);

  /**
   * بستن دیالوگ به‌صورت دستی، ردیف در انتظار را پاک می‌کند.
   * این تابع در نتیجهٔ API (موقع موفقیت) هم صدا زده می‌شود.
   */
  const closePaymentDialog = () => {
    setPendingPayment(null);
    setActiveAction(null);
  };

  const handlePaymentConfirm = async () => {
    if (!pendingPayment) return;

    const { type, row } = pendingPayment;

    setActiveAction({ id: row.id, type });

    try {
      if (type === 'confirm') {
        await service.confirm(row);
      } else {
        await service.cancel(row);
      }

      closePaymentDialog();
      refetch();
    } catch {
      // فرض: خطای API در interceptor نمایش داده می‌شود.
    } finally {
      setActiveAction(null);
    }
  };

  const handleSecondaryAction = async (
    type: 'detail' | 'pdf',
    row: SendFileListItem,
  ) => {
    setActiveAction({ id: row.id, type });

    try {
      if (type === 'detail') {
        await onViewDetails(row);
      } else {
        await onDownloadPdf(row);
      }
    } catch {
      // فرض: خطای API در interceptor نمایش داده می‌شود.
    } finally {
      setActiveAction(null);
    }
  };

  const isActionLoading = (
    rowId: number | string,
    action: SendFileActionType,
  ) =>
    activeAction?.id === rowId &&
    activeAction.type === action;

  const columns = getSendFileListColumns(listType, {
    onConfirmPayment: (row) => {
      setPendingPayment({ type: 'confirm', row });
    },
    onCancelPayment: (row) => {
      setPendingPayment({ type: 'cancel', row });
    },
    onViewDetails: (row) => {
      void handleSecondaryAction('detail', row);
    },
    onDownloadPdf: (row) => {
      void handleSecondaryAction('pdf', row);
    },
    isActionLoading,
    isAnyActionLoading: activeAction !== null,
  });

  const isSvj = listType === 'svj';
  const identifierLabel = isSvj ? 'شماره حساب' : 'شماره شبا';

  const identifierValue = pendingPayment
    ? isSvj
      ? pendingPayment.row.accNumber
      : pendingPayment.row.shebaNumber
    : null;

  const paymentMessage = pendingPayment ? (
    <>
      آیا از{' '}
      {pendingPayment.type === 'cancel'
        ? 'لغو پرداخت'
        : 'تأیید نهایی پرداخت'}{' '}
      برای {identifierLabel}{' '}
      <span className="font-semibold text-foreground">
        {identifierValue || '-'}
      </span>{' '}
      و شماره سریال{' '}
      <span className="font-semibold text-foreground">
        {pendingPayment.row.serial || '-'}
      </span>{' '}
      {pendingPayment.type === 'cancel'
        ? 'مطمئنید؟'
        : 'اطمینان دارید؟'}
    </>
  ) : null;

  return (
    <>
      <Table<SendFileListItem>
        rowKey="id"
        columns={columns}
        data={data}
        isLoading={isLoading}
        loadingRows={pageSize}
        pagination
        manualPagination
        pageIndex={pageIndex}
        pageSize={pageSize}
        totalRows={totalCount}
        onPageChange={setPageIndex}
        onPageSizeChange={setPageSize}
        showRowIndex
        variant="primary"
      />

      <ConfirmDialog
        open={pendingPayment?.type === 'cancel'}
        onOpenChange={(open) => {
          if (!open) {
            closePaymentDialog();
          }
        }}
        title="لغو پرداخت"
        message={paymentMessage}
        confirmText="بله، لغو کن"
        variant="destructive"
        isLoading={activeAction?.type === 'cancel'}
        onConfirm={handlePaymentConfirm}
      />

      <ConfirmDialog
        open={pendingPayment?.type === 'confirm'}
        onOpenChange={(open) => {
          if (!open) {
            closePaymentDialog();
          }
        }}
        title="تأیید پرداخت"
        message={paymentMessage}
        confirmText="تأیید و پرداخت"
        variant="primary"
        isLoading={activeAction?.type === 'confirm'}
        onConfirm={handlePaymentConfirm}
      />

      {children}
    </>
  );
}
