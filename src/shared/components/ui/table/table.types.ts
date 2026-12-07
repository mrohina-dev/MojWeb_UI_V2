import type { HTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import type { ApiDateOptions, CalendarSystem, CompleteDateRange } from "../date-picker";
import type { tableVariants } from "./table.variants";

export type TableVariant = "default" | "lightPrimary" | "secondary" | "ghost" | "primary";
export type TableDensity = "compact" | "default" | "relaxed";
export type SortDirection = "asc" | "desc" | null;

export interface SortState {
    columnKey: string;
    direction: SortDirection;
}

export type FilterOperator = "contains" | "not_contains" | "equals" | "starts_with";

export interface TextFilterState {
    columnKey: string;
    kind?: "text";
    value: string;
    operator: FilterOperator;
}

export type FilterState = TextFilterState
    | { columnKey: string; kind: "select"; value: string }
    | { columnKey: string; kind: "multiSelect"; value: readonly string[] }
    | { columnKey: string; kind: "date"; value: Date }
    | { columnKey: string; kind: "dateRange"; value: CompleteDateRange };

export interface TableFilterOption {
    value: string;
    label: string;
    disabled?: boolean;
}

export type TableFilterKind = NonNullable<FilterState["kind"]>;

export interface TableFilterRenderProps<V> {
    value: V;
    onChange: (value: V) => void;
}

type FilterUI<T, V> = {
    getValue?: (row: T) => unknown;
    placeholder?: string;
    render?: (props: TableFilterRenderProps<V>) => ReactNode;
};

type DateFilterOptions = {
    /** تقویم نمایشی، مستقل از تقویم مقدار خام. */
    calendar?: CalendarSystem;
    /** برای رشته‌های تاریخ بدون ساعت؛ پیش‌فرض میلادی YYYY-MM-DD. */
    source?: ApiDateOptions;
    /** برای دادهٔ دارای ساعت یا فرمت سفارشی؛ روز محلی مبنای مقایسه است. */
    parseValue?: (raw: unknown) => Date | null;
};

export type TableColumnFilterConfig<T> =
    | ({ kind: "text" } & FilterUI<T, string>)
    | ({ kind: "select"; options?: readonly TableFilterOption[]; searchable?: boolean } & FilterUI<T, string | null>)
    | ({ kind: "multiSelect"; options?: readonly TableFilterOption[]; searchable?: boolean } & FilterUI<T, readonly string[]>)
    | ({ kind: "date" } & DateFilterOptions & FilterUI<T, Date | null>)
    | ({ kind: "dateRange" } & DateFilterOptions & FilterUI<T, CompleteDateRange | null>);

export interface TableColumn<T> {
    key: string;
    header: ReactNode;
    cell?: (item: T, index: number) => ReactNode;
    sortable?: boolean;
    filterable?: boolean;
    filter?: TableColumnFilterConfig<T>;
    filterPlaceholder?: string;
    width?: string | number;
    minWidth?: string | number;
    className?: string;
    headerClassName?: string;
    align?: "right" | "center" | "left";
    visibilityLabel?: string;
}

export interface PaginationState {
    pageIndex: number;
    pageSize: number;
    total?: number;
}

export interface TableRootProps<T>
    extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof tableVariants> {
    data?: readonly T[] | null;
    columns: TableColumn<T>[];
    rowKey?: keyof T | ((item: T) => string | number);

    variant?: TableVariant;
    density?: TableDensity;
    bordered?: boolean;
    striped?: boolean;
    isLoading?: boolean;
    loadingRows?: number;
    emptyText?: ReactNode;
    showRowIndex?: boolean;
    rowIndexHeader?: ReactNode;

    selectable?: boolean;
    multiSelect?: boolean;
    selectedRowKeys?: (string | number)[];
    selectAllAcrossPages?: boolean;
    defaultSelectedRowKeys?: (string | number)[];
    onSelectionChange?: (selectedKeys: (string | number)[], selectedRows: T[]) => void;

    sortState?: SortState | null;
    defaultSortState?: SortState | null;
    onSortChange?: (sortState: SortState | null) => void;
    manualSorting?: boolean;

    filterState?: FilterState[];
    defaultFilterState?: FilterState[];
    onFilterChange?: (filters: FilterState[]) => void;
    manualFiltering?: boolean;

    pagination?: boolean;
    pageIndex?: number;
    defaultPageIndex?: number;
    pageSize?: number;
    defaultPageSize?: number;
    pageSizeOptions?: number[];
    totalRows?: number;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    manualPagination?: boolean;

    onRowClick?: (item: T, index: number) => void;
    rowClassName?: (item: T, index: number) => string | undefined;
    maxHeight?: string | number;
    stickyHeader?: boolean;
    children?: ReactNode;
    emptyPlaceholder?: ReactNode;
    showColumnVisibility?: boolean;
}