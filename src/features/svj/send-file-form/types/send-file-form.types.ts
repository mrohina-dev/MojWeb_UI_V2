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
  isValid: boolean;
  message?: string;
  recordsCount?: number;
  totalAmount?: number;
}

export interface SubmitSendFilePayload {
  payTypes: string;
  babatType: string;
  fileFormat: string;
  acceptTerms: boolean;
  file: File;
}
