import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';

export const MessagePage: FC = () => {
  return (
    <PageContainer
      title="لیست پیام ها"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={false}
    >
      <p> پیامی برای نمایش وجود ندارد.</p>
    </PageContainer>
  );
};

export default MessagePage;
