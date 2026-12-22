import { KPISection } from "@/components/home/kpi-section";

import type {
  PrecioResumenRow,
} from "@/lib/precios/types";

import {
  getPreciosOverviewItems,
} from "@/lib/precios/overview";

type Props = {
  resumen: PrecioResumenRow[];
  title?: string;
};

export function PreciosOverview({
  resumen,
  title = "Resumen del mercado",
}: Props) {

  const items =
    getPreciosOverviewItems(
      resumen
    );

  return (
    <KPISection
      title={title}
      items={items}
    />
  );
}