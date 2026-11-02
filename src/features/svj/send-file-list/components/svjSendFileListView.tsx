import { useCallback, useMemo, useState, type FC } from 'react';
import { Table } from '@/shared/components/ui/table';
import ConfirmDialog from '@/shared/components/common/confirm-dialog';
import type {
  ActionType,
  ActiveAction,
  SvjSendFileItem,
  SvjGetDataWithAcc,
} from '../types/salary-pay.types';
import { getSvjSendFileColumns } from './svjSendFileColumns';
import salaryPayService from '../api/svj.service';
import { useSvjSendFiles } from '../api/useSvjSendFiles';
import commonService from '@/shared/services/api/common.service';
import { SvjFileDetailsDialog } from './SvjFileDetailsDialog';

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

  // ---- سطر انتخابی
  const [selectedRow, setSelectedRow] = useState<SvjSendFileItem | null>(null);

  // وضعیت باز/بسته بودن دیالوگ‌ها
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  // استیت‌های مربوط به نمایش جزئیات رکوردها
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [detailsData, setDetailsData] = useState<SvjGetDataWithAcc[] | null>(null);

  // مدیریت بستن دیالوگ لغو
  const handleCancelDialogOpenChange = (open: boolean) => {
    setIsCancelDialogOpen(open);
    if (!open) {
      setSelectedRow(null);
    }
  };

  // مدیریت بستن دیالوگ تایید پرداخت
  const handleConfirmDialogOpenChange = (open: boolean) => {
    setIsConfirmDialogOpen(open);
    if (!open) {
      setSelectedRow(null);
    }
  };

  // مدیریت بستن دیالوگ جزئیات
  const handleDetailsDialogOpenChange = (open: boolean) => {
    setIsDetailsDialogOpen(open);
    if (!open) {
      setSelectedRow(null);
      setDetailsData(null);
    }
  };

  // کلیک روی دکمه لغو در سطر جدول: ذخیره سطر و باز کردن دیالوگ
  const handleCancelPayment = useCallback((row: SvjSendFileItem) => {
    setSelectedRow(row);
    setIsCancelDialogOpen(true);
  }, []);

  // کلیک روی دکمه تایید پرداخت در سطر جدول: ذخیره سطر و باز کردن دیالوگ
  const handleConfirmPayment = useCallback((row: SvjSendFileItem) => {
    setSelectedRow(row);
    setIsConfirmDialogOpen(true);
  }, []);

  // مشاهده جزئیات: فراخوانی API و باز کردن دیالوگ در صورت موفقیت
  const handleViewDetails = useCallback(async (row: SvjSendFileItem) => {
    setActiveAction({ id: row.id, type: 'detail' });
    try {
      const response = await salaryPayService.postSalaryGetDataWithAcc({
        account: row.accNumber,
        serial: row.serial ?? '',
      });

      // بر اساس ساختار خروجی سرویس شما (response یا response.data)
      const resultData = (response as unknown as { data?: SvjGetDataWithAcc[] })?.data ?? response;

      setSelectedRow(row);
      setDetailsData(Array.isArray(resultData) ? resultData : []);
      setIsDetailsDialogOpen(true);
    } catch {
      // خطاها توسط اینترسپتور http مدیریت می‌شوند
    } finally {
      setActiveAction(null);
    }
  }, []);

  const handleDownloadPdf = useCallback(async (row: SvjSendFileItem) => {
    setActiveAction({ id: row.id, type: 'pdf' });
    try {
      const response = await commonService.postCommonGetpdf({
        account: row.accNumber,
        serial: row.serial ?? '',
      });

      // در صورتی که اینترسپتور http دیتای خام رو مستقیم میده یا داخل response.data قرار میده:
      const blobData = (response as unknown as { data?: Blob })?.data ?? (response as unknown as Blob);
      const blob = blobData instanceof Blob ? blobData : new Blob([blobData], { type: 'application/pdf' });

      // ساخت لینک دانلود و تریگر کردن مرورگر
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `salary-report-${row.serial || row.accNumber}.pdf`;
      document.body.appendChild(link);
      link.click();

      // پاک‌سازی حافظه و المان موقت
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch {
      // خطا توسط اینترسپتور یا showErrorToast هندل می‌شود
    } finally {
      setActiveAction(null);
    }
  }, []);

  // وضعیت‌های لودینگ
  const isActionLoading = useCallback(
    (rowId: number | string, action: ActionType) => {
      return activeAction?.id === rowId && activeAction?.type === action;
    },
    [activeAction]
  );

  const isAnyActionLoading = activeAction !== null;
  const isCanceling = activeAction?.type === 'cancel';
  const isConfirming = activeAction?.type === 'confirm';

  // عملیات نهایی لغو پرداخت پس از تایید دیالوگ
  const handleCancelPaymentConfirm = async () => {
    if (!selectedRow) return;

    setActiveAction({ id: selectedRow.id, type: 'cancel' });

    try {
      await salaryPayService.postSalaryCancel({
        account: selectedRow.accNumber,
        serial: selectedRow.serial ?? '',
      });

      refetch();
    } finally {
      handleCancelDialogOpenChange(false);
      setActiveAction(null);
    }
  };

  // عملیات نهایی تایید پرداخت پس از تایید دیالوگ
  const handleConfirmPaymentConfirm = async () => {
    if (!selectedRow) return;

    setActiveAction({ id: selectedRow.id, type: 'confirm' });

    try {
      await salaryPayService.postSalaryConfirm({
        account: selectedRow.accNumber,
        serial: selectedRow.serial ?? '',
      });

      refetch();
    } finally {
      handleConfirmDialogOpenChange(false);
      setActiveAction(null);
    }
  };

  // تعریف ستون‌ها
  const columns = useMemo(
    () =>
      getSvjSendFileColumns({
        onConfirmPayment: handleConfirmPayment,
        onCancelPayment: handleCancelPayment,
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

  // پیام دیالوگ لغو
  const cancelDialogMessage = selectedRow ? (
    <>
      آیا از لغو پرداخت برای شماره حساب{' '}
      <span className="font-semibold text-foreground">
        {selectedRow.accNumber}
      </span>{' '}
      و شماره سریال{' '}
      <span className="font-semibold text-foreground">
        {selectedRow.serial}
      </span>{' '}
      مطمئنید؟
    </>
  ) : (
    'آیا از لغو پرداخت مطمئنید؟'
  );

  // پیام دیالوگ تایید پرداخت
  const confirmDialogMessage = selectedRow ? (
    <>
      آیا از تایید نهایی پرداخت برای شماره حساب{' '}
      <span className="font-semibold text-foreground">
        {selectedRow.accNumber}
      </span>{' '}
      و شماره سریال{' '}
      <span className="font-semibold text-foreground">
        {selectedRow.serial}
      </span>{' '}
      اطمینان دارید؟
    </>
  ) : (
    'آیا از تایید پرداخت اطمینان دارید؟'
  );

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
        variant="primary"
      />

      {/* دیالوگ لغو پرداخت */}
      <ConfirmDialog
        open={isCancelDialogOpen}
        onOpenChange={handleCancelDialogOpenChange}
        title="لغو پرداخت"
        message={cancelDialogMessage}
        confirmText="بله، لغو کن"
        variant="destructive"
        isLoading={isCanceling}
        onConfirm={handleCancelPaymentConfirm}
      />

      {/* دیالوگ تایید پرداخت */}
      <ConfirmDialog
        open={isConfirmDialogOpen}
        onOpenChange={handleConfirmDialogOpenChange}
        title="تایید پرداخت"
        message={confirmDialogMessage}
        confirmText="تایید و پرداخت"
        variant="primary"
        isLoading={isConfirming}
        onConfirm={handleConfirmPaymentConfirm}
      />

      {/* دیالوگ جزئیات فایل */}
      <SvjFileDetailsDialog
        open={isDetailsDialogOpen}
        onOpenChange={handleDetailsDialogOpenChange}
        records={detailsData}
      />
    </>
  );
};

export default SvjSendFileList;
