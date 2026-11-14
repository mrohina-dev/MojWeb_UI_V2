export interface SvjGetDataWithAcc extends Record<string, unknown> {
  id: number | string;
  firstName: string;
  lastName: string;
  DesAccNumber: number;
  price?: string;
  vaziat?: string;
  row_count?: number | string;
}
