import { compareDates, isValidDate, parseApiDate } from "@/shared/components/ui/date-picker";
import type { FilterState, TableColumn, TableColumnFilterConfig } from "./table.types";

export function isActiveFilter(filter: FilterState): boolean {
    switch (filter.kind) {
        case "select": return true;
        case "multiSelect": return filter.value.length > 0;
        case "date": return isValidDate(filter.value);
        case "dateRange":
            return isValidDate(filter.value.from) && isValidDate(filter.value.to)
                && compareDates(filter.value.from, filter.value.to) <= 0;
        default: return filter.value.trim().length > 0;
    }
}

function readDate<T>(raw: unknown, config?: TableColumnFilterConfig<T>): Date | null {
    if (config?.kind === "date" || config?.kind === "dateRange") {
        if (config.parseValue) return config.parseValue(raw);
        if (typeof raw === "string") return parseApiDate(raw, config.source);
    }
    if (raw instanceof Date) return raw;
    return typeof raw === "string" ? parseApiDate(raw) : null;
}

function matchesFilter<T>(raw: unknown, filter: FilterState, config?: TableColumnFilterConfig<T>): boolean {
    if (raw == null) return false;
    switch (filter.kind) {
        case "select": return String(raw) === filter.value;
        case "multiSelect": return filter.value.includes(String(raw));
        case "date": {
            const date = readDate(raw, config);
            return date !== null && isValidDate(date) && compareDates(date, filter.value) === 0;
        }
        case "dateRange": {
            const date = readDate(raw, config);
            return date !== null && isValidDate(date)
                && compareDates(date, filter.value.from) >= 0
                && compareDates(date, filter.value.to) <= 0;
        }
        default: {
            const value = String(raw).toLowerCase();
            const query = filter.value.toLowerCase();
            switch (filter.operator) {
                case "contains": return value.includes(query);
                case "not_contains": return !value.includes(query);
                case "equals": return value === query;
                case "starts_with": return value.startsWith(query);
            }
        }
    }
}

export function filterTableRows<T extends object>(
    rows: readonly T[], columns: readonly TableColumn<T>[], filters: readonly FilterState[],
): readonly T[] {
    const activeFilters = filters.filter(isActiveFilter);
    if (activeFilters.length === 0) return rows;

    const columnsByKey = new Map(columns.map((column) => [column.key, column] as const));
    const predicates = activeFilters.map((filter) => {
        const config = columnsByKey.get(filter.columnKey)?.filter;
        return (row: T) => matchesFilter(
            config?.getValue ? config.getValue(row) : row[filter.columnKey as keyof T],
            filter,
            config,
        );
    });
    return rows.filter((row) => predicates.every((matches) => matches(row)));
}