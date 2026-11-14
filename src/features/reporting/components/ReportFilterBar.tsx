import type { FC } from "react";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FilterCollapseBar from "@/shared/components/common/filter-collapse-bar";
import Input from "@/shared/components/ui/input";
import Select from "@/shared/components/ui/select";

import { createReportFilterSchema } from "../schemas/report-filter.schema";
import type {
  ReportFilterBarProps,
  ReportFilterValues,
} from "../types/report-filter.types";

const STATUS_OPTIONS = [
  { value: "SUCCESS", label: "ارسال موفق" },
  { value: "FAILED", label: "ارسال ناموفق" },
  { value: "RUNNING", label: "در حال اجرا" },
  { value: "SYSTEM_ERROR", label: "خطای سیستمی" },
] as const;

const EMPTY_FILTERS: ReportFilterValues = {
  serialNumber: "",
  accountNumber: "",
  firstName: "",
  lastName: "",
  status: "",
};

export const ReportFilterBar: FC<ReportFilterBarProps> = ({
  initialValues,
  onSearch,
  onReset,
  isLoading = false,
  reportType = "svj",
  accountLabel = reportType === "paya" ? "شماره شبا" : "شماره حساب",
  accountPlaceholder = reportType === "paya" ? "شماره شبا..." : "شماره حساب...",
}) => {
  const isPaya = reportType === "paya";
  // تعیین سقف کاراکتر برای اینپوت (شبا ۲۴ و حساب ۱۵)
  const accountMaxLength = isPaya ? 24 : 15;

  const schema = useMemo(
    () => createReportFilterSchema({ reportType }),
    [reportType]
  );

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ReportFilterValues>({
    resolver: zodResolver(schema),
    mode: "onTouched", // ولیدیشن بعد از فوکوس/بلور فعال شده و خطای زنده می‌دهد
    defaultValues: {
      ...EMPTY_FILTERS,
      ...initialValues,
    },
  });

  const handleResetFilters = (): void => {
    reset(EMPTY_FILTERS);
    onReset?.();
  };

  return (
    <form onSubmit={handleSubmit(onSearch)}>
      <FilterCollapseBar
        isLoading={isLoading}
        onReset={handleResetFilters}
        title="فیلترهای جستجوی گزارش"
        searchButtonType="submit"
        actionsStyle="background"
        variant="primary"
      >
        <Input
          label="شماره سریال"
          placeholder="شماره سریال..."
          required
          error={errors.serialNumber?.message}
          {...register("serialNumber")}
        />

        {/* محدودسازی ورودی با maxLength */}
        <Input
          label={accountLabel}
          placeholder={accountPlaceholder}
          maxLength={accountMaxLength}
          error={errors.accountNumber?.message}
          {...register("accountNumber")}
        />

        <Input
          label="نام"
          placeholder="نام کوچک..."
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <Input
          label="نام خانوادگی"
          placeholder="نام خانوادگی..."
          error={errors.lastName?.message}
          {...register("lastName")}
        />

        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select
              label="وضعیت"
              placeholder="انتخاب وضعیت..."
              options={STATUS_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.status?.message}
            />
          )}
        />
      </FilterCollapseBar>
    </form>
  );
};

export default ReportFilterBar;
