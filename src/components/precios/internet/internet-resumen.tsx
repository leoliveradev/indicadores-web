import type {
  PrecioInternetResumenRow,
} from "@/lib/precios/types";

import {
  InternetOverview,
} from "./internet-overview";

type Props = {
  resumen: PrecioInternetResumenRow[];
};

export function InternetResumen({
  resumen,
}: Props) {

  return (
    <InternetOverview
      resumen={resumen}
    />
  );
}