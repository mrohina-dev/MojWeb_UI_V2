import { z } from "zod";

export const sendFileFormSchema = z.object({
  payTypes: z
    .string({ error: "انتخاب نوع واریز / حساب مبدا الزامی است" })
    .min(1, "انتخاب نوع واریز / حساب مبدا الزامی است"),

  babatType: z
    .string({ error: "انتخاب بابت الزامی است" })
    .min(1, "انتخاب بابت الزامی است"),

  fileFormat: z
    .string({ error: "انتخاب قالب فایل الزامی است" })
    .min(1, "انتخاب قالب فایل الزامی است"),

  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "تایید صحت داده‌ها و ساختار فایل الزامی است",
  }),

  files: z
    .array(
      z.custom<File>((val) => val instanceof File, {
        message: "فایل انتخاب‌شده نامعتبر است",
      })
    )
    .min(1, "بارگذاری فایل الزامی است")
    .max(1, "تنها یک فایل مجاز به بارگذاری است"),
});

export type SendFileFormSchemaType = z.infer<typeof sendFileFormSchema>;
