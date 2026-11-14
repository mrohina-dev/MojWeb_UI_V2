import ReportPage from "@/features/reporting/components/ReportPage";
import { satnaReportService } from "@/features/satna/report/report.service";

export default function SatnaReportPage() {
  return <ReportPage service={satnaReportService} reportType="satna" />;
}
