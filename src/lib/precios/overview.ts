import type { KPIItem } from "@/components/home/kpi-section";

import { dispCurrency, dispValue } from "@/lib/format";

import type {
  PrecioMovilResumenRow,
} from "./types";

export function getMovilesOverviewItems(
  rows: PrecioMovilResumenRow[]
): KPIItem[] {

  if (!rows.length) return [];

  const cantidadPrestadores =
    rows.length;

  const cantidadPlanes =
    rows.reduce(
      (acc, row) =>
        acc + row.cantidad_planes,
      0
    );

  const precioPromedio =
    rows.reduce(
      (acc, row) =>
        acc + row.precio_promedio,
      0
    ) / rows.length;

  const precioMinimo =
    Math.min(
      ...rows.map(
        (row) => row.precio_minimo
      )
    );

  const precioMaximo =
    Math.max(
      ...rows.map(
        (row) => row.precio_maximo
      )
    );

  return [
    {
      label: "Prestadores",
      icon: () => null,
      value: cantidadPrestadores,
      format: (v: number) =>
        dispValue(v, {
          format: "number",
          decimals: 0,
        })
    },
    {
      label: "Planes relevados",
      icon: () => null,
      value: cantidadPlanes,
      format: (v: number) =>
        dispValue(v, {
          format: "number",
          decimals: 0,
        })
    },
    {
      label: "Precio promedio",
      icon: () => null,
      value: precioPromedio,
      format: (v: number) =>
        dispCurrency(v),
    },
    {
      label: "Precio mínimo",
      icon: () => null,
      value: precioMinimo,
      format: (v: number) =>
        dispCurrency(v),
    },
    {
      label: "Precio máximo",
      icon: () => null,
      value: precioMaximo,
      format: (v: number) =>
        dispCurrency(v),
    },
  ];
}