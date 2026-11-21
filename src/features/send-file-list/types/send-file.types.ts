import type { ReactNode } from 'react';

import type {
  PaginationParams,
  PaginatedResponse,
} from '@/shared/types/api.types';

export type ListType = 'svj' | 'paya' | 'satna';

export type SendFileActionType =
  | 'confirm'
  | 'cancel'
  | 'pdf'
  | 'detail';

export interface SendFileListItem extends Record<string, unknown> {
  id: number | string;
  accNumber: string;
  shebaNumber: string;
  count: number;
  createDate?: string;
  serial?: string;
  statusName?: string;
  sumPrice?: number | string;
}

export interface SendFileListColumnProps {
  onConfirmPayment?: (row: SendFileListItem) => void;
  onCancelPayment?: (row: SendFileListItem) => void;
  onViewDetails?: (row: SendFileListItem) => void;
  onDownloadPdf?: (row: SendFileListItem) => void;
  isActionLoading?: (
    rowId: number | string,
    action: SendFileActionType,
  ) => boolean;
  isAnyActionLoading?: boolean;
}

export interface SendFileActiveAction {
  id: number | string;
  type: SendFileActionType;
}

export type SendFileListResponse = PaginatedResponse<
  SendFileListItem,
  'uploadedFile'
> & {
  isBranchUser?: boolean;
  isSonati?: boolean;
};


export interface SendFileListService {
  getSendFileList: (
    params: PaginationParams,
  ) => Promise<SendFileListResponse>;

  confirm: (row: SendFileListItem) => Promise<unknown>;
  cancel: (row: SendFileListItem) => Promise<unknown>;
}

export interface SendFileListProps {
  listType: ListType;
  service: SendFileListService;

  onViewDetails: (
    row: SendFileListItem,
  ) => void | Promise<void>;

  onDownloadPdf: (
    row: SendFileListItem,
  ) => void | Promise<void>;

  children?: ReactNode;
}
