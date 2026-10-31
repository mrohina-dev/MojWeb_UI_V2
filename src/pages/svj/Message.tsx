import type { FC } from 'react';
import PageContainer from '@/shared/components/layout/page-container';
import EmptyState from '@/shared/components/common/empty-state';

export const MessagePage: FC = () => {
  return (
    <PageContainer
      title="لیست پیام ها"
      size="sm"
      headerProps={{ variant: 'primary' }}
      withCard={true}
    >
      <EmptyState
        message="پیامی برای نمایش وجود ندارد."
        appearance="minimal"
        variant="primary"
      />
    </PageContainer>
  );
};

export default MessagePage;
