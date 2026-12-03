import { KPISection }
  from "@/components/home/kpi-section";

import type {
  PrecioMovilResumenRow,
} from "@/lib/precios/types";

import {
  getMovilesOverviewItems,
} from "@/lib/precios/overview";

type Props = {
  resumen: PrecioMovilResumenRow[];
};

export function MovilesOverview({
  resumen,
}: Props) {

  const items =
    getMovilesOverviewItems(
      resumen
    );

  return (
    <KPISection
      title="Resumen del mercado"
      items={items}
    />
  );
}