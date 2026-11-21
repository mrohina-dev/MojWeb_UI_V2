export interface SatnaGetListDetailsPayload {
  shebaNumber: string;
  serial: string;
}

export interface SatnaFileDetail {
  desShebaNumber: string;
  personName: string;
  price: string;
}

export interface SatnaFileDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  records: SatnaFileDetail[] | null;
  isLoading?: boolean;
}