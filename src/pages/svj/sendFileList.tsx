import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';
import SvjSendFileList from '@/features/svj/send-file-list';
import AccountBalanceBadge from '@/shared/components/common/account-balance-badge/AccountBalanceBadge';

const SvjSendFileListPage: FC = () => {
  return (
    <PageContainer
      title="لیست فایل‌های ارسال شده"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
      extra={<AccountBalanceBadge/>}
    >
      <SvjSendFileList />
    </PageContainer>
  );
};

export default SvjSendFileListPage;
