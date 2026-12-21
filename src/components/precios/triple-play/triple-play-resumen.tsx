import type {
  PrecioTriplePlayResumenRow,
} from "@/lib/precios/types";

import {
  TriplePlayOverview,
} from "./triple-play-overview";

type Props = {
  resumen: PrecioTriplePlayResumenRow[];
};

export function TriplePlayResumen({
  resumen,
}: Props) {
  return (
    <TriplePlayOverview
      resumen={resumen}
    />
  );
}