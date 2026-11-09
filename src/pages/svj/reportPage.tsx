import ReportPage from "@/features/reporting/components/ReportPage";
import { svjReportService } from "@/features/svj/report/report.service";

export default function SvjReportPage() {
  return <ReportPage service={svjReportService} reportType="svj" />;
}
