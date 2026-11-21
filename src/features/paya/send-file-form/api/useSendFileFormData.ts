import { useEffect, useState } from "react";
import type { SelectOption } from "@/shared/components/ui/select/select.types";
import { sendFileFormService } from "./send-file-form.service";

export const useSendFileFormData = () => {
  const [babatOptions, setBabatOptions] = useState<SelectOption[]>([]);

  const [isLoadingBabat, setIsLoadingBabat] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [babatRes] = await Promise.allSettled([
          sendFileFormService.getBabat(),
        ]);

        if (!isMounted) return;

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
    babatOptions,
    isLoadingBabat,
  };
};
