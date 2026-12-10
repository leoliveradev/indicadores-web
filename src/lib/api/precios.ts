import { getPrecios } from "./precios-client";

import type {
  PrecioMovilResponse,
  PrecioMovilResumenResponse,
  PrecioMovilComparadorResponse,
} from "@/lib/precios/types";

import type {
  PrecioInternetRow,
  PrecioInternetPlanRow,
  PrecioInternetResumenRow,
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

export function getInternet() {
  return getPrecios<PrecioInternetRow[]>(
    "/api/v1/precios/internet"
  );
}

export function getInternetResumen() {
  return getPrecios<
    PrecioInternetResumenRow[]
  >(
    "/api/v1/precios/internet/resumen"
  );
}

export function getInternetCategorias() {
  return getPrecios<string[]>(
    "/api/v1/precios/internet/categorias"
  );
}

export function getInternetComparador(
  categoria?: string
) {
  const query = categoria
    ? `?categoria=${encodeURIComponent(categoria)}`
    : "";

  return getPrecios<PrecioInternetPlanRow[]>(
    `/api/v1/precios/internet/comparador${query}`
  );
}