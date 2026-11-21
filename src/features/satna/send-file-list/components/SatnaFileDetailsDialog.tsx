import { Dialog } from '@/shared/components/ui/dialog';
import { Table } from '@/shared/components/ui/table';

import type { SatnaFileDetail, SatnaFileDetailsDialogProps } from '../types/satna-file-details.types';
import { getSatnaFileDetailsColumns } from './satnaFileDetailsColumns';

const columns = getSatnaFileDetailsColumns();

export function SatnaFileDetailsDialog({
  open,
  onOpenChange,
  records,
  isLoading = false,
}: SatnaFileDetailsDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="مشاهده جزئیات ساتنا"
      size="xl"
    >
      <Table<SatnaFileDetail>
        columns={columns}
        data={records ?? []}
        isLoading={isLoading}
        showRowIndex
        variant="secondary"
      />
    </Dialog>
  );
}

export default SatnaFileDetailsDialog;
