import { Check, Eye, FileText, X } from 'lucide-react';

import Button from '@/shared/components/ui/button';
import Badge from '@/shared/components/ui/badge';
import type { TableColumn } from '@/shared/components/ui/table';
import { formatDate, formatPrice } from '@/shared/lib/formatters';

import type {
  ListType,
  SendFileListColumnProps,
  SendFileListItem,
} from '../types/send-file.types';
import { parseGregorianDateTimeDay } from '@/shared/components/ui/date-picker';

export const getSendFileListColumns = (
  listType: ListType,
  {
    onConfirmPayment,
    onCancelPayment,
    onViewDetails,
    onDownloadPdf,
    isActionLoading,
    isAnyActionLoading = false,
  }: SendFileListColumnProps = {},
): TableColumn<SendFileListItem>[] => {
  const isSvj = listType === 'svj';

  return [
    {
      key: isSvj ? 'accNumber' : 'shebaNumber',
      header: isSvj ? 'شماره حساب' : 'شماره شبا',
      sortable: true,
      filterable: true,
      filterPlaceholder: isSvj
        ? 'جست‌وجوی شماره حساب...'
        : 'جست‌وجوی شماره شبا...',
    },
    {
      key: 'serial',
      header: 'سریال',
      sortable: true,
      filterable: true,
      filterPlaceholder: 'جست‌وجوی سریال...',
    },
    {
      key: 'count',
      header: 'تعداد',
      align: 'center',
      sortable: true,
    },
    {
      key: 'sumPrice',
      header: 'مبلغ',
      align: 'center',
      sortable: true,
      cell: (row) => (
        <span>
          {row.sumPrice == null ? '-' : formatPrice(row.sumPrice)}
        </span>
      ),
    },
    {
      key: 'statusName',
      header: 'وضعیت',
      align: 'center',
      sortable: true,
      filterable: true,
      cell: (row) => (
        <Badge variant="primary-subtle">
          {row.statusName ?? '-'}
        </Badge>
      ),
    },
    {
      key: 'createDate',
      header: 'تاریخ ارسال',
      sortable: true,
      filter: {
        kind: "date",
        parseValue: (raw) => {
          return parseGregorianDateTimeDay(raw);
        },
      },
      cell: (row) => (
        <span>
          {row.createDate
            ? formatDate(row.createDate, { time: 'hms' })
            : '-'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'عملیات پرداخت',
      align: 'center',
      cell: (row) => {
        const isConfirmLoading =
          isActionLoading?.(row.id, 'confirm') ?? false;
        const isCancelLoading =
          isActionLoading?.(row.id, 'cancel') ?? false;

        return (
          <div className="flex items-center justify-center gap-1">
            {row.statusName === 'ثبت شده' && (
              <>
                <Button
                  variant="success"
                  size="xs"
                  title="تایید پرداخت"
                  stopPropagation
                  loading={isConfirmLoading}
                  disabled={isAnyActionLoading}
                  iconStart={<Check className="size-3.5" />}
                  onClick={() => onConfirmPayment?.(row)}
                />
                <Button
                  variant="destructive"
                  size="xs"
                  title="لغو پرداخت"
                  stopPropagation
                  loading={isCancelLoading}
                  disabled={isAnyActionLoading}
                  iconStart={<X className="size-3.5" />}
                  onClick={() => onCancelPayment?.(row)}
                />
              </>
            )}
          </div>
        );
      },
    },
    {
      key: 'info',
      header: 'جزئیات',
      align: 'center',
      cell: (row) => {
        const isPdfLoading =
          isActionLoading?.(row.id, 'pdf') ?? false;
        const isDetailLoading =
          isActionLoading?.(row.id, 'detail') ?? false;

        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="secondary"
              size="xs"
              title="مشاهده جزئیات"
              stopPropagation
              loading={isDetailLoading}
              disabled={isAnyActionLoading}
              onClick={() => onViewDetails?.(row)}
            >
              <Eye className="size-3.5 text-muted-foreground hover:text-foreground" />
            </Button>
            <Button
              variant="secondary"
              size="xs"
              title="دریافت فایل PDF"
              stopPropagation
              outline
              loading={isPdfLoading}
              disabled={isAnyActionLoading}
              onClick={() => onDownloadPdf?.(row)}
            >
              <FileText className="size-3.5 text-primary" />
            </Button>
          </div>
        );
      },
    },
  ];
};
