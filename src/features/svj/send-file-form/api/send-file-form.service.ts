import { http } from "@/shared/services/http/http-service";
import type {
  PayTypesItem,
  CheckStructurePayload,
  CheckStructureResult,
  BabatTypeOptionItem,
  SubmitSendFilePayload,
  registerSendFilePayload,
} from "../types/send-file-form.types";
import { mockCheckStructureOk } from "@/mocks/domains/salary-pay/salary-pay.data"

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
    formData.append("FileType", payload.FileType);
    formData.append("CheckNationCode", String(payload.CheckNationCode));
    formData.append("file", payload.file);
    formData.append("error", String(payload.error));
    formData.append("Babat", String(payload.Babat));
    if (payload.Sonati) {
      formData.append("Sonati", payload.Sonati);
    }

    return http.post<CheckStructureResult>("/api/SalaryPay/fileCheck", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      showSuccessToast: true,
      showErrorToast: true,
    });
  },

  submitSendFile: async (payload: SubmitSendFilePayload): Promise<void> => {
    // در محیط توسعه اگر روی سابمیت نهایی فایل هم خطای شرکتی گرفتید:
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return;
    }

    const formData = new FormData();
    formData.append("payTypes", payload.payTypes);
    formData.append("babatType", payload.babatType);
    formData.append("fileFormat", payload.fileFormat);
    formData.append("acceptTerms", String(payload.acceptTerms));
    formData.append("file", payload.file);

    return http.post<void>("/api/Svj/SubmitSendFile", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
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

    return http.post<void>("/api/SalaryPay/Register", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      showSuccessToast: true,
      showErrorToast: true,
    });
  },
};
