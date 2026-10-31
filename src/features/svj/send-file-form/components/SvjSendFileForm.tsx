import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, FileCheck2, RefreshCw, Send } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import Checkbox from "@/shared/components/ui/checkbox";
import { Select } from "@/shared/components/ui/select";
import { FileUploader } from "@/shared/components/ui/file-uploader";

import {
  sendFileFormSchema,
  type SendFileFormSchemaType,
} from "../schemas/send-file-form.schema";
import { useSendFileFormData } from "../api/useSendFileFormData";
import { sendFileFormService } from "../api/send-file-form.service";
import type { SvjSendFileFormProps } from "../types/send-file-form.types";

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
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<SendFileFormSchemaType>({
    resolver: zodResolver(sendFileFormSchema),
    defaultValues: {
      payTypes: "",
      babatType: "",
      fileFormat: "",
      acceptTerms: false,
      files: [],
    },
    mode: "onChange",
  });

  const [selectedFiles, currentPayType, currentBabat, currentFormat] = useWatch({
    control,
    name: ["files", "payTypes", "babatType", "fileFormat"],
  });

  // مقدار فرمت مجاز فایل
  const matchedOption = fileFormatOptions.find((opt) => opt.value === currentFormat);
  const currentAccept = matchedOption?.accept ?? ".xlsx,.xls,.csv,.txt";

  const handleCheckStructure = async () => {
    const isValid = await trigger(["payTypes", "babatType", "fileFormat", "files"]);
    if (!isValid) {
      toast.warning("لطفاً ابتدا تمام فیلدهای اجباری و فایل را انتخاب فرمایید.");
      return;
    }

    const file = selectedFiles?.[0];
    if (!(file instanceof File)) {
      toast.error("فایل انتخابی نامعتبر است.");
      return;
    }

    // ریست کردن بلافاصله وضعیت تایید قبلی هنگام شروع بررسی مجدد
    setIsStructureVerified(false);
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

      setIsStructureVerified(true);
      console.log(res);
      toast.success("ساختار فایل با موفقیت بررسی و تایید شد.");
    } catch {
      setIsStructureVerified(false);
    } finally {
      setIsCheckingStructure(false);
    }
  };

  const onSubmit = async (values: SendFileFormSchemaType) => {
    if (!isStructureVerified) {
      toast.warning("پیش از ارسال نهایی، باید ساختار فایل بررسی و تایید گردد.");
      return;
    }

    const file = values.files?.[0];
    if (!(file instanceof File)) return;

    setIsSubmitting(true);
    try {
      await sendFileFormService.submitSendFile({
        payTypes: values.payTypes,
        babatType: values.babatType,
        fileFormat: values.fileFormat,
        acceptTerms: values.acceptTerms,
        file,
      });

      toast.success("اطلاعات فایل با موفقیت ارسال شد.");
      onSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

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
                setIsStructureVerified(false);
                // در صورت تغییر فرمت، فایل قبلی پاک می‌شود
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
                setIsStructureVerified(false);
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
                setIsStructureVerified(false);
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
                // هر بار حذف فایل، تغییر فایل یا انتخاب مجدد، وضعیت تایید کاملاً ریست می‌شود
                setIsStructureVerified(false);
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

      <div className="space-y-2"></div>

      <div className="rounded-xl border border-warning/30 bg-warning/5 p-4">
        <div className="space-y-2">
          <Controller
            name="acceptTerms"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="accept-terms-checkbox"
                checked={field.value}
                onCheckedChange={field.onChange}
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
      </div>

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
              <span>ساختار فایل تایید شد؛ آماده ارسال</span>
            </div>
          )}
        </div>

        {isStructureVerified && !isCheckingStructure && (
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={isSubmitting}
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
