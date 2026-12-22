import type {
  PrecioTriplePlayResumenRow,
} from "@/lib/precios/types";

import {
  PreciosOverview,
} from "@/components/precios/shared/precios-overview";

type Props = {
  resumen: PrecioTriplePlayResumenRow[];
};

export function TriplePlayOverview({
  resumen,
}: Props) {
  return (
    <PreciosOverview
      resumen={resumen}
      title="Resumen del mercado de Triple Play"
    />
  );
}