import type {
  PrecioInternetResumenRow,
  PrecioResumenRow,
} from "@/lib/precios/types";

import {
  PreciosOverview,
} from "@/components/precios/shared/precios-overview";

type Props = {
  resumen: PrecioInternetResumenRow[];
};

export function InternetOverview({
  resumen,
}: Props) {

  const normalized: PrecioResumenRow[] =
    resumen.map((row) => ({
      prestador: row.Prestador,
      cantidad_planes: row.cantidad_planes,
      precio_promedio: row.precio_promedio,
      precio_minimo: row.precio_minimo,
      precio_maximo: row.precio_maximo,
    }));

  return (
    <PreciosOverview
      resumen={normalized}
      title="Resumen del mercado de Internet"
    />
  );
}