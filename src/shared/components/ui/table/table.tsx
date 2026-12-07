import { useCallback, useMemo, useState, type ReactNode } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Inbox } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import Checkbox from "../checkbox/checkbox";
import Skeleton from "../skeleton";
import { TablePagination } from "./table-pagination";
import { TableColumnFilter } from "./table-column-filter";
import { filterTableRows } from "./table-filter.utils";
import {
    TableContainer, TableScrollWrapper, TableHeader, TableBody,
    TableRow, TableHead, TableCell, TableFooter,
} from "./table-elements";
import { tableToolbarVariants, tableVariants } from "./table.variants";
import type { TableRootProps, SortState, FilterState } from "./table.types";
import { TableColumnVisibility } from "./table-column-visibility";

export function Table<T extends object>({
    data, columns = [], rowKey,
    isLoading = false, loadingRows = 5, emptyText, emptyPlaceholder = "-",
    variant = "default", density = "default", bordered = true, striped = false,
    showRowIndex = false, showColumnVisibility = true, rowIndexHeader = "#",
    selectable = false, multiSelect = true, selectAllAcrossPages = false,
    selectedRowKeys: controlledSelectedRowKeys, defaultSelectedRowKeys = [], onSelectionChange,
    sortState: controlledSortState, defaultSortState = null, onSortChange, manualSorting = false,
    filterState: controlledFilterState, defaultFilterState = [], onFilterChange, manualFiltering = false,
    pagination = false, pageIndex: controlledPageIndex, defaultPageIndex = 1,
    pageSize: controlledPageSize, defaultPageSize = 10, pageSizeOptions = [5, 10, 20, 50, 100],
    totalRows, onPageChange, onPageSizeChange, manualPagination = false,
    onRowClick, rowClassName, maxHeight, stickyHeader = true, className, children, ...props
}: TableRootProps<T>) {
    const safeData = useMemo<readonly T[]>(() => Array.isArray(data) ? data : [], [data]);
    const [internalSortState, setInternalSortState] = useState<SortState | null>(defaultSortState);
    const currentSort = controlledSortState !== undefined ? controlledSortState : internalSortState;
    const [internalFilterState, setInternalFilterState] = useState<FilterState[]>(defaultFilterState);
    const currentFilters = controlledFilterState ?? internalFilterState;
    const [internalSelectedKeys, setInternalSelectedKeys] = useState(defaultSelectedRowKeys);
    const currentSelectedKeys = controlledSelectedRowKeys ?? internalSelectedKeys;
    const [internalPageIndex, setInternalPageIndex] = useState(defaultPageIndex);
    const [internalPageSize, setInternalPageSize] = useState(defaultPageSize);
    const [hiddenColumnKeys, setHiddenColumnKeys] = useState<ReadonlySet<string>>(
        () => new Set<string>(),
    );
    const currentPageIndex = controlledPageIndex ?? internalPageIndex;
    const currentPageSize = controlledPageSize ?? internalPageSize;

    const visibleColumns = useMemo(
        () => showColumnVisibility
            ? columns.filter((column) => !hiddenColumnKeys.has(column.key))
            : columns,
        [columns, hiddenColumnKeys, showColumnVisibility],
    );

    const handleColumnVisibilityChange = (columnKey: string, visible: boolean) => {
        setHiddenColumnKeys((previous) => {
            const next = new Set(previous);

            if (visible) next.delete(columnKey);
            else next.add(columnKey);

            return next;
        });
    };

    const handleAllColumnsVisibilityChange = (visible: boolean) => {
        setHiddenColumnKeys(
            visible ? new Set<string>() : new Set(columns.map((column) => column.key)),
        );
    };


    const handlePageChange = (page: number) => {
        if (controlledPageIndex === undefined) setInternalPageIndex(page);
        onPageChange?.(page);
    };

    const handlePageSizeChange = (size: number) => {
        if (controlledPageSize === undefined) setInternalPageSize(size);
        if (controlledPageIndex === undefined) setInternalPageIndex(1);
        onPageSizeChange?.(size);
    };

    const getRowKey = useCallback((item: T, index: number): string | number => {
        if (typeof rowKey === "function") return rowKey(item);
        if (typeof rowKey === "string" && item[rowKey] !== undefined) {
            return item[rowKey] as unknown as string | number;
        }
        return index;
    }, [rowKey]);

    const handleColumnFilterChange = (columnKey: string, filter: FilterState | null) => {
        let nextFilters: FilterState[];
        if (!filter) {
            nextFilters = currentFilters.filter((item) => item.columnKey !== columnKey);
        } else {
            const index = currentFilters.findIndex((item) => item.columnKey === columnKey);
            nextFilters = [...currentFilters];
            if (index === -1) nextFilters.push(filter);
            else nextFilters[index] = filter;
        }
        if (controlledFilterState === undefined) setInternalFilterState(nextFilters);
        if (controlledPageIndex === undefined) setInternalPageIndex(1);
        onFilterChange?.(nextFilters);
    };

    const handleSort = (columnKey: string) => {
        let nextSort: SortState | null;
        if (currentSort?.columnKey !== columnKey) nextSort = { columnKey, direction: "asc" };
        else if (currentSort.direction === "asc") nextSort = { columnKey, direction: "desc" };
        else nextSort = null;
        if (controlledSortState === undefined) setInternalSortState(nextSort);
        onSortChange?.(nextSort);
    };

    const filteredData = useMemo(
        () => manualFiltering ? safeData : filterTableRows(safeData, columns, currentFilters),
        [safeData, columns, currentFilters, manualFiltering],
    );

    const sortedData = useMemo(() => {
        if (manualSorting || !currentSort?.direction) return filteredData;
        const { columnKey, direction } = currentSort;
        return [...filteredData].sort((first, second) => {
            const a = first[columnKey as keyof T];
            const b = second[columnKey as keyof T];
            if (a === b) return 0;
            if (a == null) return 1;
            if (b == null) return -1;
            const diff = typeof a === "number" && typeof b === "number"
                ? a - b : String(a).localeCompare(String(b), "fa", { numeric: true });
            return direction === "asc" ? diff : -diff;
        });
    }, [filteredData, currentSort, manualSorting]);

    const paginatedData = useMemo(() => {
        if (!pagination || manualPagination) return sortedData;
        const start = (currentPageIndex - 1) * currentPageSize;
        return sortedData.slice(start, start + currentPageSize);
    }, [sortedData, pagination, manualPagination, currentPageIndex, currentPageSize]);
    const effectiveTotalRows = totalRows ?? filteredData.length;

    const allRowKeysOnCurrentView = useMemo(
        () => (selectAllAcrossPages ? sortedData : paginatedData).map(getRowKey),
        [selectAllAcrossPages, sortedData, paginatedData, getRowKey],
    );
    const isAllSelected = allRowKeysOnCurrentView.length > 0
        && allRowKeysOnCurrentView.every((key) => currentSelectedKeys.includes(key));
    const isSomeSelected = !isAllSelected
        && allRowKeysOnCurrentView.some((key) => currentSelectedKeys.includes(key));

    const updateSelection = (keys: (string | number)[]) => {
        if (controlledSelectedRowKeys === undefined) setInternalSelectedKeys(keys);
        if (onSelectionChange) {
            onSelectionChange(keys, safeData.filter((item, index) => keys.includes(getRowKey(item, index))));
        }
    };

    const handleSelectAll = () => {
        updateSelection(isAllSelected
            ? currentSelectedKeys.filter((key) => !allRowKeysOnCurrentView.includes(key))
            : Array.from(new Set([...currentSelectedKeys, ...allRowKeysOnCurrentView])));
    };

    const handleSelectRow = (key: string | number) => {
        const selected = currentSelectedKeys.includes(key);
        updateSelection(multiSelect
            ? selected ? currentSelectedKeys.filter((item) => item !== key) : [...currentSelectedKeys, key]
            : selected ? [] : [key]);
    };

    const getDisplayIndex = (index: number) => pagination
        ? (currentPageIndex - 1) * currentPageSize + index + 1 : index + 1;
    const totalColumnCount = visibleColumns.length
        + (selectable ? 1 : 0)
        + (showRowIndex ? 1 : 0);
    const isPrimaryVariant = variant === "primary";

    const renderCellValue = (column: (typeof columns)[number], row: T, index: number): ReactNode => {
        const value = column.cell ? column.cell(row, index) : row[column.key as keyof T] as ReactNode;
        return value == null || value === "" ? emptyPlaceholder : value;
    };

    return (
        <div className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
            <TableContainer variant={variant}>
                {showColumnVisibility && columns.length > 0 && (
                    <div
                        dir={props.dir === "ltr" ? "ltr" : "rtl"}
                        className={tableToolbarVariants({ variant })}
                    >
                        <TableColumnVisibility
                            columns={columns}
                            hiddenColumnKeys={hiddenColumnKeys}
                            dir={props.dir === "ltr" ? "ltr" : "rtl"}
                            variant={variant}
                            onColumnVisibilityChange={handleColumnVisibilityChange}
                            onAllColumnsVisibilityChange={handleAllColumnsVisibilityChange}
                        />
                    </div>
                )}
                <TableScrollWrapper style={{ maxHeight }}>
                    <table className={cn(tableVariants({ variant, density, bordered, striped }))}>
                        <colgroup>
                            {selectable && <col style={{ width: "44px" }} />}
                            {showRowIndex && <col style={{ width: "48px" }} />}
                            {visibleColumns.map((col) => <col key={col.key} style={{ width: col.width }} />)}
                        </colgroup>
                        <TableHeader sticky={stickyHeader}>
                            <TableRow className="group">
                                {selectable && (
                                    <TableHead data-control="true" align="center"
                                        style={{ width: 44, minWidth: 44, maxWidth: 44 }}
                                        className="w-11! min-w-11! max-w-11! p-0! m-0! overflow-hidden text-center align-middle">
                                        <div className="w-11 h-9 max-w-11 mx-auto flex items-center justify-center p-0 m-0 overflow-hidden contain-[paint]">
                                            {multiSelect && (
                                                <div className="flex items-center justify-center shrink-0 size-4 overflow-hidden">
                                                    <Checkbox size="sm" isTableInline checked={isAllSelected}
                                                        indeterminate={isSomeSelected} onCheckedChange={handleSelectAll}
                                                        aria-label="انتخاب همه سطرها" stopPropagation
                                                        variant={isPrimaryVariant ? "secondary" : "default"} />
                                                </div>
                                            )}
                                        </div>
                                    </TableHead>
                                )}
                                {showRowIndex && (
                                    <TableHead data-control="true" align="center"
                                        style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                        className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center align-middle font-mono text-xs">
                                        <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">{rowIndexHeader}</div>
                                    </TableHead>
                                )}
                                {visibleColumns.map((col) => {
                                    const isColumnFilterable = col.filterable ?? Boolean(col.filter);
                                    const activeFilter = currentFilters.find((filter) => filter.columnKey === col.key);
                                    const sortDirection = currentSort?.columnKey === col.key ? currentSort.direction : null;
                                    return (
                                        <TableHead key={col.key} align={col.align}
                                            style={{ width: col.width, minWidth: col.minWidth }}
                                            className={cn("group", col.headerClassName)}>
                                            <div className={cn("flex items-center gap-1.5",
                                                col.align === "center" && "justify-center", col.align === "left" && "justify-start")}>
                                                {col.sortable ? (
                                                    <button type="button" onClick={() => handleSort(col.key)}
                                                        className="flex items-center gap-1 font-semibold text-current opacity-90 hover:opacity-100 transition-opacity select-none focus:outline-none">
                                                        <span>{col.header}</span>
                                                        <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                                                            {sortDirection === "asc" ? <ArrowUp className="size-3.5" />
                                                                : sortDirection === "desc" ? <ArrowDown className="size-3.5" />
                                                                    : <ArrowUpDown className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                                        </span>
                                                    </button>
                                                ) : <span className="text-current opacity-90 font-semibold">{col.header}</span>}
                                                {isColumnFilterable && (
                                                    <TableColumnFilter columnKey={col.key} columnTitle={col.header}
                                                        config={col.filter} currentFilter={activeFilter}
                                                        {...(col.filterPlaceholder === undefined ? {} : { placeholder: col.filterPlaceholder })}
                                                        dir={props.dir === "ltr" ? "ltr" : "rtl"} isHeaderPrimary={isPrimaryVariant}
                                                        onFilterChange={(filter) => handleColumnFilterChange(col.key, filter)} />
                                                )}
                                            </div>
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {showColumnVisibility && columns.length > 0 && totalColumnCount === 0 ? (
                                <tr>
                                    <td colSpan={1} className="p-8 text-center text-sm text-muted-foreground">
                                        همهٔ ستون‌ها مخفی‌اند. از منوی «نمایش ستون‌ها» آن‌ها را دوباره فعال کنید.
                                    </td>
                                </tr>
                            ) : isLoading ? Array.from({ length: loadingRows }).map((_, rowIndex) => (
                                <TableRow key={`skeleton-row-${rowIndex}`}>
                                    {selectable && (
                                        <TableCell data-control="true" align="center" style={{ width: "44px", minWidth: "44px", maxWidth: "44px" }}
                                            className="w-11! min-w-11! max-w-11! p-0! m-0! box-border overflow-hidden text-center align-middle">
                                            <div className="w-11 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                <Skeleton className="size-4 rounded-sm" />
                                            </div>
                                        </TableCell>
                                    )}
                                    {showRowIndex && (
                                        <TableCell data-control="true" align="center" style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                            className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center align-middle">
                                            <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                <Skeleton className="h-4 w-5 rounded-sm" />
                                            </div>
                                        </TableCell>
                                    )}
                                    {visibleColumns.map((col, colIndex) => (
                                        <TableCell key={`skeleton-cell-${col.key}-${colIndex}`} align={col.align}
                                            style={{ width: col.width, minWidth: col.minWidth }} className={col.className}>
                                            <Skeleton className={cn("h-4 rounded-sm",
                                                colIndex === 0 ? "w-2/3" : colIndex === visibleColumns.length - 1 ? "w-1/3" : "w-4/5",
                                                col.align === "center" && "mx-auto", col.align === "left" && "mr-auto")} />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            )) : paginatedData.length === 0 ? (
                                <tr>
                                    <td colSpan={totalColumnCount} className="p-8 text-center text-muted-foreground">
                                        {emptyText ?? (
                                            <div className="flex flex-col items-center justify-center gap-2 py-4">
                                                <Inbox className="size-8 text-muted-foreground/40" />
                                                <p className="text-sm font-medium">هیچ داده‌ای برای نمایش یافت نشد.</p>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ) : paginatedData.map((row, index) => {
                                const key = getRowKey(row, index);
                                const isSelected = currentSelectedKeys.includes(key);
                                return (
                                    <TableRow key={key} selected={isSelected} clickable={Boolean(onRowClick)}
                                        onClick={() => onRowClick?.(row, index)} className={cn("group", rowClassName?.(row, index))}>
                                        {selectable && (
                                            <TableCell data-control="true" align="center" style={{ width: "44px", minWidth: "44px", maxWidth: "44px" }}
                                                className="w-11! min-w-11! max-w-11! p-0! m-0! box-border overflow-hidden text-center align-middle">
                                                <div className="w-11 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">
                                                    <div className="flex items-center justify-center shrink-0 leading-none">
                                                        <Checkbox size="sm" isTableInline checked={isSelected}
                                                            onCheckedChange={() => handleSelectRow(key)} stopPropagation
                                                            aria-label={`انتخاب ردیف ${getDisplayIndex(index)}`} />
                                                    </div>
                                                </div>
                                            </TableCell>
                                        )}
                                        {showRowIndex && (
                                            <TableCell data-control="true" align="center" style={{ width: "48px", minWidth: "48px", maxWidth: "48px" }}
                                                className="w-12! min-w-12! max-w-12! p-0! m-0! box-border overflow-hidden text-center text-muted-foreground/70 font-mono text-xs align-middle">
                                                <div className="w-12 h-full flex items-center justify-center p-0 m-0 overflow-hidden box-border">{getDisplayIndex(index)}</div>
                                            </TableCell>
                                        )}
                                        {visibleColumns.map((col) => (
                                            <TableCell key={col.key} align={col.align}
                                                style={{ width: col.width, minWidth: col.minWidth }} className={col.className}>
                                                {renderCellValue(col, row, index)}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                        {children && <TableFooter>{children}</TableFooter>}
                    </table>
                </TableScrollWrapper>
            </TableContainer>
            {pagination && (
                <TablePagination variant={variant} pageIndex={currentPageIndex} pageSize={currentPageSize}
                    pageSizeOptions={pageSizeOptions} totalRows={effectiveTotalRows}
                    onPageChange={handlePageChange} onPageSizeChange={handlePageSizeChange} />
            )}
        </div>
    );
}

export default Table;
