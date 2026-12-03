import type {
  PrecioMovilResumenRow,
} from "@/lib/precios/types";

import {
  MovilesOverview,
} from "./moviles-overview";

type Props = {
  resumen: PrecioMovilResumenRow[];
};

export function MovilesResumen({
  resumen,
}: Props) {
  return (
    <>
      <MovilesOverview
        resumen={resumen}
      />
    </>
  );
}