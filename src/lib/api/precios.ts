import { getPrecios } from "./precios-client";

import type {
  PrecioMovilResponse,
  PrecioMovilResumenResponse,
  PrecioMovilComparadorResponse,
} from "@/lib/precios/types";

export function getMoviles() {
  return getPrecios<PrecioMovilResponse>(
    "/api/v1/precios/moviles"
  );
}

export function getMovilesResumen() {
  return getPrecios<PrecioMovilResumenResponse>(
    "/api/v1/precios/moviles/resumen"
  );
}

export function getMovilesPlanes() {
  return getPrecios<PrecioMovilComparadorResponse>(
    "/api/v1/precios/moviles/comparador"
  );
}