import { useEffect, useState } from 'react';

import type {
  SendFileListItem,
  SendFileListService,
} from '../types/send-file.types';

export function useSendFileList(
  getSendFileList: SendFileListService['getSendFileList'],
) {
  const [data, setData] = useState<SendFileListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [reloadTrigger, setReloadTrigger] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setIsLoading(true);

      try {
        const response = await getSendFileList({
          page: pageIndex,
          size: pageSize,
        });

        if (ignore) return;

        setData(response.uploadedFile ?? []);
        setTotalCount(response.totalCount ?? 0);
      } catch {
        if (ignore) return;

        setData([]);
        setTotalCount(0);
        // فرض: خطای HTTP در interceptor نمایش داده می‌شود.
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [getSendFileList, pageIndex, pageSize, reloadTrigger]);

  const refetch = () => {
    setReloadTrigger((previous) => previous + 1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPageIndex(1);
  };

  return {
    data,
    totalCount,
    isLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize: handlePageSizeChange,
    refetch,
  };
}
