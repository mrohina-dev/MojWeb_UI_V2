export interface PayTypesItem {
  id: string | number;
  descPay: string;
  paycode: string;
}

export interface BabatTypeOptionItem {
  label: string;
  value: string | number;
}

export interface CheckStructurePayload {
  PayType: string | number;
  FileType: string;
  CheckNationCode: boolean;
  file: File;
  error: boolean;
  Babat: string | number;
  Sonati?: string
}

export interface CheckStructureResult {
  Id: string | number;
  Account: string;
  Serial: string;
  SumPrice: string;
  TotalCount: string;
}

export interface SubmitSendFilePayload {
  payTypes: string;
  babatType: string;
  fileFormat: string;
  acceptTerms: boolean;
  file: File;
}

export interface registerSendFilePayload {
  Account: string;
  Serial: string;
  TotalCount: string;
  SumPrice: string;
  Otp: string;
}

export interface SvjSendFileFormProps {
  onSuccess?: () => void;
}
