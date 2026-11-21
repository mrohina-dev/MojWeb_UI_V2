import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';
import type { ReportDataItem } from '@/features/reporting/types/report-data.types';
import type { PayaFileDetail } from '@/features/paya/send-file-list/types/paya-file-details.types';

// mockPayaReportData فعلی شما، با همان چهار رکورد موجود
export const mockPayaReportData: ReportDataItem[] = [
  {
    transactionId: 7001,
    accNumber: '0101234567890',
    desAccNumber: '120170000000123456789012',
    serial: 'PAY-1405-001',
    price: '25000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'علی',
    lastName: 'محمدی',
    verification: true,
    errorMsg: null,
    trackingCode: 'PAY-TRK-1405-001-1',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 7002,
    accNumber: '0101234567890',
    desAccNumber: '120170000000123456789013',
    serial: 'PAY-1405-001',
    price: '32000000',
    description: 'پرداخت حقوق ماهانه',
    firstName: 'رضا',
    lastName: 'حسینی',
    verification: true,
    errorMsg: null,
    trackingCode: 'PAY-TRK-1405-001-2',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-23 10:30',
  },
  {
    transactionId: 7003,
    accNumber: '0109876543210',
    desAccNumber: '120170000000987654321001',
    serial: 'PAY-1405-002',
    price: '42000000',
    description: 'پرداخت عیدی',
    firstName: 'مهدی',
    lastName: 'کاظمی',
    verification: false,
    errorMsg: null,
    trackingCode: 'PAY-TRK-1405-002-1',
    paymentStatus: 'در حال اجرا',
    paymentDate: '2026-01-15 08:45',
  },
  {
    transactionId: 7004,
    accNumber: '0109876543210',
    desAccNumber: '120170000000987654321002',
    serial: 'PAY-1405-002',
    price: '50000000',
    description: 'پرداخت عیدی',
    firstName: 'زهرا',
    lastName: 'صادقی',
    verification: false,
    errorMsg: 'تراکنش توسط بانک مقصد رد شد.',
    trackingCode: 'PAY-TRK-1405-002-2',
    paymentStatus: 'ارسال ناموفق',
    paymentDate: '2026-01-15 08:45',
  },
];

/**
 * برای هر ترکیب «حساب مبدأ + سریال» یک فایل در لیست می‌سازیم.
 * این آرایه عمداً mutable است تا Confirm/Cancel در ماک وضعیتش را تغییر دهند.
 */
export const mockPayaFiles: SendFileListItem[] = [
  {
    id: 7001,
    accNumber: '0101234567890',
    shebaNumber: 'IR820540102680020817909002',
    count: 2,
    createDate: '2026-03-23 10:30',
    serial: 'PAY-1405-001',
    statusName: 'ثبت شده',
    sumPrice: 57000000,
  },
  {
    id: 7003,
    accNumber: '0109876543210',
    shebaNumber: 'IR062960000000100324200001',
    count: 2,
    createDate: '2026-01-15 08:45',
    serial: 'PAY-1405-002',
    statusName: 'ثبت شده',
    sumPrice: 92000000,
  },
];

interface MockPayaFileDetails {
  shebaNumber: string;
  serial: string;
  records: PayaFileDetail[];
}

export const mockPayaFileDetails: MockPayaFileDetails[] = [
  {
    shebaNumber: 'IR820540102680020817909002',
    serial: 'PAY-1405-001',
    records: [
      {
        desShebaNumber: 'IR120170000000123456789012',
        personName: 'علی محمدی',
        price: '25000000',
      },
      {
        desShebaNumber: 'IR120170000000123456789013',
        personName: 'رضا حسینی',
        price: '32000000',
      },
    ],
  },
  {
    shebaNumber: 'IR062960000000100324200001',
    serial: 'PAY-1405-002',
    records: [
      {
        desShebaNumber: 'IR120170000000987654321001',
        personName: 'مهدی کاظمی',
        price: '42000000',
      },
      {
        desShebaNumber: 'IR120170000000987654321002',
        personName: 'زهرا صادقی',
        price: '50000000',
      },
    ],
  },
];

/**
 * خروجی ساختگی بررسی ساختار فایل فرم ارسال پایا.
 * محتوای فایل در محیط ماک پردازش نمی‌شود.
 */
export const mockCheckStructureOk = {
  Id: '9002',
  Account: '0101234567890',
  Serial: 'PAY-UPLOAD-1405-001',
  SumPrice: '57000000',
  TotalCount: '2',
};
