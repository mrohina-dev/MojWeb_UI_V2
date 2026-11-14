import type { TableColumn } from '@/shared/components/ui/table';
import { formatPrice } from '@/shared/lib/formatters';

import type { PayaFileDetail } from '../types/paya-file-details.types';

export const getPayaFileDetailsColumns =
  (): TableColumn<PayaFileDetail>[] => [
    {
      key: 'personName',
      header: 'نام و نام خانوادگی',
    },
    {
      key: 'desShebaNumber',
      header: 'شماره شبا',
      align: 'center',
    },
    {
      key: 'price',
      header: 'مبلغ',
      align: 'center',
      cell: (item) => <span>{formatPrice(item.price)}</span>,
    },
  ];
