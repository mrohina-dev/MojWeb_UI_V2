import * as React from "react";
import {
  Upload,
  Paperclip,
  X,
  Eye,
  File as FileIcon,
  ListFilter,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import { SimpleTooltip } from "@/shared/components/ui/tooltip";
import { fileUploaderInputVariants } from "./file-uploader.variants";
import {
  formatFileSize,
  matchesAccept,
  isPreviewableFile,
  resolveButtonVariant,
  resolveButtonSize,
  resolveIconColorClass,
} from "./file-uploader.utils";
import { FileUploaderPreviewDialog } from "./FileUploaderPreviewDialog";
import { FileUploaderFilesListDialog } from "./FileUploaderFilesListDialog";
import { FileUploaderItemList } from "./FileUploaderItemList";
import type {
  FileUploaderProps,
  FileValidationError,
} from "./file-uploader.types";

export const FileUploader = React.forwardRef<HTMLInputElement, FileUploaderProps>(
  (
    {
      dir = "rtl",
      displayMode = "input",
      fileListMode = "none",
      variant = "primary",
      value,
      defaultValue,
      onValueChange,
      label,
      helperText,
      error,
      placeholder = "انتخاب یا رها کردن فایل...",
      buttonText = "انتخاب فایل",
      buttonVariant,
      size = "default",
      multiple = false,
      maxFiles,
      maxSize,
      enableDragDrop = true,
      showClearButton = true,
      showPreviewButton = true,
      iconStart,
      actionSlot,
      plain = false,
      wrapperClassName,
      onValidationError,
      accept,
      disabled = false,
      required,
      id,
      className,
      ...inputProps
    },
    forwardedRef
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const internalInputRef = React.useRef<HTMLInputElement | null>(null);

    // مدیریت وضعیت فایل‌ها (Controlled / Uncontrolled)
    const [internalFiles, setInternalFiles] = React.useState<File[]>(
      defaultValue || []
    );
    const files = value !== undefined ? value : internalFiles;

    const [isDragging, setIsDragging] = React.useState(false);
    const [validationError, setValidationError] = React.useState<string | null>(
      null
    );

    // وضعیت دیالوگ‌ها
    const [previewFile, setPreviewFile] = React.useState<File | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);
    const [isListDialogOpen, setIsListDialogOpen] = React.useState(false);
    const [previewIndex, setPreviewIndex] = React.useState<number>(0);

    const setRefs = React.useCallback(
      (element: HTMLInputElement | null) => {
        internalInputRef.current = element;
        if (typeof forwardedRef === "function") {
          forwardedRef(element);
        } else if (forwardedRef) {
          (
            forwardedRef as React.MutableRefObject<HTMLInputElement | null>
          ).current = element;
        }
      },
      [forwardedRef]
    );

    const resetNativeInput = () => {
      if (internalInputRef.current) {
        internalInputRef.current.value = "";
      }
    };

    const hasError = Boolean(error || validationError);
    const displayErrorMessage = error || validationError;

    // متد اعتبارسنجی و افزودن فایل‌ها
    const processFiles = React.useCallback(
      (newFilesList: File[]) => {
        if (disabled || newFilesList.length === 0) return;

        const errors: FileValidationError[] = [];
        const acceptedFiles: File[] = [];

        const totalCount = multiple
          ? files.length + newFilesList.length
          : newFilesList.length;

        if (maxFiles && totalCount > maxFiles) {
          const errMsg = `حداکثر مجاز به انتخاب ${maxFiles} فایل هستید.`;
          errors.push({
            file: newFilesList[0],
            type: "maxFiles",
            message: errMsg,
          });
          setValidationError(errMsg);
          onValidationError?.(errors);
          return;
        }

        for (const file of newFilesList) {
          if (maxSize && file.size > maxSize) {
            errors.push({
              file,
              type: "maxSize",
              message: `حجم فایل ${file.name} بیشتر از حد مجاز (${formatFileSize(maxSize)}) است.`,
            });
            continue;
          }

          if (accept && !matchesAccept(file, accept)) {
            errors.push({
              file,
              type: "accept",
              message: `فرمت فایل ${file.name} معتبر نمی‌باشد.`,
            });
            continue;
          }

          acceptedFiles.push(file);
        }

        if (errors.length > 0) {
          setValidationError(errors[0].message);
          onValidationError?.(errors);
        } else {
          setValidationError(null);
        }

        if (acceptedFiles.length > 0) {
          const finalFiles = multiple
            ? [...files, ...acceptedFiles]
            : [acceptedFiles[acceptedFiles.length - 1]];

          if (value === undefined) {
            setInternalFiles(finalFiles);
          }
          onValueChange?.(finalFiles);
        }

        resetNativeInput();
      },
      [
        accept,
        disabled,
        files,
        maxFiles,
        maxSize,
        multiple,
        onValidationError,
        onValueChange,
        value,
      ]
    );

    const handleNativeInputChange = (
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      if (e.target.files && e.target.files.length > 0) {
        processFiles(Array.from(e.target.files));
      }
    };

    const handleRemoveFile = React.useCallback(
      (indexToRemove: number) => {
        if (disabled) return;

        const updatedFiles = files.filter((_, idx) => idx !== indexToRemove);
        if (value === undefined) {
          setInternalFiles(updatedFiles);
        }
        onValueChange?.(updatedFiles);

        if (updatedFiles.length === 0) {
          setValidationError(null);
          setIsListDialogOpen(false);
          resetNativeInput();
        }
      },
      [disabled, files, onValueChange, value]
    );

    const handleClearAll = React.useCallback(() => {
      if (disabled) return;
      if (value === undefined) {
        setInternalFiles([]);
      }
      onValueChange?.([]);
      setValidationError(null);
      setIsListDialogOpen(false);
      resetNativeInput();
    }, [disabled, onValueChange, value]);

    const triggerFilePicker = () => {
      if (disabled) return;
      internalInputRef.current?.click();
    };

    // اکشن‌های Drag & Drop
    const handleDragEnter = (e: React.DragEvent) => {
      if (!enableDragDrop || disabled) return;
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
      if (!enableDragDrop || disabled) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.currentTarget.contains(e.relatedTarget as Node)) return;
      setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
      if (!enableDragDrop || disabled) return;
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
      if (!enableDragDrop || disabled) return;
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        processFiles(Array.from(e.dataTransfer.files));
      }
    };

    // باز کردن پیش‌نمایش تکی از لیست‌ها
    const handleOpenPreview = React.useCallback(
      (fileToPreview: File, e?: React.MouseEvent) => {
        e?.stopPropagation();
        const idx = files.findIndex((f) => f === fileToPreview);
        setPreviewIndex(idx >= 0 ? idx : 0);
        setPreviewFile(fileToPreview);
        setIsPreviewOpen(true);
      },
      [files]
    );

    const finalButtonVariant = resolveButtonVariant(variant, buttonVariant);
    const finalButtonSize = resolveButtonSize(size);

    const nativeInput = (
      <input
        ref={setRefs}
        id={inputId}
        type="file"
        multiple={multiple}
        accept={accept}
        disabled={disabled}
        aria-invalid={hasError}
        aria-describedby={
          hasError ? errorId : helperText ? helperId : undefined
        }
        onChange={handleNativeInputChange}
        className="sr-only"
        tabIndex={-1}
        {...inputProps}
      />
    );

    const hasFiles = files.length > 0;
    const firstFile = hasFiles ? files[0] : null;
    const remainingCount = files.length - 1;
    const canPreviewFirstFile = hasFiles && isPreviewableFile(files[0]);

    const fullFilesTooltipContent = hasFiles ? (
      <div className="flex max-w-xs flex-col gap-1 text-right text-xs">
        <span className="border-b border-border/40 pb-1 font-semibold text-primary-200">
          لیست فایل‌های انتخابی ({files.length}):
        </span>
        {files.map((f, idx) => (
          <div
            key={`${f.name}-${idx}`}
            className="flex items-center justify-between gap-3 text-muted-foreground"
          >
            <span className="max-w-45 truncate font-medium text-foreground">
              {idx + 1}. {f.name}
            </span>
            <span className="shrink-0 font-sans text-[11px]">
              {formatFileSize(f.size)}
            </span>
          </div>
        ))}
      </div>
    ) : null;

    const bottomMessage =
      hasError || helperText ? (
        <div className="min-h-4.5 pt-0.5">
          {hasError ? (
            <p
              id={errorId}
              role="alert"
              className="animate-in fade-in-50 text-xs font-medium text-destructive leading-tight"
            >
              {displayErrorMessage}
            </p>
          ) : helperText ? (
            <p id={helperId} className="text-xs text-muted-foreground leading-tight">
              {helperText}
            </p>
          ) : null}
        </div>
      ) : null;

    /* -------------------------------------------------------------------------- */
    /*   1. حالت نمایش Button Only                                                */
    /* -------------------------------------------------------------------------- */
    if (displayMode === "button") {
      const buttonContent = (
        <div className="flex flex-col gap-2.5">
          {nativeInput}

          <div className="inline-flex">
            <Button
              type="button"
              variant={finalButtonVariant}
              size={size === "xs" || size === "sm" ? "sm" : "default"}
              disabled={disabled}
              onClick={triggerFilePicker}
              iconStart={iconStart || <Upload className="size-4" />}
            >
              {buttonText}
            </Button>
          </div>

          {hasFiles && (
            <FileUploaderItemList
              files={files}
              onRemoveFile={handleRemoveFile}
              onPreviewFile={handleOpenPreview}
              showClearButton={showClearButton}
              showPreviewButton={showPreviewButton}
              actionSlot={actionSlot}
              disabled={disabled}
            />
          )}
        </div>
      );

      return (
        <>
          {plain ? (
            buttonContent
          ) : (
            <div
              dir={dir}
              className={cn("flex max-w-full flex-col gap-1.5", dir === "rtl" ? "text-right" : "text-left", wrapperClassName)}
            >
              {label && (
                <Label
                  htmlFor={inputId}
                  disabled={disabled}
                  hasError={hasError}
                  required={required}
                >
                  {label}
                </Label>
              )}
              {buttonContent}
              {bottomMessage}
            </div>
          )}

          <FileUploaderPreviewDialog
            files={files}
            file={previewFile}
            initialIndex={previewIndex}
            open={isPreviewOpen}
            onOpenChange={setIsPreviewOpen}
            dir={dir}
          />
        </>
      );
    }

    /* -------------------------------------------------------------------------- */
    /*   2. ساختار اصلی اینپوت                                                    */
    /* -------------------------------------------------------------------------- */
    const inputCore = (
      <div
        onClick={triggerFilePicker}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cn(
          fileUploaderInputVariants({
            variant,
            size,
            hasError,
            isDragging,
            disabled,
          }),
          "cursor-pointer select-none",
          className
        )}
      >
        {nativeInput}

        {/* بخش سمت راست: آیکون، نام فایل و نشانگر تعداد */}
        <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2 overflow-hidden py-0.5">
          <div className={cn("shrink-0", resolveIconColorClass(variant))}>
            {iconStart ||
              (isDragging ? (
                <Upload className="size-4 animate-bounce text-primary" />
              ) : (
                <Paperclip className="size-3.5 sm:size-4" />
              ))}
          </div>

          {!hasFiles ? (
            <span className="truncate text-xs sm:text-sm text-muted-foreground">
              {isDragging ? "فایل‌ها را همین‌جا رها کنید..." : placeholder}
            </span>
          ) : (
            <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-hidden">
              {fileListMode === "bottom" || fileListMode === "side" ? (
                <span className="text-xs font-medium text-foreground">
                  {files.length} فایل انتخاب شده
                </span>
              ) : (
                <>
                  {firstFile && (
                    <span
                      title={firstFile.name}
                      className="inline-flex max-w-50 shrink truncate items-center gap-1 rounded bg-muted/70 px-2 py-0.5 text-xs font-medium text-foreground"
                    >
                      <FileIcon className="size-3 shrink-0 text-muted-foreground" />
                      <span className="truncate">{firstFile.name}</span>
                    </span>
                  )}

                  {remainingCount > 0 && (
                    <SimpleTooltip
                      content={
                        fileListMode === "dialog"
                          ? "مشاهده و مدیریت لیست فایل‌ها"
                          : fullFilesTooltipContent
                      }
                    >
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (fileListMode === "dialog") {
                            setIsListDialogOpen(true);
                          }
                        }}
                        className="inline-flex shrink-0 items-center"
                      >
                        <Badge
                          variant="primary"
                          size="xs"
                          className={cn(
                            "font-sans px-1.5",
                            fileListMode === "dialog"
                              ? "cursor-pointer hover:opacity-85 active:scale-95 transition-transform"
                              : "cursor-default"
                          )}
                        >
                          +{remainingCount}
                        </Badge>
                      </span>
                    </SimpleTooltip>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* بخش سمت چپ: دکمه‌ها و اکشن‌ها با بهره‌گیری از stopPropagation */}
        <div className="flex shrink-0 items-center gap-1 ps-1 sm:ps-2">
          {/* دکمه دیالوگ مدیریت کامل فایل‌ها */}
          {hasFiles && fileListMode === "dialog" && (
            <Button
              type="button"
              variant="ghost"
              size={finalButtonSize}
              iconOnly
              shape="square"
              title="مشاهده لیست کامل فایل‌ها"
              stopPropagation
              onClick={() => setIsListDialogOpen(true)}
            >
              <ListFilter className="size-3.5 text-muted-foreground hover:text-foreground" />
            </Button>
          )}

          {/* دکمه انتخاب فایل */}
          <Button
            type="button"
            variant={finalButtonVariant}
            size={finalButtonSize}
            disabled={disabled}
            stopPropagation
            onClick={triggerFilePicker}
            className="shadow-2xs"
          >
            {buttonText}
          </Button>

          {/* اسلات دکمه‌های سفارشی */}
          {typeof actionSlot === "function" ? actionSlot(files) : actionSlot}

          {/* دکمه پیش‌نمایش فایل در حالت single line (باز کردن حالت کاروسل) */}
          {hasFiles &&
            canPreviewFirstFile &&
            showPreviewButton &&
            fileListMode === "none" && (
              <Button
                type="button"
                variant="ghost"
                size={finalButtonSize}
                iconOnly
                shape="square"
                title="پیش‌نمایش فایل‌ها"
                stopPropagation
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewFile(null); // کلید اصلی: null شدن باعث می‌شود حالت کاروسل چندتایی باز شود
                  setPreviewIndex(0);
                  setIsPreviewOpen(true);
                }}
              >
                <Eye className="size-3.5" />
              </Button>
            )}

          {/* دکمه پاک کردن کلیه فایل‌ها */}
          {hasFiles && showClearButton && (
            <Button
              type="button"
              variant="ghost"
              size={finalButtonSize}
              iconOnly
              shape="square"
              title="پاک کردن همه فایل‌ها"
              stopPropagation
              className="text-muted-foreground hover:text-destructive"
              onClick={handleClearAll}
            >
              <X className="size-3.5" />
            </Button>
          )}
        </div>
      </div>
    );

    /* -------------------------------------------------------------------------- */
    /*   3. رندر لایوت نهایی                                                      */
    /* -------------------------------------------------------------------------- */
    const content = (
      <div
        className={cn(
          "w-full",
          fileListMode === "side"
            ? "grid grid-cols-1 md:grid-cols-2 gap-3 items-start"
            : "flex flex-col gap-2"
        )}
      >
        <div className="flex w-full flex-col">{inputCore}</div>

        {hasFiles && (fileListMode === "bottom" || fileListMode === "side") && (
          <FileUploaderItemList
            files={files}
            onRemoveFile={handleRemoveFile}
            onPreviewFile={handleOpenPreview}
            showClearButton={showClearButton}
            showPreviewButton={showPreviewButton}
            actionSlot={actionSlot}
            disabled={disabled}
            className={fileListMode === "side" ? "max-h-60 overflow-y-auto" : ""}
          />
        )}
      </div>
    );

    return (
      <>
        {plain ? (
          content
        ) : (
          <div
            dir={dir}
            className={cn("flex max-w-full flex-col gap-1.5", dir === "rtl" ? "text-right" : "text-left", wrapperClassName)}
          >
            {label && (
              <Label
                htmlFor={inputId}
                disabled={disabled}
                hasError={hasError}
                required={required}
              >
                {label}
              </Label>
            )}

            {content}

            {bottomMessage}
          </div>
        )}

        <FileUploaderPreviewDialog
          files={files}
          file={previewFile}
          initialIndex={previewIndex}
          open={isPreviewOpen}
          onOpenChange={setIsPreviewOpen}
          dir={dir}
        />

        <FileUploaderFilesListDialog
          open={isListDialogOpen}
          onOpenChange={setIsListDialogOpen}
          files={files}
          onRemoveFile={handleRemoveFile}
          onPreviewFile={handleOpenPreview}
          showClearButton={showClearButton}
          showPreviewButton={showPreviewButton}
          actionSlot={actionSlot}
          disabled={disabled}
        />
      </>
    );
  }
);

FileUploader.displayName = "FileUploader";

export default FileUploader;
