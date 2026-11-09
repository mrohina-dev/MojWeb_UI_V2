import { Download, Eye } from "lucide-react";

import Button from "@/shared/components/ui/button/button";
import type { TableColumn } from "@/shared/components/ui/table/table.types";
import { formatDate, formatPrice } from "@/shared/lib/formatters";

import type {
  ReportColumnsProps,
  ReportDataItem,
} from "../types/report-data.types";

export const getReportTableColumns = ({
  loadingRowId = null,
  onGetVJReceipt,
  onPreviewVJReceipt,
}: ReportColumnsProps = {}): TableColumn<ReportDataItem>[] => [
  {
    key: "lastName",
    header: "نام و نام خانوادگی",
    sortable: true,
    filterable: true,
    cell: (item) => `${item.firstName} ${item.lastName}`,
  },
  {
    key: "desAccNumber",
    header: "شماره حساب",
    filterable: true,
  },
  {
    key: "serial",
    header: "شماره سریال",
    filterable: true,
  },
  {
    key: "price",
    header: "مبلغ",
    sortable: true,
    cell: (item) => <span>{formatPrice(item.price)}</span>,
  },
  {
    key: "paymentStatus",
    header: "وضعیت",
    sortable: true,
    filterable: true,
  },
  {
    key: "paymentDate",
    header: "تاریخ پرداخت",
    cell: (item) => <span>{formatDate(item.paymentDate)}</span>,
  },
  {
    key: "trackingCode",
    header: "کد رهگیری",
    filterable: true,
  },
  {
    key: "description",
    header: "توضیحات",
  },
  {
    key: "actions",
    header: "عملیات",
    align: "center",
    cell: (row) => {
      const isRowLoading = loadingRowId === row.transactionId;

      return (
        <div className="flex items-center justify-center gap-1.5">
          <Button
            type="button"
            outline
            size="xs"
            title="مشاهده رسید"
            stopPropagation
            loading={isRowLoading}
            disabled={loadingRowId !== null}
            iconOnly
            shape="square"
            onClick={() => onPreviewVJReceipt?.(row)}
          >
            <Eye className="size-4" />
          </Button>

          <Button
            type="button"
            outline
            size="xs"
            title="دریافت رسید"
            stopPropagation
            loading={isRowLoading}
            disabled={loadingRowId !== null}
            iconOnly
            shape="square"
            onClick={() => onGetVJReceipt?.(row)}
          >
            <Download className="size-4" />
          </Button>
        </div>
      );
    },
  },
];
