import type { ReportDataItem } from '@/features/reporting/types/report-data.types';
import type { SatnaFileDetail } from '@/features/satna/send-file-list/types/satna-file-details.types';
import type { SendFileListItem } from '@/features/send-file-list/types/send-file.types';

export const mockSatnaReportData: ReportDataItem[] = [
  {
    transactionId: 8001,
    accNumber: '0101234567890',
    desAccNumber: '1029384756',
    serial: 'SAT-1405-001',
    price: '125000000',
    description: 'انتقال وجه ساتنا',
    firstName: 'مریم',
    lastName: 'کریمی',
    verification: true,
    errorMsg: null,
    trackingCode: 'SAT-TRK-1405-001-1',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-24 11:20',
  },
  {
    transactionId: 8002,
    accNumber: '0101234567890',
    desAccNumber: '1048592019',
    serial: 'SAT-1405-001',
    price: '80000000',
    description: 'انتقال وجه ساتنا',
    firstName: 'سارا',
    lastName: 'احمدی',
    verification: true,
    errorMsg: null,
    trackingCode: 'SAT-TRK-1405-001-2',
    paymentStatus: 'ارسال موفق',
    paymentDate: '2026-03-24 11:20',
  },
  {
    transactionId: 8003,
    accNumber: '0109876543210',
    desAccNumber: '2019283746',
    serial: 'SAT-1405-002',
    price: '420000000',
    description: 'پرداخت بابت قرارداد',
    firstName: 'مهدی',
    lastName: 'کاظمی',
    verification: false,
    errorMsg: null,
    trackingCode: 'SAT-TRK-1405-002-1',
    paymentStatus: 'در حال اجرا',
    paymentDate: '2026-02-18 09:10',
  },
  {
    transactionId: 8004,
    accNumber: '0109876543210',
    desAccNumber: '2038475619',
    serial: 'SAT-1405-002',
    price: '275000000',
    description: 'پرداخت بابت قرارداد',
    firstName: 'نرگس',
    lastName: 'فرهادی',
    verification: false,
    errorMsg: 'شماره حساب مقصد نامعتبر است.',
    trackingCode: 'SAT-TRK-1405-002-2',
    paymentStatus: 'ارسال ناموفق',
    paymentDate: '2026-02-18 09:10',
  },
];

/**
 * تولید لیست فایل‌های ارسالی ساتنا بر اساس ترکیب حساب مبدأ و شماره سریال
 */
export const mockSatnaFiles: SendFileListItem[] = [];

for (const item of mockSatnaReportData) {
  const file = mockSatnaFiles.find(
    (current) =>
      current.accNumber === item.accNumber &&
      current.serial === item.serial,
  );

  if (file) {
    file.count += 1;
    file.sumPrice = Number(file.sumPrice ?? 0) + Number(item.price);
    continue;
  }

  mockSatnaFiles.push({
    id: item.transactionId,
    accNumber: item.accNumber,
    shebaNumber: 'IR120170000000123456789',
    count: 1,
    createDate: item.paymentDate,
    serial: item.serial,
    statusName: 'ثبت شده',
    sumPrice: Number(item.price),
  });
}

type MockSatnaFileDetail = SatnaFileDetail & {
  accNumber: string;
  serial: string;
};

/**
 * شماره‌شباهای مقصد در دادهٔ گزارش موجود نیستند؛
 * این مقادیر صرفاً نمونهٔ ساختگی برای نمایش جدول در محیط ماک هستند.
 */
export const mockSatnaFileDetails: MockSatnaFileDetail[] =
  mockSatnaReportData.map((item) => ({
    accNumber: item.accNumber,
    serial: item.serial,
    desShebaNumber: `IR${String(item.transactionId).padStart(24, '0')}`,
    personName: `${item.firstName} ${item.lastName}`,
    price: item.price,
  }));

/**
* نتیجهٔ ساختگی بررسی فایل فرم ارسال ساتنا.
* این داده از گزارش‌ها و لیست فایل‌های فعلی مستقل است.
*/
export const mockCheckStructureOk = {
  Id: '9001',
  Account: '0101234567890',
  Serial: 'SAT-UPLOAD-1405-001',
  SumPrice: '205000000',
  TotalCount: '2',
};