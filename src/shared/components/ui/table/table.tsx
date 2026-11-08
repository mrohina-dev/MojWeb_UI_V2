import * as React from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Inbox } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import Checkbox from "../checkbox/checkbox";
import { TablePagination } from "./table-pagination";
import { TableColumnFilter } from "./table-column-filter";
import {
    TableContainer,
    TableScrollWrapper,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    TableFooter,
} from "./table-elements";
import { tableVariants } from "./table.variants";
import type { TableRootProps, SortState, FilterState } from "./table.types";
import Skeleton from "../skeleton";

export function Table<T extends object>({
    data,
    columns = [],
    rowKey,
    isLoading = false,
    loadingRows = 5,
    emptyText,
    emptyPlaceholder = "-",

    // Table Variants Props
    variant = "default",
    density = "default",
    bordered = true,
    striped = false,

    // Row Indexing
    showRowIndex = false,
    rowIndexHeader = "#",

    // Row Selection
    selectable = false,
    multiSelect = true,
    selectAllAcrossPages = false,
    selectedRowKeys: controlledSelectedRowKeys,
    defaultSelectedRowKeys = [],
    onSelectionChange,

    // Sorting
    sortState: controlledSortState,
    defaultSortState = null,
    onSortChange,
    manualSorting = false,

    // Filtering
    filterState: controlledFilterState,
    defaultFilterState = [],
    onFilterChange,
    manualFiltering = false,

    // Pagination
    pagination = false,
    pageIndex: controlledPageIndex,
    defaultPageIndex = 1,
    pageSize: controlledPageSize,
    defaultPageSize = 10,
    pageSizeOptions = [5, 10, 20, 50, 100],
    totalRows,
    onPageChange,
    onPageSizeChange,
    manualPagination = false,

    // Row Events & Classes
    onRowClick,
    rowClassName,

    // Dimensions & Header
    maxHeight,
    stickyHeader = true,
    className,
    children,
    ...props
}: TableRootProps<T>) {
    // 0. Safe Data Normalization
    const safeData = React.useMemo<readonly T[]>(() => {
        return Array.isArray(data) ? data : [];
    }, [data]);

    // 1. Internal Sort State
    const [internalSortState, setInternalSortState] = React.useState<SortState | null>(
        defaultSortState
    );
    const isSortControlled = controlledSortState !== undefined;
    const currentSort = isSortControlled ? controlledSortState : internalSortState;

    // 2. Internal Filter State
    const [internalFilterState, setInternalFilterState] =
        React.useState<FilterState[]>(defaultFilterState);
    const isFilterControlled = controlledFilterState !== undefined;
    const currentFilters = isFilterControlled ? controlledFilterState : internalFilterState;

    // 3. Internal Selection State
    const [internalSelectedKeys, setInternalSelectedKeys] = React.useState<
        (string | number)[]
    >(defaultSelectedRowKeys);
    const isSelectionControlled = controlledSelectedRowKeys !== undefined;
    const currentSelectedKeys = isSelectionControlled
        ? controlledSelectedRowKeys
        : internalSelectedKeys;

    // 4. Internal Pagination State
    const isPageIndexControlled = controlledPageIndex !== undefined;
    const isPageSizeControlled = controlledPageSize !== undefined;

    const [internalPageIndex, setInternalPageIndex] = React.useState<number>(
        defaultPageIndex
    );

    const [internalPageSize, setInternalPageSize] = React.useState<number>(
        defaultPageSize
    );

    const currentPageIndex = isPageIndexControlled
        ? controlledPageIndex
        : internalPageIndex;

    const currentPageSize = isPageSizeControlled
        ? controlledPageSize
        : internalPageSize;

    const handlePageChange = (newPage: number) => {
        if (!isPageIndexControlled) {
            setInternalPageIndex(newPage);
        }

        onPageChange?.(newPage);
    };

    const handlePageSizeChange = (newSize: number) => {
        if (!isPageSizeControlled) {
            setInternalPageSize(newSize);
        }

        if (!isPageIndexControlled) {
            setInternalPageIndex(1);
        }

        onPageSizeChange?.(newSize);
    };

    // Helper to extract key
    const getRowKey = React.useCallback(
        (item: T, index: number): string | number => {
            if (typeof rowKey === "function") {
                return rowKey(item);
            }
            if (typeof rowKey === "string" && (item as Record<string, unknown>)[rowKey] !== undefined) {
                return (item as Record<string, unknown>)[rowKey] as unknown as string | number;
            }
            return index;
        },
        [rowKey]
    );

    // Filter Handler
    const handleColumnFilterChange = (columnKey: string, filter: FilterState | null) => {
        let nextFilters: FilterState[];
        if (!filter) {
            nextFilters = currentFilters.filter((f) => f.columnKey !== columnKey);
        } else {
            const existingIndex = currentFilters.findIndex((f) => f.columnKey === columnKey);
            if (existingIndex > -1) {
                nextFilters = [...currentFilters];
                nextFilters[existingIndex] = filter;
            } else {
                nextFilters = [...currentFilters, filter];
            }
        }

        if (!isFilterControlled) {
            setInternalFilterState(nextFilters);
        }
        if (!isPageIndexControlled) {
            setInternalPageIndex(1);
        }
        onFilterChange?.(nextFilters);
    };

    // Sort Handler
    const handleSort = (columnKey: string) => {
        let nextSort: SortState | null;
        if (!currentSort || currentSort.columnKey !== columnKey) {
            nextSort = { columnKey, direction: "asc" };
        } else if (currentSort.direction === "asc") {
            nextSort = { columnKey, direction: "desc" };
        } else {
            nextSort = null;
        }

        if (!isSortControlled) {
            setInternalSortState(nextSort);
        }
        onSortChange?.(nextSort);
    };

    // Client-side Filter Logic
    const filteredData = React.useMemo(() => {
        if (manualFiltering || currentFilters.length === 0) {
            return safeData;
        }

        return safeData.filter((item) => {
            return currentFilters.every((filter) => {
                const itemVal = item[filter.columnKey as keyof T];
                if (itemVal === undefined || itemVal === null) return false;

                const strItemVal = String(itemVal).toLowerCase();
                const strFilterVal = String(filter.value).toLowerCase();

                switch (filter.operator) {
                    case "contains":
                        return strItemVal.includes(strFilterVal);
                    case "not_contains":
                        return !strItemVal.includes(strFilterVal);
                    case "equals":
                        return strItemVal === strFilterVal;
                    case "starts_with":
                        return strItemVal.startsWith(strFilterVal);
                    default:
                        return true;
                }
            });
        });
    }, [safeData, currentFilters, manualFiltering]);

    // Client-side Sort Logic
    const sortedData = React.useMemo(() => {
        if (manualSorting || !currentSort || !currentSort.direction) {
            return filteredData;
        }

        return [...filteredData].sort((a, b) => {
            const aVal = a[currentSort.columnKey as keyof T];
            const bVal = b[currentSort.columnKey as keyof T];

            if (aVal === bVal) return 0;
            if (aVal === undefined || aVal === null) return 1;
            if (bVal === undefined || bVal === null) return -1;

            let diff: number;
            if (typeof aVal === "number" && typeof bVal === "number") {
                diff = aVal - bVal;
            } else {
                diff = String(aVal).localeCompare(String(bVal), "fa", { numeric: true });
            }

            return currentSort.direction === "asc" ? diff : -diff;
        });
    }, [filteredData, currentSort, manualSorting]);

    // Client-side Pagination Logic
    const paginatedData = React.useMemo(() => {
        if (!pagination || manualPagination) {
            return sortedData;
        }
        const startIndex = (currentPageIndex - 1) * currentPageSize;
        return sortedData.slice(startIndex, startIndex + currentPageSize);
    }, [sortedData, pagination, manualPagination, currentPageIndex, currentPageSize]);

    const effectiveTotalRows = totalRows !== undefined ? totalRows : filteredData.length;

    // Selection Logic
    const allRowKeysOnCurrentView = React.useMemo(() => {
        const selectableData = selectAllAcrossPages ? sortedData : paginatedData;

        return selectableData.map((item, idx) => getRowKey(item, idx));
    }, [selectAllAcrossPages, sortedData, paginatedData, getRowKey]);

    const isAllSelected =
        allRowKeysOnCurrentView.length > 0 &&
        allRowKeysOnCurrentView.every((key) => currentSelectedKeys.includes(key));

    const isSomeSelected =
        allRowKeysOnCurrentView.some((key) => currentSelectedKeys.includes(key)) &&
        !isAllSelected;

    const updateSelection = (nextKeys: (string | number)[]) => {
        if (!isSelectionControlled) {
            setInternalSelectedKeys(nextKeys);
        }
        if (onSelectionChange) {
            const selectedRowItems = safeData.filter((item, idx) =>
                nextKeys.includes(getRowKey(item, idx))
            );
            onSelectionChange(nextKeys, [...selectedRowItems]);
        }
    };

    const handleSelectAll = () => {
        let nextSelected: (string | number)[];
        if (isAllSelected) {
            nextSelected = currentSelectedKeys.filter(
                (key) => !allRowKeysOnCurrentView.includes(key)
            );
        } else {
            const set = new Set([...currentSelectedKeys, ...allRowKeysOnCurrentView]);
            nextSelected = Array.from(set);
        }
        updateSelection(nextSelected);
    };

    const handleSelectRow = (key: string | number) => {
        let nextSelected: (string | number)[];
        if (!multiSelect) {
            nextSelected = currentSelectedKeys.includes(key) ? [] : [key];
        } else {
            if (currentSelectedKeys.includes(key)) {
                nextSelected = currentSelectedKeys.filter((k) => k !== key);
            } else {
                nextSelected = [...currentSelectedKeys, key];
            }
        }
        updateSelection(nextSelected);
    };

    const getDisplayIndex = (index: number) => {
        if (!pagination) return index + 1;
        return (currentPageIndex - 1) * currentPageSize + index + 1;
    };

    const totalColumnCount =
        columns.length + (selectable ? 1 : 0) + (showRowIndex ? 1 : 0);

    const renderCellValue = (
        col: (typeof columns)[number],
        record: T,
        index: number
    ): React.ReactNode => {
        const rawContent = col.cell
            ? col.cell(record, index)
            : ((record as Record<string, unknown>)[col.key] as React.ReactNode);

        if (
            rawContent === null ||
            rawContent === undefined ||
            rawContent === ""
        ) {
            return emptyPlaceholder;
        }

        return rawContent;
    };

    const isPrimaryVariant = variant === "primary";

    return (
        <div className={cn("w-full flex flex-col gap-2", className)} {...props}>
            <TableContainer variant={variant}>
                <TableScrollWrapper style={{ maxHeight }}>
                    <table className={cn(tableVariants({ variant, density, bordered, striped }))}>
                        <colgroup>
                            {selectable && <col style={{ width: "44px" }} />}
                            {showRowIndex && <col style={{ width: "48px" }} />}
                            {columns.map((col) => (
                                <col
                                    key={col.key}
                                    style={{
                                        width: col.width,
                                    }}
                                />
                            ))}
                        </colgroup>

                        <TableHeader sticky={stickyHeader}>
                            <TableRow className="group">
                                {/* 1. Selection Header */}
                                {selectable && (
                                    <TableHead
                                        data-control="true"
                                        align="center"
                                        style={{ width: 44, minWidth: 44, maxWidth: 44 }}
                                        className="w-11! min-w-11! max-w-11! p-0! m-0! overflow-hidden text-center align-middle"
                                    >
                                        <div className="w-11 h-9 max-w-11 mx-auto flex items-center justify-center p-0 m-0 overflow-hidden contain-[paint]">
                                            {multiSelect ? (
                                                <div className="flex items-center justify-center shrink-0 size-4 overflow-hidden">
                                                    <Checkbox
                                                        size="sm"
                                                        isTableInline
                                                        checked={isAllSelected}
                                                        indeterminate={isSomeSelected}
                                                        onCheckedChange={handleSelectAll}
                                                        aria-label="انتخاب همه سطرها"
                                                        stopPropagation
                                                        variant={isPrimaryVariant ? "secondary" : "default"}
                                                    />
                                                </div>
                                            ) : null}
                                        </div>
                                    </TableHead>
                                )}

                                {/* 2. Index Header */}
                                {showRowIndex && (
                                    <TableHead
                                        data-control="true"
                                        align="center"
                                        style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                        className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center align-middle font-mono text-xs"
                                    >
                                        <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                            {rowIndexHeader}
                                        </div>
                                    </TableHead>
                                )}

                                {/* 3. Columns Header */}
                                {columns.map((col) => {
                                    const isColumnSortable = Boolean(col.sortable);
                                    const isColumnFilterable = Boolean(col.filterable);
                                    const activeFilter = currentFilters.find((f) => f.columnKey === col.key);
                                    const isSorted = currentSort?.columnKey === col.key;

                                    return (
                                        <TableHead
                                            key={col.key}
                                            align={col.align}
                                            style={{ width: col.width, minWidth: col.minWidth }}
                                            className={cn("group", col.headerClassName)}
                                        >
                                            <div
                                                className={cn(
                                                    "flex items-center gap-1.5",
                                                    col.align === "center" && "justify-center",
                                                    col.align === "left" && "justify-start"
                                                )}
                                            >
                                                {isColumnSortable ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSort(col.key)}
                                                        className="flex items-center gap-1 font-semibold text-current opacity-90 hover:opacity-100 transition-opacity select-none focus:outline-none"
                                                    >
                                                        <span>{col.header}</span>
                                                        <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                                                            {isSorted && currentSort?.direction ? (
                                                                currentSort.direction === "asc" ? (
                                                                    <ArrowUp className="size-3.5" />
                                                                ) : (
                                                                    <ArrowDown className="size-3.5" />
                                                                )
                                                            ) : (
                                                                <ArrowUpDown className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                            )}
                                                        </span>
                                                    </button>
                                                ) : (
                                                    <span className="text-current opacity-90 font-semibold">{col.header}</span>
                                                )}

                                                {isColumnFilterable && (
                                                    <TableColumnFilter
                                                        columnKey={col.key}
                                                        columnTitle={col.header}
                                                        placeholder={col.filterPlaceholder}
                                                        currentFilter={activeFilter}
                                                        isHeaderPrimary={isPrimaryVariant}
                                                        onFilterChange={(filter) =>
                                                            handleColumnFilterChange(col.key, filter)
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {isLoading ? (
                                Array.from({ length: loadingRows }).map((_, rowIndex) => (
                                    <TableRow key={`skeleton-row-${rowIndex}`}>
                                        {/* 1. ستون چک‌باکس در صورت وجود */}
                                        {selectable && (
                                            <TableCell
                                                data-control="true"
                                                align="center"
                                                style={{ width: "44px", minWidth: "44px", maxWidth: "44px" }}
                                                className="w-11! min-w-11! max-w-11! p-0! m-0! box-border overflow-hidden text-center align-middle"
                                            >
                                                <div className="w-11 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                    <Skeleton className="size-4 rounded-sm" />
                                                </div>
                                            </TableCell>
                                        )}

                                        {/* 2. ستون ردیف‌شمار در صورت وجود */}
                                        {showRowIndex && (
                                            <TableCell
                                                data-control="true"
                                                align="center"
                                                style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                                className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center align-middle"
                                            >
                                                <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                    <Skeleton className="h-4 w-5 rounded-sm" />
                                                </div>
                                            </TableCell>
                                        )}

                                        {/* 3. ستون‌های داده */}
                                        {columns.map((col, colIndex) => (
                                            <TableCell
                                                key={`skeleton-cell-${col.key}-${colIndex}`}
                                                align={col.align}
                                                style={{ width: col.width, minWidth: col.minWidth }}
                                                className={col.className}
                                            >
                                                <Skeleton
                                                    className={cn(
                                                        "h-4 rounded-sm",
                                                        colIndex === 0 ? "w-2/3" : colIndex === columns.length - 1 ? "w-1/3" : "w-4/5",
                                                        col.align === "center" && "mx-auto",
                                                        col.align === "left" && "mr-auto"
                                                    )}
                                                />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : paginatedData.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={totalColumnCount}
                                        className="p-8 text-center text-muted-foreground"
                                    >
                                        {emptyText ?? (
                                            <div className="flex flex-col items-center justify-center gap-2 py-4">
                                                <Inbox className="size-8 text-muted-foreground/40" />
                                                <p className="text-sm font-medium">هیچ داده‌ای برای نمایش یافت نشد.</p>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ) : (
                                paginatedData.map((record, index) => {
                                    const key = getRowKey(record, index);
                                    const isSelected = currentSelectedKeys.includes(key);

                                    return (
                                        <TableRow
                                            key={key}
                                            selected={isSelected}
                                            clickable={Boolean(onRowClick)}
                                            onClick={() => onRowClick?.(record, index)}
                                            className={cn(
                                                "group",
                                                typeof rowClassName === "function"
                                                    ? rowClassName(record, index)
                                                    : rowClassName
                                            )}
                                        >
                                            {/* Selection Cell */}
                                            {selectable && (
                                                <TableCell
                                                    data-control="true"
                                                    align="center"
                                                    style={{ width: "44px", minWidth: "44px", maxWidth: "44px" }}
                                                    className="w-11! min-w-11! max-w-11! p-0! m-0! box-border overflow-hidden text-center align-middle"
                                                >
                                                    <div className="w-11 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                        <div className="flex items-center justify-center shrink-0 leading-none">
                                                            <Checkbox
                                                                size="sm"
                                                                isTableInline
                                                                checked={isSelected}
                                                                onCheckedChange={() => handleSelectRow(key)}
                                                                aria-label={`انتخاب ردیف ${getDisplayIndex(index)}`}
                                                                stopPropagation
                                                            />
                                                        </div>
                                                    </div>
                                                </TableCell>
                                            )}

                                            {/* Index Cell */}
                                            {showRowIndex && (
                                                <TableCell
                                                    data-control="true"
                                                    align="center"
                                                    style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                                    className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center text-muted-foreground/70 font-mono text-xs align-middle"
                                                >
                                                    <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                        {getDisplayIndex(index)}
                                                    </div>
                                                </TableCell>
                                            )}

                                            {/* Data Cells */}
                                            {columns.map((col) => (
                                                <TableCell
                                                    key={col.key}
                                                    align={col.align}
                                                    style={{ width: col.width, minWidth: col.minWidth }}
                                                    className={col.className}
                                                >
                                                    {renderCellValue(col, record, index)}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>

                        {children && <TableFooter>{children}</TableFooter>}
                    </table>
                </TableScrollWrapper>
            </TableContainer>

            {/* Pagination */}
            {pagination && (
                <TablePagination
                    variant={variant}
                    pageIndex={currentPageIndex}
                    pageSize={currentPageSize}
                    pageSizeOptions={pageSizeOptions}
                    totalRows={effectiveTotalRows}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                />
            )}
        </div>
    );
}

export default Table;
