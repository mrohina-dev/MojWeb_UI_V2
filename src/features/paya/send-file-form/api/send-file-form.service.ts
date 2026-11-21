import { http } from "@/shared/services/http/http-service";
import type {
  CheckStructurePayload,
  CheckStructureResult,
  BabatTypeOptionItem,
  registerSendFilePayload,
} from "../types/send-file-form.types";
import { mockCheckStructureOk } from "@/mocks/domains/paya/paya.data"

export const sendFileFormService = {

  // دریافت لیست بابت (Babat)
  getBabat: async (): Promise<BabatTypeOptionItem[]> => {
    return http.get<BabatTypeOptionItem[]>("/api/Satna/GetBabat");
  },

  // بررسی ساختار فایل
  checkFileStructure: async (payload: CheckStructurePayload): Promise<CheckStructureResult> => {
    // --------------------------------------------------------------------------
    // در محیط توسعه، برای جلوگیری از خطای سرویس‌ورکر شرکتی روی فایل‌های باینری
    // --------------------------------------------------------------------------
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 600)); // تاخیر صوری شبکه
      return mockCheckStructureOk;
    }

    // --------------------------------------------------------------------------
    // در محیط پروداکشن، درخواست واقعی همراه با فایل ارسال می‌شود
    // --------------------------------------------------------------------------
    const formData = new FormData();
    formData.append("file", payload.file);
    formData.append("Babat", String(payload.Babat));

    return http.post<CheckStructureResult>("/api/Paya/PayaFileCheck", formData, {
      showSuccessToast: true,
      showErrorToast: true,
    });
  },

  // ارسال نهایی فرم
  registerSendFile: async (payload: registerSendFilePayload): Promise<void> => {

    const formData = new FormData();
    formData.append("Account", payload.Account);
    formData.append("Serial", payload.Serial);
    formData.append("SumPrice", payload.SumPrice);
    formData.append("TotalCount", payload.TotalCount);
    formData.append("Otp", payload.Otp);

    return http.post<void>("/api/Paya/Register", formData, {
      showSuccessToast: true,
      showErrorToast: true,
    });
  },
};
