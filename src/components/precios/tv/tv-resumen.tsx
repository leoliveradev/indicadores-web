import type {
  PrecioTvResumenRow,
} from "@/lib/precios/types";

import {
  TvOverview,
} from "./tv-overview";

type Props = {
  resumen: PrecioTvResumenRow[];
};

export function TvResumen({
  resumen,
}: Props) {

  return (
    <TvOverview
      resumen={resumen}
    />
  );
}