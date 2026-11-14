import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';
import AccountBalanceBadge from '@/shared/components/common/account-balance-badge/AccountBalanceBadge';
import PayaSendFileList from '@/features/paya/send-file-list/components/PayaSendFileList';

const PayaSendFileListPage: FC = () => {
  return (
    <PageContainer
      title="لیست فایل‌های ارسال شده"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
      extra={<AccountBalanceBadge/>}
    >
      <PayaSendFileList />
    </PageContainer>
  );
};

export default PayaSendFileListPage;
