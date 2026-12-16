import type {
  PrecioTvResumenRow,
} from "@/lib/precios/types";

import {
  PreciosOverview,
} from "@/components/precios/precios-overview";

type Props = {
  resumen: PrecioTvResumenRow[];
};

export function TvOverview({
  resumen,
}: Props) {

  return (
    <PreciosOverview
      resumen={resumen}
      title="Resumen del mercado de televisión"
    />
  );
}