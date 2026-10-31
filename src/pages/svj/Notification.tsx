import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';
import EmptyState from '@/shared/components/common/empty-state';

export const NotificationPage: FC = () => {
  return (
    <PageContainer
      title="لیست اطلاعیه ها"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={true}
    >
      <EmptyState
        message="اطلاعیه ای برای نمایش وجود ندارد."
        appearance="minimal"
        variant="primary"
      />
    </PageContainer>
  );
};

export default NotificationPage;
