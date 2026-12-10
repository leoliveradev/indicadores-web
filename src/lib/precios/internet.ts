import { PrecioInternetPlanRow } from "./types";

export function getVelocidadesDisponibles(
  rows: PrecioInternetPlanRow[]
) {
  return [
    ...new Set(
      rows.map(
        (r) => r.velocidad_mbps
      )
    ),
  ].sort((a, b) => a - b);
}