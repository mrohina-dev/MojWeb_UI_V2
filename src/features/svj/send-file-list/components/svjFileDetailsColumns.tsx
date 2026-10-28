import type { TableColumn } from '@/shared/components/ui/table';
import type { SvjGetDataWithAcc } from '../types/salary-pay.types';
import { Badge } from '@/shared/components/ui/badge';
import { formatPrice } from '@/shared/lib/formatters';

export const getSvjFileDetailsColumns = (): TableColumn<SvjGetDataWithAcc>[] => [
  {
    key: 'firstName',
    header: 'نام',
    cell: (item) => (
      <span className="font-medium text-foreground">{item.firstName || '-'}</span>
    ),
  },
  {
    key: 'lastName',
    header: 'نام خانوادگی',
    cell: (item) => (
      <span className="font-medium text-foreground">{item.lastName || '-'}</span>
    ),
  },
  {
    key: 'DesAccNumber',
    header: 'شماره حساب',
    align: 'center',
    cell: (item) => (
      <span className="font-mono text-xs tabular-nums text-muted-foreground" dir="ltr">
        {item.DesAccNumber}
      </span>
    ),
  },
  {
    key: 'price',
    header: 'مبلغ (ریال)',
    align: 'center',
    cell: (item) => (
      <span>{formatPrice(item.price)}</span>
    ),
  },
  {
    key: 'vaziat',
    header: 'وضعیت پرداخت',
    align: 'center',
    cell: (item) => {
      const status = item.vaziat;
      if (!status) return <span>-</span>;

      let variant: 'success' | 'warning' | 'destructive' | 'secondary' = 'secondary';
      if (status === 'موفق' || status === 'تایید شده') {
        variant = 'success';
      } else if (status.includes('پردازش') || status.includes('انتظار')) {
        variant = 'warning';
      } else if (status === 'ناموفق' || status === 'خطا') {
        variant = 'destructive';
      }

      return <Badge variant={variant}>{status}</Badge>;
    },
  },
];
