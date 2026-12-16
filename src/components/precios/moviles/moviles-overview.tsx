// import { KPISection }
//   from "@/components/home/kpi-section";

// import type {
//   PrecioMovilResumenRow,
// } from "@/lib/precios/types";

// import {
//   getMovilesOverviewItems,
// } from "@/lib/precios/overview";

// type Props = {
//   resumen: PrecioMovilResumenRow[];
// };

// export function MovilesOverview({
//   resumen,
// }: Props) {

//   const items =
//     getMovilesOverviewItems(
//       resumen
//     );

//   return (
//     <KPISection
//       title="Resumen del mercado"
//       items={items}
//     />
//   );
// }

import type {
  PrecioMovilResumenRow,
  PrecioResumenRow,
} from "@/lib/precios/types";

import {
  PreciosOverview,
} from "@/components/precios/precios-overview";

type Props = {
  resumen: PrecioMovilResumenRow[];
};

export function MovilesOverview({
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
      title="Resumen del mercado móvil"
    />
  );
}