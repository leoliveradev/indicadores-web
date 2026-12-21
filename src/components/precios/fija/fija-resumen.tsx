import type {
  PrecioFijaResumenRow,
} from "@/lib/precios/types";

import {
  FijaOverview,
} from "./fija-overview";

type Props = {
  resumen: PrecioFijaResumenRow[];
};

export function FijaResumen({
  resumen,
}: Props) {
  return (
    <FijaOverview
      resumen={resumen}
    />
  );
}