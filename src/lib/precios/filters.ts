import type {
  PrecioMovilPlanRow,
} from "./types";

export const PLAN_SIZES = [
  "4 GB",
  "8 GB",
  "15 GB",
  "30 GB",
  "50 GB",
] as const;

export function filterByDataIncluded(
  rows: PrecioMovilPlanRow[],
  size: string
) {
  return rows.filter(
    (r) =>
      r.datos_incluidos
        .toUpperCase()
        .includes(size.toUpperCase())
  );
}