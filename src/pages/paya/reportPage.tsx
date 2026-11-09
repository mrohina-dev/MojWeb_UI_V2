import ReportPage from "@/features/reporting/components/ReportPage";
import { payaReportService } from "@/features/paya/report/report.service";

export default function PayaReportPage() {
  return <ReportPage service={payaReportService} reportType="paya" />;
}
