import { z } from "zod";

export const sendFileFormSchema = z.object({
  payTypes: z.string().min(1, "انتخاب نوع واریز / حساب مبدا الزامی است"),

  babatType: z.string().min(1, "انتخاب بابت الزامی است"),

  fileFormat: z.string().min(1, "انتخاب قالب فایل الزامی است"),

  acceptTerms: z.boolean(),

  files: z
    .array(
      z.custom<File>((val) => val instanceof File, {
        message: "فایل انتخاب‌شده نامعتبر است",
      })
    )
    .min(1, "بارگذاری فایل الزامی است")
    .max(1, "تنها یک فایل مجاز به بارگذاری است"),

  securityCode: z.string().optional(),
});

export type SendFileFormSchemaType = z.infer<typeof sendFileFormSchema>;
