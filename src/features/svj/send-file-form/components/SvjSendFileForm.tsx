import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  Hash,
  KeyRound,
  Layers,
  RefreshCw,
  Send,
  Wallet,
} from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import Checkbox from "@/shared/components/ui/checkbox";
import { PasswordInput } from "@/shared/components/ui/password-input";
import { Select } from "@/shared/components/ui/select";
import { FileUploader } from "@/shared/components/ui/file-uploader";
import { Card } from "@/shared/components/ui/card";

import {
  sendFileFormSchema,
  type SendFileFormSchemaType,
} from "../schemas/send-file-form.schema";
import { useSendFileFormData } from "../api/useSendFileFormData";
import { sendFileFormService } from "../api/send-file-form.service";
import type {
  CheckStructureResult,
  SvjSendFileFormProps,
} from "../types/send-file-form.types";
import { formatPrice } from "@/shared/lib/formatters";

const defaultFormValues: SendFileFormSchemaType = {
  payTypes: "",
  babatType: "",
  fileFormat: "",
  acceptTerms: false,
  files: [],
  securityCode: "",
};

export const SvjSendFileForm: React.FC<SvjSendFileFormProps> = ({ onSuccess }) => {
  const {
    payTypeOptions,
    babatOptions,
    fileFormatOptions,
    isLoadingPayTypes,
    isLoadingBabat,
  } = useSendFileFormData();

  const [isCheckingStructure, setIsCheckingStructure] = React.useState(false);
  const [isStructureVerified, setIsStructureVerified] = React.useState(false);
  const [structureResult, setStructureResult] =
    React.useState<CheckStructureResult | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    trigger,
    formState: { errors },
  } = useForm<SendFileFormSchemaType>({
    resolver: zodResolver(sendFileFormSchema),
    defaultValues: defaultFormValues,
    mode: "onChange",
  });

  const [
    selectedFiles,
    currentPayType,
    currentBabat,
    currentFormat,
    currentSecurityCode,
  ] = useWatch({
    control,
    name: ["files", "payTypes", "babatType", "fileFormat", "securityCode"],
  });

  const matchedOption = fileFormatOptions.find((opt) => opt.value === currentFormat);
  const currentAccept = matchedOption?.accept ?? ".xlsx,.xls,.csv,.txt";

  const resetVerificationState = React.useCallback(() => {
    setIsStructureVerified(false);
    setStructureResult(null);
    setValue("securityCode", "", { shouldValidate: false, shouldDirty: false });
  }, [setValue]);

  const handleCheckStructure = async () => {
    const isFormValid = await trigger(["payTypes", "babatType", "fileFormat", "files"]);
    if (!isFormValid) {
      toast.warning("لطفاً ابتدا تمام فیلدهای اجباری و فایل را انتخاب فرمایید.");
      return;
    }

    const file = selectedFiles?.[0];
    if (!(file instanceof File)) {
      toast.error("فایل انتخابی نامعتبر است.");
      return;
    }

    resetVerificationState();
    setIsCheckingStructure(true);

    try {
      const res = await sendFileFormService.checkFileStructure({
        PayType: currentPayType,
        FileType: currentFormat,
        CheckNationCode: true,
        file,
        error: false,
        Babat: currentBabat,
      });

      setStructureResult(res);
      setIsStructureVerified(true);
    } catch {
      resetVerificationState();
    } finally {
      setIsCheckingStructure(false);
    }
  };

  const onSubmit = async (values: SendFileFormSchemaType) => {
    if (!isStructureVerified || !structureResult) {
      toast.warning("پیش از ارسال نهایی، باید ساختار فایل بررسی و تایید گردد.");
      return;
    }

    if (!values.securityCode?.trim()) {
      toast.error("لطفاً رمز امنیتی را وارد فرمایید.");
      return;
    }

    const file = values.files?.[0];
    if (!(file instanceof File)) return;

    console.log("=== SEND FILE SUBMIT PAYLOAD ===", {
      formValues: values,
      fileCheckResult: structureResult,
    });

    setIsSubmitting(true);
    try {
      await sendFileFormService.submitSendFile({
        payTypes: values.payTypes,
        babatType: values.babatType,
        fileFormat: values.fileFormat,
        acceptTerms: Boolean(values.acceptTerms),
        file,
      });

      toast.success("اطلاعات فایل با موفقیت ارسال شد.");
      reset(defaultFormValues);
      resetVerificationState();
      onSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const areRequiredFieldsFilled = Boolean(
    currentPayType &&
    currentBabat &&
    currentFormat &&
    selectedFiles &&
    selectedFiles.length > 0 &&
    currentSecurityCode?.trim()
  );

  const isSubmitDisabled =
    !isStructureVerified ||
    !structureResult ||
    !areRequiredFieldsFilled ||
    isSubmitting ||
    isCheckingStructure;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Controller
          name="fileFormat"
          control={control}
          render={({ field }) => (
            <Select
              label="لطفا نوع فایل را مشخص نمائید"
              placeholder="انتخاب فرمت فایل..."
              options={fileFormatOptions}
              value={field.value}
              onValueChange={(val) => {
                field.onChange(val);
                resetVerificationState();
                if (selectedFiles?.length) {
                  setValue("files", [], { shouldValidate: true });
                }
              }}
              error={errors.fileFormat?.message}
              required
            />
          )}
        />

        <Controller
          name="payTypes"
          control={control}
          render={({ field }) => (
            <Select
              label="لطفا نوع واریز را مشخص نمائید"
              placeholder="انتخاب نوع واریز..."
              options={payTypeOptions}
              value={field.value}
              onValueChange={(val) => {
                field.onChange(val);
                resetVerificationState();
              }}
              error={errors.payTypes?.message}
              isLoading={isLoadingPayTypes}
              searchable
              searchPlaceholder="جست‌وجوی نوع واریز..."
              required
            />
          )}
        />

        <Controller
          name="babatType"
          control={control}
          render={({ field }) => (
            <Select
              label="لطفا بابت را مشخص نمائید"
              placeholder="انتخاب بابت..."
              options={babatOptions}
              value={field.value}
              onValueChange={(val) => {
                field.onChange(val);
                resetVerificationState();
              }}
              error={errors.babatType?.message}
              isLoading={isLoadingBabat}
              searchable
              searchPlaceholder="جست‌وجوی بابت..."
              required
            />
          )}
        />

        <Controller
          name="files"
          control={control}
          render={({ field }) => (
            <FileUploader
              key={currentFormat}
              id="file-uploader-input"
              label="لطفا فایل خود را انتخاب نمائید"
              value={field.value}
              onValueChange={(files) => {
                field.onChange(files);
                resetVerificationState();
              }}
              maxFiles={1}
              maxSize={10 * 1024 * 1024}
              accept={currentAccept}
              error={errors.files?.message}
              required
            />
          )}
        />
      </div>

      <Card variant="warning" size="sm">
        <div className="space-y-2">
          <Controller
            name="acceptTerms"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="accept-terms-checkbox"
                checked={field.value}
                onCheckedChange={(checked) => {
                  field.onChange(checked);
                  resetVerificationState();
                }}
                label="بررسی کد ملی و شماره حساب"
              />
            )}
          />
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-5 shrink-0 text-warning-500" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              در صورت انتخاب گزینه فوق تطابق کد ملی با شماره حساب صورت پذیرفته و نتیجه اعلام می شود
            </p>
          </div>
        </div>
      </Card>

      {isStructureVerified && structureResult && !isCheckingStructure && (
        <Card
          variant="default"
          size="default"
          icon={<CheckCircle2 className="size-4 text-emerald-600" />}
          title="خلاصه اطلاعات ساختار فایل تایید شده"
          className="animate-in fade-in-50 slide-in-from-top-2 duration-300"
          headerBorder={false}
        >
          {/* ردیف ۳تایی کارت‌های آماری */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card
              size="xs"
              variant="muted"
              iconVariant="primary"
              icon={<Wallet className="size-4" />}
              description={structureResult.Account}
              title="شماره حساب"
            />

            <Card
              size="xs"
              variant="muted"
              iconVariant="success"
              icon={<Hash className="size-4" />}
              title="مجموع پرداختی"
              description={formatPrice(structureResult.SumPrice, { unit: "ریال" })}
            />

            <Card
              size="xs"
              variant="muted"
              iconVariant="lightPrimary"
              icon={<Layers className="size-4" />}
              title="مجموع تعداد رکوردها"
              description={structureResult.TotalCount + " عدد"}
            />
            <Controller
              name="securityCode"
              control={control}
              render={({ field }) => (
                <PasswordInput
                  id="securityCode"
                  label="رمز امنیتی تایید ارسال"
                  required
                  iconStart={<KeyRound className="size-4" />}
                  placeholder="رمز امنیتی..."
                  autoComplete="one-time-code"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={errors.securityCode?.message}
                />
              )}
            />
          </div>
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={handleCheckStructure}
            loading={isCheckingStructure}
            disabled={isCheckingStructure || isSubmitting}
            iconStart={
              isStructureVerified ? (
                <RefreshCw className="size-4 text-muted-foreground" />
              ) : (
                <FileCheck2 className="size-4" />
              )
            }
          >
            {isStructureVerified ? "بررسی مجدد ساختار فایل" : "بررسی ساختار فایل"}
          </Button>

          {isStructureVerified && !isCheckingStructure && (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600 animate-in fade-in-50 duration-200">
              <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
              <span>ساختار فایل تایید شد؛ مشخصات و رمز را بررسی کنید</span>
            </div>
          )}
        </div>

        {isStructureVerified && !isCheckingStructure && (
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={isSubmitDisabled}
            iconStart={<Send className="size-4" />}
            className="animate-in fade-in zoom-in-95 duration-200"
          >
            ثبت و ارسال فایل
          </Button>
        )}
      </div>
    </form>
  );
};
