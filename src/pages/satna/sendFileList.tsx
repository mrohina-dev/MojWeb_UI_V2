import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';
import AccountBalanceBadge from '@/shared/components/common/account-balance-badge/AccountBalanceBadge';
import SatnaSendFileList from '@/features/satna/send-file-list/components/SatnaSendFileList';

const SatnaSendFileListPage: FC = () => {
  return (
    <PageContainer
      title="لیست فایل‌های ارسال شده"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
      extra={<AccountBalanceBadge/>}
    >
      <SatnaSendFileList />
    </PageContainer>
  );
};

export default SatnaSendFileListPage;
