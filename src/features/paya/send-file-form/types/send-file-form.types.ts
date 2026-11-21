export interface BabatTypeOptionItem {
  label: string;
  value: string | number;
}

export interface CheckStructurePayload {
  file: File;
  Babat: string | number;
}

export interface CheckStructureResult {
  Id: string | number;
  Account: string;
  Serial: string;
  SumPrice: string;
  TotalCount: string;
}

export interface registerSendFilePayload {
  Account: string;
  Serial: string;
  TotalCount: string;
  SumPrice: string;
  Otp: string;
}

export interface PayaSendFileFormProps {
  onSuccess?: () => void;
}
