import { createReportHandlers } from '../report/report.mock.utils';
import { mockSatnaReportData } from './satna.data';

export const satnaHandlers = createReportHandlers({
  reportDataEndpoint: '/api/Satna/GetReportData',
  receiptEndpoint: '/api/Satna/GetVJReceipt',
  data: mockSatnaReportData,
});
