import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, FileCheck2, Send } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import Checkbox from "@/shared/components/ui/checkbox";
import { Select } from "@/shared/components/ui/select";
import { FileUploader } from "@/shared/components/ui/file-uploader";
import { Label } from "@/shared/components/ui/label";

import {
    sendFileFormSchema,
    type SendFileFormSchemaType,
} from "../schemas/send-file-form.schema";
import { useSendFileFormData } from "../api/useSendFileFormData";
import { sendFileFormService } from "../api/send-file-form.service";

interface SvjSendFileFormProps {
    onSuccess?: () => void;
}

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
        watch,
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

    const selectedFiles = watch("files");
    const currentPayType = watch("payTypes");
    const currentBabat = watch("babatType");
    const currentFormat = watch("fileFormat");

    // دریافت مقدار داینامیک accept بر اساس نوع فایل انتخابی
    const currentAccept = React.useMemo(() => {
        const matchedOption = fileFormatOptions.find(
            (opt) => opt.value === currentFormat
        );
        // اگر فرمتی انتخاب نشده باشد، تمام پسوندهای مجاز را پوشش می‌دهد
        return matchedOption?.accept ?? ".xlsx,.xls,.csv,.txt";
    }, [currentFormat, fileFormatOptions]);

    // ریست تایید ساختار هنگام تغییر هر یک از فیلدهای کلیدی
    React.useEffect(() => {
        setIsStructureVerified(false);
    }, [selectedFiles, currentPayType, currentBabat, currentFormat]);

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
            toast.success(res?.message || "ساختار فایل با موفقیت تایید گردید.");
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
                                // پاک‌کردن فایل قبلی در صورت تغییر فرمت تا فایل نامعتبر با فرمت جدید ارسال نشود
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
                            onValueChange={field.onChange}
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
                            onValueChange={field.onChange}
                            error={errors.babatType?.message}
                            isLoading={isLoadingBabat}
                            searchable
                            searchPlaceholder="جست‌وجوی بابت..."
                            required
                        />
                    )}
                />
            </div>

            <div className="space-y-2">
                <Label
                    htmlFor="file-uploader-input"
                    required
                    hasError={Boolean(errors.files?.message)}
                >
                    لطفا فایل خود را انتخاب نمائید
                </Label>

                <Controller
                    name="files"
                    control={control}
                    render={({ field }) => (
                        <FileUploader
                            key={currentFormat}
                            id="file-uploader-input"
                            value={field.value}
                            onValueChange={(files) => field.onChange(files)}
                            maxFiles={1}
                            maxSize={10 * 1024 * 1024}
                            accept={currentAccept}
                            error={errors.files?.message}
                        />
                    )}
                />
            </div>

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
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant={isStructureVerified ? "muted" : "secondary"}
                        onClick={handleCheckStructure}
                        loading={isCheckingStructure}
                        disabled={isCheckingStructure || isSubmitting}
                        iconStart={
                            isStructureVerified ? (
                                <CheckCircle2 className="size-4 text-emerald-600" />
                            ) : (
                                <FileCheck2 className="size-4" />
                            )
                        }
                    >
                        {isStructureVerified ? "ساختار بررسی و تایید شد" : "بررسی ساختار فایل"}
                    </Button>

                    {isStructureVerified && (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 animate-in fade-in-50">
                            <CheckCircle2 className="size-3.5" />
                            فایل آماده ارسال است
                        </span>
                    )}
                </div>

                {isStructureVerified && (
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
