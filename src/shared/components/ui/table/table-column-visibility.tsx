import { ChevronDown, Columns3 } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "../button/button";
import Checkbox from "../checkbox/checkbox";
import { Popover } from "../popover/popover";
import type { TableColumn, TableVariant } from "./table.types";

interface TableColumnVisibilityProps<T> {
    columns: readonly TableColumn<T>[];
    hiddenColumnKeys: ReadonlySet<string>;
    dir: "rtl" | "ltr";
    variant: TableVariant;
    onColumnVisibilityChange: (columnKey: string, visible: boolean) => void;
    onAllColumnsVisibilityChange: (visible: boolean) => void;
}

export function TableColumnVisibility<T>({
    columns,
    hiddenColumnKeys,
    dir,
    variant,
    onColumnVisibilityChange,
    onAllColumnsVisibilityChange,
}: TableColumnVisibilityProps<T>) {
    const visibleCount = columns.reduce(
        (count, column) => count + (hiddenColumnKeys.has(column.key) ? 0 : 1),
        0,
    );
    const allVisible = columns.length > 0 && visibleCount === columns.length;
    const someVisible = visibleCount > 0 && !allVisible;
    const isPrimary = variant === "primary";
    const checkboxVariant = variant === "secondary" ? "secondary" : "default";

    return (
        <Popover.Root>
            <Popover.Trigger
                render={
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        iconStart={<Columns3 aria-hidden="true" />}
                        iconEnd={<ChevronDown aria-hidden="true" className="opacity-70" />}
                        className={cn(
                            "text-inherit",
                            isPrimary
                                ? "hover:bg-primary-foreground/15 hover:text-primary-foreground active:bg-primary-foreground/20 data-open:bg-primary-foreground/15 focus-visible:ring-primary-foreground focus-visible:ring-offset-primary"
                                : "data-open:bg-accent data-open:text-accent-foreground",
                        )}
                    >
                        نمایش ستون‌ها
                    </Button>
                }
            />

            <Popover.Content
                dir={dir}
                size="sm"
                side="bottom"
                align="start"
                className="max-w-[calc(100vw-1.5rem)] p-0 text-start"
            >
                <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5">
                    <Popover.Title className="text-xs">
                        نمایش ستون‌ها
                    </Popover.Title>

                    <span
                        aria-live="polite"
                        className="shrink-0 text-[11px] tabular-nums text-muted-foreground"
                    >
                        {visibleCount} از {columns.length} نمایان
                    </span>
                </div>

                <div className="border-b border-border bg-muted/40 px-3 py-2.5">
                    <Checkbox
                        size="sm"
                        variant={checkboxVariant}
                        label="همهٔ ستون‌ها"
                        checked={allVisible}
                        indeterminate={someVisible}
                        onCheckedChange={() => {
                            onAllColumnsVisibilityChange(!allVisible);
                        }}
                    />
                </div>

                <div className="flex max-h-60 flex-col gap-0.5 overflow-y-auto overscroll-contain p-1.5">
                    {columns.map((column) => {
                        const label = column.visibilityLabel?.trim()
                            || (typeof column.header === "string" ? column.header.trim() : "")
                            || column.key;

                        return (
                            <div
                                key={column.key}
                                className="rounded-md px-2 py-1.5 hover:bg-muted/60"
                            >
                                <Checkbox
                                    size="sm"
                                    variant={checkboxVariant}
                                    label={label}
                                    checked={!hiddenColumnKeys.has(column.key)}
                                    onCheckedChange={(checked) => {
                                        onColumnVisibilityChange(column.key, checked === true);
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>
            </Popover.Content>
        </Popover.Root>
    );
}
