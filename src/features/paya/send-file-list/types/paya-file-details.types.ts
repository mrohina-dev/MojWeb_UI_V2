export interface PayaGetListDetailsPayload {
  shebaNumber: string;
  serial: string;
}

export interface PayaFileDetail {
  desShebaNumber: string;
  personName: string;
  price: string;
}

export interface PayaFileDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  records: PayaFileDetail[] | null;
  isLoading?: boolean;
}
