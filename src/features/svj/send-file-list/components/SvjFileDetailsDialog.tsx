import { useMemo, type FC } from 'react';
import {
  Dialog,
} from '@/shared/components/ui/dialog';
import { Table } from '@/shared/components/ui/table';
import type { SvjGetDataWithAcc } from '../types/salary-pay.types';
import { getSvjFileDetailsColumns } from './svjFileDetailsColumns';

interface SvjFileDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  records: SvjGetDataWithAcc[] | null;
  isLoading?: boolean;
}

export const SvjFileDetailsDialog: FC<SvjFileDetailsDialogProps> = ({
  open,
  onOpenChange,
  records,
  isLoading = false,
}) => {
  const columns = useMemo(() => getSvjFileDetailsColumns(), []);

  return (
    <Dialog
        open={open}
        onOpenChange={onOpenChange}
        title=" مشاهده جزئیات"
        size='xl'
      >
          <Table<SvjGetDataWithAcc>
            rowKey="id"
            columns={columns}
            data={records}
            isLoading={isLoading}
            showRowIndex
            variant="secondary"
          />
      </Dialog>
  );
};
