import { useState, type ReactNode } from "react";
import { Filter, X } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "../button/button";
import { DatePicker, type DateRange } from "../date-picker";
import { Input } from "../input/input";
import { Popover } from "../popover/popover";
import { Select } from "../select/select";
import { isActiveFilter } from "./table-filter.utils";
import type { FilterOperator, FilterState, TableColumnFilterConfig } from "./table.types";
import { MultiSelect } from "../multiselect/multiselect";

interface TableColumnFilterProps<T> {
    columnKey: string;
    columnTitle?: ReactNode;
    placeholder?: string;
    currentFilter?: FilterState | undefined;
    config?: TableColumnFilterConfig<T> | undefined;
    dir?: "rtl" | "ltr";
    isHeaderPrimary?: boolean;
    onFilterChange: (filter: FilterState | null) => void;
}

const operators = [
    { value: "contains", label: "شامل شود" },
    { value: "not_contains", label: "شامل نشود" },
    { value: "equals", label: "برابر باشد با" },
    { value: "starts_with", label: "شروع شود با" },
] satisfies { value: FilterOperator; label: string }[];

const emptyRange: DateRange = { from: null, to: null };

function FilterForm<T>({
    columnKey, config, currentFilter, placeholder, onFilterChange, dir = "rtl", close,
}: TableColumnFilterProps<T> & { close: () => void }) {
    const [draft, setDraft] = useState<FilterState | null>(currentFilter ?? null);
    const [range, setRange] = useState<DateRange>(() =>
        currentFilter?.kind === "dateRange" ? currentFilter.value : emptyRange,
    );
    const fieldPlaceholder = config?.placeholder ?? placeholder;
    const active = currentFilter !== undefined;
    let candidate = draft;
    let invalid = false;
    let editor: ReactNode;

    switch (config?.kind) {
        case "select": {
            const value = draft?.kind === "select" ? draft.value : null;
            const onChange = (next: string | null) => setDraft(next === null ? null : { columnKey, kind: "select", value: next });
            editor = config.render ? config.render({ value, onChange }) : (
                <Select size="sm" dir={dir} fullWidth ariaLabel="مقدار فیلتر" value={value}
                    onValueChange={onChange} options={[...(config.options ?? [])]}
                    searchable={config.searchable ?? false} placeholder={fieldPlaceholder ?? "انتخاب کنید"} />
            );
            break;
        }
        case "multiSelect": {
            const value = draft?.kind === "multiSelect" ? draft.value : [];
            const onChange = (next: readonly string[]) => setDraft({ columnKey, kind: "multiSelect", value: next });
            editor = config.render ? config.render({ value, onChange }) : (
                <MultiSelect size="sm" fullWidth value={[...value]} onValueChange={onChange}
                    options={[...(config.options ?? [])]} searchable={config.searchable ?? false}
                    placeholder={fieldPlaceholder ?? "انتخاب کنید"} />
            );
            break;
        }
        case "date": {
            const value = draft?.kind === "date" ? draft.value : null;
            const onChange = (next: Date | null) => setDraft(next === null ? null : { columnKey, kind: "date", value: next });
            invalid = candidate !== null && !isActiveFilter(candidate);
            editor = config.render ? config.render({ value, onChange }) : (
                <DatePicker plain size="sm" dir={dir} calendar={config.calendar ?? "persian"}
                    aria-label="تاریخ فیلتر" value={value} onChange={onChange}
                    {...(fieldPlaceholder === undefined ? {} : { placeholder: fieldPlaceholder })} />
            );
            break;
        }
        case "dateRange": {
            const { from, to } = range;
            const value = from && to ? { from, to } : null;
            candidate = value ? { columnKey, kind: "dateRange", value } : null;
            invalid = Boolean(from || to) && (candidate === null || !isActiveFilter(candidate));
            editor = config.render ? config.render({ value, onChange: (next) => setRange(next ?? emptyRange) }) : (
                <DatePicker mode="range" plain size="sm" dir={dir} calendar={config.calendar ?? "persian"}
                    aria-label="بازهٔ فیلتر" value={range} onChange={setRange}
                    {...(fieldPlaceholder === undefined ? {} : { placeholder: fieldPlaceholder })} />
            );
            break;
        }
        default: {
            const text = draft && "operator" in draft ? draft : null;
            const value = text?.value ?? "";
            const operator = text?.operator ?? "contains";
            const onChange = (next: string) => setDraft({ columnKey, value: next, operator });
            candidate = value.trim() ? { columnKey, value: value.trim(), operator } : null;
            editor = (
                <>
                    <Select size="sm" dir={dir} fullWidth ariaLabel="شرط فیلتر" value={operator}
                        onValueChange={(next) => {
                            const option = operators.find((item) => item.value === next);
                            if (option) setDraft({ columnKey, value, operator: option.value });
                        }} options={operators} />
                    {config?.render ? config.render({ value, onChange }) : (
                        <Input size="xs" plain dir={dir} aria-label="مقدار فیلتر" value={value}
                            onChange={(event) => onChange(event.target.value)} placeholder={fieldPlaceholder ?? "جست‌وجو..."} />
                    )}
                </>
            );
        }
    }

    const commit = (filter: FilterState | null) => {
        onFilterChange(filter && isActiveFilter(filter) ? filter : null);
        close();
    };

    return (
        <form dir={dir} className="flex flex-col gap-2.5 p-1 text-start"
            onClick={(event) => event.stopPropagation()}
            onSubmit={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (!invalid) commit(candidate);
            }}>
            <div className="flex items-center justify-between border-b border-border/80 pb-1.5">
                <span className="text-xs font-semibold text-foreground">فیلتر ستون</span>
                {active && <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">فعال</span>}
            </div>
            {editor}
            <div className="flex items-center justify-between gap-2 border-t border-border/80 pt-2">
                <Button type="button" variant="ghost" size="xs"
                    disabled={!active && !candidate && !invalid}
                    iconStart={<X className="size-3" />} onClick={() => commit(null)}>حذف</Button>
                <Button type="submit" variant="primary" size="xs" disabled={invalid}>اعمال فیلتر</Button>
            </div>
        </form>
    );
}

export function TableColumnFilter<T>(props: TableColumnFilterProps<T>) {
    const { currentFilter, config, isHeaderPrimary, columnTitle, columnKey } = props;
    const kind = config?.kind ?? "text";
    const activeFilter = currentFilter && (currentFilter.kind ?? "text") === kind && isActiveFilter(currentFilter)
        ? currentFilter : undefined;
    const title = typeof columnTitle === "string" ? `فیلتر ${columnTitle}` : "فیلتر ستون";

    return (
        <div className="inline-flex items-center" onClick={(event) => event.stopPropagation()}>
            <Popover size="sm" align="start" side="bottom" trigger={
                <span title={title} className={cn(
                    "inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-colors",
                    isHeaderPrimary
                        ? activeFilter ? "bg-primary-foreground text-primary shadow-xs" : "text-primary-foreground/75 hover:bg-primary-foreground/15 hover:text-primary-foreground"
                        : activeFilter ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-muted-foreground/60 hover:bg-muted hover:text-foreground",
                )}>
                    <Filter className="size-3" aria-hidden="true" />
                    <span className="sr-only">{title}</span>
                </span>
            }>
                {({ close }) => (
                    <FilterForm {...props} key={`${columnKey}:${kind}:${JSON.stringify(activeFilter)}`}
                        currentFilter={activeFilter} close={close} />
                )}
            </Popover>
        </div>
    );
}

export default TableColumnFilter;
