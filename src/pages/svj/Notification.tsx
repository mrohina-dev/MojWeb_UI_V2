import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';

export const NotificationPage: FC = () => {
  return (
    <PageContainer
      title="لیست اطلاعیه ها"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
    >
      <p> اطلاعیه ای برای نمایش وجود ندارد.</p>
    </PageContainer>
  );
};

export default NotificationPage;
