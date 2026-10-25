import * as React from "react";
import { Dialog } from "@/shared/components/ui/dialog";
import { formatFileSize } from "./file-uploader.utils";
import { FileText, Image as ImageIcon } from "lucide-react";
import type { FileUploaderPreviewDialogProps } from "./file-uploader.types";

function useFileObjectUrl(file: File | null, enabled: boolean): string | null {
  const currentUrlRef = React.useRef<string | null>(null);

  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      if (file && enabled) {
        const url = URL.createObjectURL(file);
        currentUrlRef.current = url;
        onStoreChange();

        return () => {
          URL.revokeObjectURL(url);
          currentUrlRef.current = null;
        };
      }

      currentUrlRef.current = null;
      return () => {};
    },
    [file, enabled]
  );

  const getSnapshot = React.useCallback(() => currentUrlRef.current, []);

  return React.useSyncExternalStore(subscribe, getSnapshot, () => null);
}

export const FileUploaderPreviewDialog: React.FC<
  FileUploaderPreviewDialogProps
> = ({ file, open, onOpenChange }) => {
  const objectUrl = useFileObjectUrl(file, open);

  if (!file) return null;

  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const isImage = file.type.startsWith("image/");

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size={isPdf ? "xl" : "lg"}
      showMaximizeButton
      draggable
      title={
        <div className="flex items-center gap-2 text-sm sm:text-base font-semibold truncate">
          {isPdf ? (
            <FileText className="size-5 text-destructive shrink-0" />
          ) : (
            <ImageIcon className="size-5 text-primary shrink-0" />
          )}
          <span className="truncate" title={file.name}>
            {file.name}
          </span>
          <span className="text-xs text-muted-foreground font-normal shrink-0">
            ({formatFileSize(file.size)})
          </span>
        </div>
      }
      contentClassName="max-h-[85vh] flex flex-col p-4 sm:p-6 overflow-hidden"
    >
      <div className="relative flex-1 w-full min-h-87.5 max-h-[70vh] rounded-lg border border-border/80 bg-muted/20 flex items-center justify-center overflow-auto p-2">
        {objectUrl && isImage && (
          <img
            src={objectUrl}
            alt={file.name}
            className="max-h-full max-w-full object-contain rounded select-none shadow-xs"
          />
        )}

        {objectUrl && isPdf && (
          <iframe
            src={objectUrl}
            title={`پیش‌نمایش ${file.name}`}
            className="w-full h-full min-h-125 rounded border-0 bg-card"
          />
        )}

        {!isImage && !isPdf && (
          <div className="text-center text-sm text-muted-foreground p-8">
            امکان پیش‌نمایش این فرمت در پنجره وجود ندارد.
          </div>
        )}
      </div>
    </Dialog>
  );
};

FileUploaderPreviewDialog.displayName = "FileUploaderPreviewDialog";

export default FileUploaderPreviewDialog;
