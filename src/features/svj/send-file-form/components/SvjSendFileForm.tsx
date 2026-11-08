import { useCallback, useState, type FC } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  CheckCircle2,
  // Eye,
  FileCheck2,
  Hash,
  KeyRound,
  Layers,
  RefreshCw,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { Button } from "@/shared/components/ui/button";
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

export const SvjSendFileForm: FC<SvjSendFileFormProps> = ({ onSuccess }) => {
  const {
    payTypeOptions,
    babatOptions,
    fileFormatOptions,
    isLoadingPayTypes,
    isLoadingBabat,
  } = useSendFileFormData();

  const [isCheckingStructure, setIsCheckingStructure] = useState<boolean>(false);
  const [isStructureVerified, setIsStructureVerified] = useState<boolean>(false);
  const [structureResult, setStructureResult] = useState<CheckStructureResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  // const [isDetailLoading, setIsDetailLoading] = useState<boolean>(false);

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

  const resetVerificationState = useCallback(() => {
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
      toast.success("ساختار فایل با موفقیت بررسی و تأیید شد.");
    } catch {
      resetVerificationState();
    } finally {
      setIsCheckingStructure(false);
    }
  };

  // const handleViewFileDetail = () => {
  //   setIsDetailLoading(true);
  //   console.log("detail click")
  //   setIsDetailLoading(false);
  // }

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

    setIsSubmitting(true);
    try {
      await sendFileFormService.registerSendFile({
        Account: structureResult.Account,
        Serial: structureResult.Serial,
        SumPrice: structureResult.SumPrice,
        TotalCount: structureResult.TotalCount,
        Otp: values.securityCode,
      });

      reset(defaultFormValues);
      resetVerificationState();
      onSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasSelectedFile = Boolean(selectedFiles && selectedFiles.length > 0);

  const areRequiredFieldsFilled = Boolean(
    currentPayType &&
    currentBabat &&
    currentFormat &&
    hasSelectedFile &&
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
      {/* فاز ۱: انتخاب پارامترها و آپلود فایل */}
      <div className="space-y-5 rounded-2xl border border-border/80 bg-card p-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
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

        {/* بخش آپلود فایل */}

        {/* اکشن بررسی ساختار فایل (دقیقاً زیر آپلودر و متصل به فاز اول) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex gap-3">
            <Button
              type="button"
              variant={isStructureVerified ? "secondary" : "primary"}
              onClick={handleCheckStructure}
              loading={isCheckingStructure}
              disabled={!hasSelectedFile || isCheckingStructure || isSubmitting}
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
            {/* {isStructureVerified && !isCheckingStructure && (
              <Button
                type="button"
                variant="primary"
                outline
                onClick={handleViewFileDetail}
                loading={isDetailLoading}
                disabled={isDetailLoading || isSubmitting || isCheckingStructure}
                iconStart={<Eye className="size-4" />}
              >
                مشاهده جزئیات فایل
              </Button>
            )} */}
          </div>


          {isStructureVerified && !isCheckingStructure && (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600 animate-in fade-in-50 duration-200">
              <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
              <span>ساختار فایل با موفقیت تأیید شد</span>
            </div>
          )}
        </div>
      </div>

      {/* فاز ۲: نتایج ساختار فایل و گام امنیتی ارسال */}
      {isStructureVerified && structureResult && !isCheckingStructure && (
        <div className="space-y-4 animate-in fade-in-50 slide-in-from-top-2 duration-300">
          {/* کارت خلاصه اطلاعات مالی و آماری */}
          <Card
            variant="default"
            size="default"
            icon={<CheckCircle2 className="size-4 text-emerald-600" />}
            title="خلاصه اطلاعات فایل تأییدشده"
            description="ساختار فایل معتبر است. مشخصات زیر را با دستور پرداخت خود مطابقت دهید:"
            headerBorder={false}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              <Card
                size="sm"
                variant="muted"
                iconVariant="primary"
                icon={<Wallet className="size-5" />}
                title="شماره حساب"
                descriptionClassName="text-sm pt-0.5"
                description={structureResult.Account}
              />

              <Card
                size="sm"
                variant="muted"
                iconVariant="success"
                icon={<Hash className="size-5" />}
                title="مجموع پرداختی"
                descriptionClassName="text-sm pt-0.5"
                description={formatPrice(structureResult.SumPrice, { unit: "ریال" })}
              />

              <Card
                size="sm"
                variant="muted"
                iconVariant="lightPrimary"
                icon={<Layers className="size-5" />}
                title="مجموع تعداد رکوردها"
                descriptionClassName="text-sm pt-0.5"
                description={`${structureResult.TotalCount} ردیف`}
              />
            </div>
          </Card>

          {/* کادر اختصاصی رمز امنیتی */}
          <Card
            variant="primary"
            size="default"
            icon={<ShieldCheck className="size-4" />}
            title={
              <div>
                تأییدیه امنیتی جهت ارسال نهایی <span className="text-destructive">*</span>
              </div>
            }
            headerBorder={false}
          >
            <div className="max-w-md pt-1">
              <Controller
                name="securityCode"
                control={control}
                render={({ field }) => (
                  <PasswordInput
                    id="securityCode"
                    required
                    iconStart={<KeyRound className="size-4 text-muted-foreground" />}
                    placeholder="رمز امنیتی را وارد نمایید..."
                    autoComplete="one-time-code"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={errors.securityCode?.message}
                    className="bg-card"
                  />
                )}
              />
            </div>
          </Card>
        </div>
      )}

      {/* فوتر نهایی فرم: دکمه ارسال قطعی */}
      <div className="flex items-center justify-end border-t border-border/80 pt-5">
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={isSubmitDisabled}
          iconStart={<Send className="size-4" />}
        >
          ثبت و ارسال فایل
        </Button>
      </div>
    </form>
  );
};
