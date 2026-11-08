import * as React from "react";
import { UploadCloud } from "lucide-react";
import { SvjSendFileForm } from "@/features/svj/send-file-form/components/SvjSendFileForm";
import PageContainer from "@/shared/components/layout/page-container";

export const SvjSendFileFormPage: React.FC = () => {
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
      <SvjSendFileForm onSuccess={handleSuccess} />
    </PageContainer>
  );
};

export default SvjSendFileFormPage;
