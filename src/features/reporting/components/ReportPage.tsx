import { useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";

import PageContainer from "@/shared/components/layout/page-container";
import Card from "@/shared/components/ui/card";

import type {
  GetReportDataPayload,
  ReportDataItem,
  ReportPageProps,
} from "../types/report-data.types";
import type { ReportFilterValues } from "../types/report-filter.types";
import ReportFilterBar from "./ReportFilterBar";
import ReportTable from "./ReportTable";

export function ReportPage({ service, reportType="svj" }: ReportPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [reportData, setReportData] = useState<ReportDataItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchVersion, setSearchVersion] = useState(0);

  // نتیجهٔ درخواست‌های قدیمی بعد از جست‌وجوی جدید یا Reset اعمال نمی‌شود.
  const requestIdRef = useRef(0);

  const handleSearch = async (
    filters: ReportFilterValues,
  ): Promise<void> => {
    const requestId = ++requestIdRef.current;

    setIsLoading(true);
    setErrorMessage(null);
    setHasSearched(false);
    setReportData([]);

    // state داخلی جدول برای جست‌وجوی جدید پاک می‌شود.
    setSearchVersion((version) => version + 1);

    const payload: GetReportDataPayload = {
      Serial: filters.serialNumber,
      DesAccNumber: filters.accountNumber,
      FirstName: filters.firstName,
      LastName: filters.lastName,
      Vaziat: filters.status,
    };

    try {
      const result = await service.getReportData(payload);

      if (requestId !== requestIdRef.current) {
        return;
      }

      setReportData(result);
      setHasSearched(true);
    } catch (error) {
      if (requestId !== requestIdRef.current) {
        return;
      }

      console.error("Failed to fetch report data:", error);

      setReportData([]);
      setErrorMessage(
        "دریافت اطلاعات با خطا مواجه شد. دوباره تلاش کنید.",
      );
      setHasSearched(true);
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleReset = (): void => {
    requestIdRef.current += 1;

    setIsLoading(false);
    setReportData([]);
    setHasSearched(false);
    setErrorMessage(null);
    setSearchVersion((version) => version + 1);
  };

  const emptyText =
    errorMessage ??
    (hasSearched
      ? "موردی مطابق جست‌وجوی شما یافت نشد."
      : "برای نمایش گزارش، ابتدا جست‌وجو کنید.");

  return (
    <PageContainer withCard={false}>
      <div className="flex flex-col gap-6">
        <ReportFilterBar
          onSearch={handleSearch}
          onReset={handleReset}
          isLoading={isLoading}
          reportType={reportType}
        />

        <Card
          variant="warning"
          size="xs"
          icon={<AlertTriangle className="size-4" />}
          title='در صورت مشاهده پیغام "خطای سیستمی"، از ارسال مجدد تراکنش‌های ناموفق تا اطمینان از عدم پرداخت مبلغ مورد نظر خودداری نمائید.'
        />

        <ReportTable
          key={searchVersion}
          data={reportData}
          service={service}
          isLoading={isLoading}
          emptyText={emptyText}
        />
      </div>
    </PageContainer>
  );
}

export default ReportPage;
