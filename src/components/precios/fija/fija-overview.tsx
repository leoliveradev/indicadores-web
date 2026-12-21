import type {
  PrecioFijaResumenRow,
} from "@/lib/precios/types";

import {
  PreciosOverview,
} from "@/components/precios/precios-overview";

type Props = {
  resumen: PrecioFijaResumenRow[];
};

export function FijaOverview({
  resumen,
}: Props) {
  return (
    <PreciosOverview
      resumen={resumen}
      title="Resumen del mercado de telefonía fija"
    />
  );
}