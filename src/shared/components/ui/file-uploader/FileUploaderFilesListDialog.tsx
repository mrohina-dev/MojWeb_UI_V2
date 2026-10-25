import * as React from "react";
import { Dialog } from "@/shared/components/ui/dialog";
import { Files } from "lucide-react";
import { FileUploaderItemList } from "./FileUploaderItemList";
import type { FileUploaderFilesListDialogProps } from "./file-uploader.types";

export const FileUploaderFilesListDialog: React.FC<
  FileUploaderFilesListDialogProps
> = ({
  open,
  onOpenChange,
  files,
  onRemoveFile,
  onPreviewFile,
  showPreviewButton = true,
  showClearButton = true,
  actionSlot,
  disabled = false,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="default"
      draggable
      title={
        <div className="flex items-center gap-2 text-sm sm:text-base font-semibold">
          <Files className="size-4.5 text-primary" />
          <span>مدیریت فایل‌های انتخابی</span>
          <span className="text-xs font-normal text-muted-foreground">
            ({files.length} فایل)
          </span>
        </div>
      }
      contentClassName="p-4 sm:p-5 text-right flex flex-col max-h-[80vh] overflow-hidden"
    >
      {files.length === 0 ? (
        <div className="py-8 text-center text-sm text-muted-foreground">
          هیچ فایلی انتخاب نشده است.
        </div>
      ) : (
        <div className="max-h-[50vh] overflow-y-auto pe-1">
          <FileUploaderItemList
            files={files}
            onRemoveFile={onRemoveFile}
            onPreviewFile={onPreviewFile}
            showPreviewButton={showPreviewButton}
            showClearButton={showClearButton}
            actionSlot={actionSlot}
            disabled={disabled}
          />
        </div>
      )}
    </Dialog>
  );
};

FileUploaderFilesListDialog.displayName = "FileUploaderFilesListDialog";

export default FileUploaderFilesListDialog;
