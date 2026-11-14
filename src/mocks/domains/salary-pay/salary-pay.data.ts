import type { ReportDataItem } from '@/features/reporting/types/report-data.types';
import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';
import type {
  BabatTypeOptionItem,
  CheckStructureResult,
  PayTypesItem,
  registerSendFilePayload,
} from '@/features/svj/send-file-form/types/send-file-form.types';
import type {
  SvjGetDataWithAcc,
} from '@/features/svj/send-file-list/types/salary-pay.types';

export const mockFiles: SendFileListItem[] = [
  {
    id: 1001,
    accNumber: '0101234567890',
    shebaNumber: 'IR120170000000123456789',
    count: 24,
    createDate: '2026-03-23 10:30',
    serial: 'SVJ-1403-001',
    statusName: 'ثبت شده',
    sumPrice: 185000000,
  },
  {
    id: 1002,
    accNumber: '0109876543210',
    shebaNumber: 'IR450170000000987654321',
    count: 12,
    createDate: '2026-01-15 08:45',
    serial: 'SVJ-1403-002',
    statusName: 'در انتظار بررسی',
    sumPrice: 92000000,
  },
  {
    id: 1003,
    accNumber: '0101122334455',
    shebaNumber: 'IR770170000000112233445',
    count: 8,
    createDate: '2026-02-03 14:10',
    serial: 'SVJ-1403-003',
    statusName: 'لغو درخواست',
    sumPrice: 47500000,
  },
];

export const mockPayTypes: PayTypesItem[] = [
  { id: 1, paycode: 'PAY-001', descPay: 'پرداخت حقوق ماهانه' },
  { id: 2, paycode: 'PAY-002', descPay: 'پرداخت عیدی' },
  { id: 3, paycode: 'PAY-003', descPay: 'پرداخت پاداش' },
];

export const mockBabat: BabatTypeOptionItem[] = [
  { value: 101, label: 'حقوق پایه' },
  { value: 102, label: 'افزایش سنوات' },
  { value: 103, label: 'کسر بیمه' },
];

export const mockCheckStructureOk: CheckStructureResult = {
  Id: 'CHV-9042',
  Account: '0101234567890',
  Serial: 'SR-78945',
  SumPrice: '185000000',
  TotalCount: '24',
};

export const mockRegisterSendFilePayload: registerSendFilePayload = {
  Account: mockCheckStructureOk.Account,
  Serial: mockCheckStructureOk.Serial,
  SumPrice: mockCheckStructureOk.SumPrice,
  TotalCount: mockCheckStructureOk.TotalCount,
  Otp: '123456',
};

export const mockSalaryDetails: Record<string, SvjGetDataWithAcc[]> = {
  'SVJ-1403-001': [
    {
      id: 1,
      firstName: 'علی',
      lastName: 'محمدی',
      DesAccNumber: 1029384756,
      price: '25000000',
      vaziat: 'موفق',
      row_count: 1,
    },
    {
      id: 2,
      firstName: 'رضا',
      lastName: 'حسینی',
      DesAccNumber: 1048592019,
      price: '32000000',
      vaziat: 'موفق',
      row_count: 2,
    },
    {
      id: 3,
      firstName: 'مریم',
      lastName: 'کریمی',
      DesAccNumber: 1092837465,
      price: '48000000',
      vaziat: 'موفق',
      row_count: 3,
    },
    {
      id: 4,
      firstName: 'سارا',
      lastName: 'احمدی',
      DesAccNumber: 1083746501,
      price: '80000000',
      vaziat: 'موفق',
      row_count: 4,
    },
  ],
  'SVJ-1403-002': [
    {
      id: 101,
      firstName: 'مهدی',
      lastName: 'کاظمی',
      DesAccNumber: 2019283746,
      price: '42000000',
      vaziat: 'در حال پردازش',
      row_count: 1,
    },
    {
      id: 102,
      firstName: 'زهرا',
      lastName: 'صادقی',
      DesAccNumber: 2038475619,
      price: '50000000',
      vaziat: 'در حال پردازش',
      row_count: 2,
    },
  ],
};

export const mockDefaultSalaryDetails: SvjGetDataWithAcc[] = [
  {
    id: 991,
    firstName: 'حسین',
    lastName: 'رضایی',
    DesAccNumber: 3019283746,
    price: '20000000',
    vaziat: 'موفق',
    row_count: 1,
  },
  {
    id: 992,
    firstName: 'نرگس',
    lastName: 'فرهادی',
    DesAccNumber: 3048592019,
    price: '27500000',
    vaziat: 'ناموفق',
    row_count: 2,
  },
];

export const mockAccountBalance: string = '485250000';

export const mockReportData: ReportDataItem[] = [
  {
    transactionId: 6001,
    accNumber: '0101234567890',
    desAccNumber: '1029384756',
    serial: 'SVJ-1403-001',
    price: '25000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'علی',
    lastName: 'محمدی',
    verification: true,
    errorMsg: null,
    trackingCode: 'TRK-1403-001-1',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 6002,
    accNumber: '0101234567890',
    desAccNumber: '1048592019',
    serial: 'SVJ-1403-001',
    price: '32000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'رضا',
    lastName: 'حسینی',
    verification: true,
    errorMsg: null,
    trackingCode: 'TRK-1403-001-2',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 6003,
    accNumber: '0101234567890',
    desAccNumber: '1092837465',
    serial: 'SVJ-1403-001',
    price: '48000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'مریم',
    lastName: 'کریمی',
    verification: true,
    errorMsg: null,
    trackingCode: 'TRK-1403-001-3',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 6004,
    accNumber: '0101234567890',
    desAccNumber: '1083746501',
    serial: 'SVJ-1403-001',
    price: '80000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'سارا',
    lastName: 'احمدی',
    verification: true,
    errorMsg: null,
    trackingCode: 'TRK-1403-001-4',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 6005,
    accNumber: '0109876543210',
    desAccNumber: '2019283746',
    serial: 'SVJ-1403-002',
    price: '42000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'مهدی',
    lastName: 'کاظمی',
    verification: false,
    errorMsg: null,
    trackingCode: 'TRK-1403-002-1',
    paymentStatus: 'در حال اجرا',
    paymentDate: '2026-01-15 08:45',
  },
  {
    transactionId: 6006,
    accNumber: '0109876543210',
    desAccNumber: '2038475619',
    serial: 'SVJ-1403-002',
    price: '50000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'زهرا',
    lastName: 'صادقی',
    verification: false,
    errorMsg: null,
    trackingCode: 'TRK-1403-002-2',
    paymentStatus: 'ارسال ناموفق',
    paymentDate: '2026-01-15 08:45',
  },
];

