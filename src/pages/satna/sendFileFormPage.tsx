import type { FC } from "react";
import { UploadCloud } from "lucide-react";
import PageContainer from "@/shared/components/layout/page-container";
import SatnaSendFileForm from "@/features/satna/send-file-form/components/satnaSendFileForm";

export const satnaSendFileFormPage: FC = () => {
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
      <SatnaSendFileForm onSuccess={handleSuccess} />
    </PageContainer>
  );
};

export default satnaSendFileFormPage;
