import { useEffect, useState } from "react";
import type { SelectOption } from "@/shared/components/ui/select/select.types";
import { sendFileFormService } from "./send-file-form.service";

export interface FileFormatOption extends SelectOption {
  accept: string;
}

// قالب‌های فایل به همراه پسوندهای مجاز هر فرمت
export const FILE_FORMAT_OPTIONS: FileFormatOption[] = [
  {
    value: "excel",
    label: "اکسل (Excel)",
    accept: ".xlsx,.xls",
  },
  {
    value: "text",
    label: "متنی (Text)",
    accept: ".csv,.txt",
  },
];

export const useSendFileFormData = () => {
  const [payTypeOptions, setPayTypeOptions] = useState<SelectOption[]>([]);
  const [babatOptions, setBabatOptions] = useState<SelectOption[]>([]);

  const [isLoadingPayTypes, setIsLoadingPayTypes] = useState(true);
  const [isLoadingBabat, setIsLoadingBabat] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [payTypesRes, babatRes] = await Promise.allSettled([
          sendFileFormService.getPayTypes(),
          sendFileFormService.getBabat(),
        ]);

        if (!isMounted) return;

        if (payTypesRes.status === "fulfilled" && payTypesRes.value) {
          const options: SelectOption[] = payTypesRes.value.map((item) => ({
            value: String(item.id),
            label: `${item.paycode} - ${item.descPay}`,
          }));
          setPayTypeOptions(options);
        } else {
          setPayTypeOptions([]);
        }

        if (babatRes.status === "fulfilled" && babatRes.value) {
          const options: SelectOption[] = babatRes.value.map((item) => ({
            value: String(item.value),
            label: item.label,
          }));
          setBabatOptions(options);
        } else {
          setBabatOptions([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingPayTypes(false);
          setIsLoadingBabat(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    payTypeOptions,
    babatOptions,
    fileFormatOptions: FILE_FORMAT_OPTIONS,
    isLoadingPayTypes,
    isLoadingBabat,
  };
};
