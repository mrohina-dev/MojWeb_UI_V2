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

export interface SatnaSendFileFormProps {
  onSuccess?: () => void;
}
