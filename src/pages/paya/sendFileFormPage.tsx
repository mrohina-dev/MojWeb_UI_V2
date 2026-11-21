import type { FC } from "react";
import { UploadCloud } from "lucide-react";
import PageContainer from "@/shared/components/layout/page-container";
import PayaSendFileForm from "@/features/paya/send-file-form/components/payaSendFileForm";

export const PayaSendFileFormPage: FC = () => {
  const handleSuccess = () => {
    // ریدایرکت یا تغییر وضعیت پس از ارسال موفق
    console.log("File sent successfully");
  };

  return (
    <PageContainer
      title="فرم انتقال فایل"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
      titleSlot={<UploadCloud className="size-5" />}
    >
      {/* فرم */}
      <PayaSendFileForm onSuccess={handleSuccess} />
    </PageContainer>
  );
};

export default PayaSendFileFormPage;
