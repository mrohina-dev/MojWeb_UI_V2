import { createReportHandlers } from '../report/report.mock.utils';
import { mockPayaReportData } from './paya.data';

export const payaHandlers = createReportHandlers({
  reportDataEndpoint: '/api/Paya/GetReportData',
  receiptEndpoint: '/api/Paya/GetVJReceipt',
  data: mockPayaReportData,
});
