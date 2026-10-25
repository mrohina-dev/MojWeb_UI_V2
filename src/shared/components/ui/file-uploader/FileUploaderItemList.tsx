import * as React from "react";
import { File as FileIcon, Eye, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import { formatFileSize, isPreviewableFile } from "./file-uploader.utils";
import type { FileUploaderItemListProps } from "./file-uploader.types";

export const FileUploaderItemList: React.FC<FileUploaderItemListProps> = ({
  files,
  onRemoveFile,
  onPreviewFile,
  showPreviewButton = true,
  showClearButton = true,
  actionSlot,
  disabled = false,
  className,
}) => {
  if (files.length === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 animate-in fade-in-50 slide-in-from-top-1 duration-150",
        className
      )}
    >
      {files.map((fileItem, idx) => {
        const canPreview = isPreviewableFile(fileItem);
        return (
          <div
            key={`${fileItem.name}-${idx}`}
            className="group flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/30 px-3 py-1.5 text-xs transition-colors hover:bg-muted/50"
          >
            {/* اطلاعات فایل */}
            <div className="flex min-w-0 items-center gap-2">
              <FileIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
              <span
                className="truncate font-medium text-foreground max-w-45 sm:max-w-64"
                title={fileItem.name}
              >
                {fileItem.name}
              </span>
              <span className="shrink-0 font-sans text-[11px] text-muted-foreground">
                ({formatFileSize(fileItem.size)})
              </span>
            </div>

            {/* دکمه‌های اکشن اختصاصی، پیش‌نمایش و حذف تکی */}
            <div className="flex items-center gap-1.5 shrink-0">
              {actionSlot && (
                <div className="inline-flex items-center">
                  {typeof actionSlot === "function"
                    ? actionSlot(files, fileItem)
                    : actionSlot}
                </div>
              )}

              {canPreview && showPreviewButton && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  iconOnly
                  shape="square"
                  title="پیش‌نمایش این فایل"
                  className="size-6 text-muted-foreground hover:text-foreground"
                  onClick={(e) => onPreviewFile(fileItem, e)}
                >
                  <Eye className="size-3.5" />
                </Button>
              )}

              {showClearButton && !disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  iconOnly
                  shape="square"
                  title="حذف این فایل"
                  className="size-6 text-muted-foreground hover:text-destructive"
                  onClick={(e) => onRemoveFile(idx, e)}
                >
                  <X className="size-3.5" />
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

FileUploaderItemList.displayName = "FileUploaderItemList";
