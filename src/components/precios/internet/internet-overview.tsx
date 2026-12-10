import { KPISection }
  from "@/components/home/kpi-section";

import type {
  PrecioInternetResumenRow,
} from "@/lib/precios/types";

import {
  getMovilesOverviewItems,
} from "@/lib/precios/overview";

type Props = {
  resumen: PrecioInternetResumenRow[];
};

export function InternetOverview({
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