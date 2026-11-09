import { useCallback, useMemo, useRef, useSyncExternalStore, type FC } from "react";
import { Dialog } from "@/shared/components/ui/dialog";
import { formatFileSize, isPreviewableFile } from "./file-uploader.utils";
import { FileText, Image as ImageIcon, Files } from "lucide-react";
import Carousel from "@/shared/components/ui/carousel";
import type { FileUploaderPreviewDialogProps } from "./file-uploader.types";

function useFilesObjectUrls(files: File[], enabled: boolean): Map<File, string> {
  const urlsMapRef = useRef<Map<File, string>>(new Map());

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (enabled && files.length > 0) {
        const nextMap = new Map<File, string>();
        for (const file of files) {
          nextMap.set(file, URL.createObjectURL(file));
        }
        urlsMapRef.current = nextMap;
        onStoreChange();

        return () => {
          nextMap.forEach((url) => URL.revokeObjectURL(url));
          urlsMapRef.current = new Map();
        };
      }

      urlsMapRef.current = new Map();
      onStoreChange();
      return () => {};
    },
    [files, enabled]
  );

  const getSnapshot = useCallback(() => urlsMapRef.current, []);

  return useSyncExternalStore(subscribe, getSnapshot, () => new Map());
}

interface PreviewItemProps {
  file: File;
  url?: string;
}

const SingleFilePreviewView: FC<PreviewItemProps> = ({ file, url }) => {
  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const isImage = file.type.startsWith("image/");

  if (!isImage && !isPdf) {
    return (
      <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
        امکان پیش‌نمایش فرمت «{file.name}» وجود ندارد.
      </div>
    );
  }

  if (isImage) {
    return (
      <div className="flex h-full w-full items-center justify-center overflow-auto p-2">
        {url ? (
          <img
            src={url}
            alt={file.name}
            className="max-h-[65vh] max-w-full rounded object-contain select-none shadow-xs"
          />
        ) : (
          <div className="text-xs text-muted-foreground">در حال بارگذاری تصویر...</div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full min-h-[60vh] w-full p-1">
      {url ? (
        <iframe
          src={url}
          title={`پیش‌نمایش ${file.name}`}
          className="h-full min-h-[60vh] w-full rounded border-0 bg-card"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
          در حال بارگذاری فایل PDF...
        </div>
      )}
    </div>
  );
};

export const FileUploaderPreviewDialog: FC<FileUploaderPreviewDialogProps> = ({
  files: rawFiles,
  file: singleFile,
  initialIndex = 0,
  open,
  onOpenChange,
  dir = "rtl",
}) => {
  const isSingleFileMode = Boolean(singleFile);

  const previewableFiles = useMemo(() => {
    if (isSingleFileMode && singleFile) {
      return isPreviewableFile(singleFile) ? [singleFile] : [];
    }
    const list = rawFiles && rawFiles.length > 0 ? rawFiles : [];
    return list.filter(isPreviewableFile);
  }, [rawFiles, singleFile, isSingleFileMode]);

  const safeInitialIndex = Math.min(
    Math.max(initialIndex, 0),
    Math.max(0, previewableFiles.length - 1)
  );

  const activeTargetFile = isSingleFileMode
    ? singleFile
    : previewableFiles[safeInitialIndex] || previewableFiles[0];

  const filesForUrls = useMemo(() => {
    if (isSingleFileMode && singleFile) return [singleFile];
    return previewableFiles;
  }, [previewableFiles, singleFile, isSingleFileMode]);

  const objectUrls = useFilesObjectUrls(filesForUrls, open);

  if (!activeTargetFile || !isPreviewableFile(activeTargetFile)) return null;

  const isPdf =
    activeTargetFile.type === "application/pdf" ||
    activeTargetFile.name.toLowerCase().endsWith(".pdf");

  const isSingleView = isSingleFileMode || previewableFiles.length <= 1;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size={isPdf ? "xl" : "lg"}
      showMaximizeButton
      draggable
      title={
        isSingleView ? (
          <div className="flex items-center gap-2 truncate text-sm font-semibold sm:text-base">
            {isPdf ? (
              <FileText className="size-5 shrink-0 text-destructive" />
            ) : (
              <ImageIcon className="size-5 shrink-0 text-primary" />
            )}
            <span className="truncate" title={activeTargetFile.name}>
              {activeTargetFile.name}
            </span>
            <span className="shrink-0 text-xs font-normal text-muted-foreground">
              ({formatFileSize(activeTargetFile.size)})
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 truncate text-sm font-semibold sm:text-base">
            <Files className="size-5 shrink-0 text-primary" />
            <span>پیش‌نمایش فایل‌ها</span>
            <span className="shrink-0 text-xs font-normal text-muted-foreground">
              ({previewableFiles.length} فایل)
            </span>
          </div>
        )
      }
      contentClassName="max-h-[85vh] flex flex-col p-4 sm:p-6 overflow-hidden"
    >
      <div className="relative flex min-h-87.5 flex-1 w-full max-h-[70vh] items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-muted/20">
        {isSingleView ? (
          <SingleFilePreviewView
            file={activeTargetFile}
            url={objectUrls.get(activeTargetFile)}
          />
        ) : (
          <Carousel
            key={`carousel-${open}-${safeInitialIndex}`}
            slidesPerView={1}
            gap={0}
            dir={dir}
            showButtons
            buttonsPosition="inside"
            buttonsVariant="secondary"
            buttonsSize="sm"
            showCounter
            counterPosition="bottom-center"
            className="h-full w-full"
            renderItem={(_, idx) => {
              const fileItem = previewableFiles[idx];
              return (
                <div className="flex h-full w-full items-center justify-center">
                  <SingleFilePreviewView
                    file={fileItem}
                    url={objectUrls.get(fileItem)}
                  />
                </div>
              );
            }}
            items={previewableFiles.map((f, i) => ({ id: `${f.name}-${i}` }))}
          />
        )}
      </div>
    </Dialog>
  );
};

FileUploaderPreviewDialog.displayName = "FileUploaderPreviewDialog";

export default FileUploaderPreviewDialog;
