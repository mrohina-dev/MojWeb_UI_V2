import { Dialog } from '@/shared/components/ui/dialog';
import { Table } from '@/shared/components/ui/table';

import type {
  PayaFileDetail,
  PayaFileDetailsDialogProps,
} from '../types/paya-file-details.types';
import { getPayaFileDetailsColumns } from './payaFileDetailsColumns';

const columns = getPayaFileDetailsColumns();

export function PayaFileDetailsDialog({
  open,
  onOpenChange,
  records,
  isLoading = false,
}: PayaFileDetailsDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="مشاهده جزئیات پایا"
      size="xl"
    >
      <Table<PayaFileDetail>
        columns={columns}
        data={records ?? []}
        isLoading={isLoading}
        showRowIndex
        variant="secondary"
      />
    </Dialog>
  );
}

export default PayaFileDetailsDialog;
