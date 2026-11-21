import { http } from "@/shared/services/http/http-service";
import type {
  PayTypesItem,
  CheckStructurePayload,
  CheckStructureResult,
  BabatTypeOptionItem,
  registerSendFilePayload,
} from "../types/send-file-form.types";
import { mockCheckStructureOk } from "@/mocks/domains/satna/satna.data"

export const sendFileFormService = {
  // دریافت لیست نوع واریز (PayTypes)
  getPayTypes: async (): Promise<PayTypesItem[]> => {
    return http.get<PayTypesItem[]>("/api/SalaryPay/GetPayType");
  },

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
    formData.append("PayType", String(payload.PayType));
    formData.append("file", payload.file);
    formData.append("Babat", String(payload.Babat));

    return http.post<CheckStructureResult>("/api/Satna/SatnaFileCheck", formData, {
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

    return http.post<void>("/api/Satna/Register", formData, {
      showSuccessToast: true,
      showErrorToast: true,
    });
  },
};
