import { useCallback, useMemo, useState, type FC } from 'react';
import { Table } from '@/shared/components/ui/table';
import ConfirmDialog from '@/shared/components/common/confirm-dialog';
import type { ActionType, ActiveAction, SvjSendFileItem } from '../types/salary-pay.types';
import { getSvjSendFileColumns } from './svjSendFileColumns';
import salaryPayService from '../api/svj.service';
import { useSvjSendFiles } from '../api/useSvjSendFiles';

const SvjSendFileList: FC = () => {
  const {
    data,
    totalCount,
    isLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
    refetch,
  } = useSvjSendFiles();

  const [activeAction, setActiveAction] = useState<ActiveAction | null>(null);

  // ---- Cancel Confirm Dialog state
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [selectedCancelRow, setSelectedCancelRow] = useState<SvjSendFileItem | null>(null);

  // عملیات تایید پرداخت (فعلاً نمونه)
  const handleConfirmPayment = useCallback((row: SvjSendFileItem) => {
    setActiveAction({ id: row.id, type: 'confirm' });
    try {
      console.log('Confirm payment for:', row.id);
    } finally {
      setActiveAction(null);
    }
  }, []);

  // کلیک روی لغو پرداخت: فقط دیالوگ را باز کن
  const handleCancelPayment = useCallback((row: SvjSendFileItem) => {
    if (!row.serial) return;

    setSelectedCancelRow(row);
    setIsCancelDialogOpen(true);
  }, []);

  // تایید داخل دیالوگ: API call
  const handleCancelPaymentConfirm = useCallback(async () => {
    if (!selectedCancelRow?.serial) return;

    setActiveAction({ id: selectedCancelRow.id, type: 'cancel' });

    try {
      await salaryPayService.postSalaryCancel({
        account: selectedCancelRow.accNumber,
        serial: selectedCancelRow.serial,
        type: 1,
      });

      await refetch();
      setIsCancelDialogOpen(false);
      setSelectedCancelRow(null);
    } catch {
      // خطا توسط Interceptor نمایش داده می‌شود
      // دیالوگ را باز نگه می‌داریم تا کاربر دوباره تلاش کند یا انصراف دهد
    } finally {
      setActiveAction(null);
    }
  }, [refetch, selectedCancelRow]);

  const handleCancelPaymentDialogCancel = useCallback(() => {
    setIsCancelDialogOpen(false);
    setSelectedCancelRow(null);
  }, []);

  const handleViewDetails = useCallback((row: SvjSendFileItem) => {
    console.log('View details for:', row.id);
  }, []);

  const handleDownloadPdf = useCallback(async (row: SvjSendFileItem) => {
    setActiveAction({ id: row.id, type: 'pdf' });
    try {
      console.log('Download PDF for:', row.id);
    } finally {
      setActiveAction(null);
    }
  }, []);

  const isActionLoading = useCallback(
    (rowId: number | string, action: ActionType) => {
      return activeAction?.id === rowId && activeAction?.type === action;
    },
    [activeAction]
  );

  const isAnyActionLoading = activeAction !== null;

  const columns = useMemo(
    () =>
      getSvjSendFileColumns({
        onConfirmPayment: handleConfirmPayment,
        onCancelPayment: handleCancelPayment, // توجه: الان فقط دیالوگ را باز می‌کند
        onViewDetails: handleViewDetails,
        onDownloadPdf: handleDownloadPdf,
        isActionLoading,
        isAnyActionLoading,
      }),
    [
      handleConfirmPayment,
      handleCancelPayment,
      handleViewDetails,
      handleDownloadPdf,
      isActionLoading,
      isAnyActionLoading,
    ]
  );

  const cancelDialogMessage = selectedCancelRow ? (
    <>
      آیا از لغو پرداخت برای شماره حساب{' '}
      <span>
        {selectedCancelRow.accNumber}
      </span>{' '}
      و شماره سریال{' '}
      <span>
        {selectedCancelRow.serial}
      </span>{' '}
      مطمئنید؟
    </>
  ) : <>
  آیا از لغو پرداخت مطمئنید؟
  </>;

  return (
    <>
      <Table<SvjSendFileItem>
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
        variant="secondary"
      />

      <ConfirmDialog
        open={isCancelDialogOpen}
        onOpenChange={(open) => {
          setIsCancelDialogOpen(open);
          if (!open) setSelectedCancelRow(null);
        }}
        title="لغو پرداخت"
        message={cancelDialogMessage}
        confirmText="بله، لغو کن"
        cancelText="خیر"
        variant="destructive"
        isLoading={
          selectedCancelRow ? isActionLoading(selectedCancelRow.id, 'cancel') : false
        }
        onConfirm={handleCancelPaymentConfirm}
        onCancel={handleCancelPaymentDialogCancel}
      />
    </>
  );
};

export default SvjSendFileList;
