import type { KPIItem } from "@/components/home/kpi-section";

import { dispCurrency } from "@/lib/format";

import type {
  PrecioResumenRow,
} from "./types";

export function getPreciosOverviewItems(
  rows: PrecioResumenRow[]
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
    cantidadPlanes > 0
      ? rows.reduce(
          (acc, row) =>
            acc +
            row.precio_promedio *
              row.cantidad_planes,
          0
        ) / cantidadPlanes
      : 0;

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
      value: cantidadPrestadores,
      format: (v) =>
        v.toLocaleString("es-AR"),
    },
    {
      label: "Planes relevados",
      value: cantidadPlanes,
      format: (v) =>
        v.toLocaleString("es-AR"),
    },
    {
      label: "Precio promedio",
      value: precioPromedio,
      format: (v) =>
        dispCurrency(v),
    },
    {
      label: "Precio mínimo",
      value: precioMinimo,
      format: (v) =>
        dispCurrency(v),
    },
    {
      label: "Precio máximo",
      value: precioMaximo,
      format: (v) =>
        dispCurrency(v),
    },
  ];
}