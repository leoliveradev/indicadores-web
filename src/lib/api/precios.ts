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

import type {
  PrecioTvRow,
  PrecioTvResumenRow,
  PrecioTvPlanRow,
} from "@/lib/precios/types";

import type {
  PrecioFijaRow,
  PrecioFijaResumenRow,
  PrecioFijaPlanRow,
} from "@/lib/precios/types";

import type {
  PrecioTriplePlayRow,
  PrecioTriplePlayResumenRow,
  PrecioTriplePlayPlanRow,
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

export function getTv() {
  return getPrecios<PrecioTvRow[]>(
    "/api/v1/precios/tv"
  );
}

export function getTvResumen() {
  return getPrecios<PrecioTvResumenRow[]>(
    "/api/v1/precios/tv/resumen"
  );
}

export function getTvComparador(
  categoria?: string
) {
  const query = categoria
    ? `?categoria=${encodeURIComponent(categoria)}`
    : "";

  return getPrecios<PrecioTvPlanRow[]>(
    `/api/v1/precios/tv/comparador${query}`
  );
}

export function getTvCategorias() {
  return getPrecios<string[]>(
    "/api/v1/precios/tv/categorias"
  );
}

export function getFija() {
  return getPrecios<PrecioFijaRow[]>(
    "/api/v1/precios/fija"
  );
}

export function getFijaResumen() {
  return getPrecios<PrecioFijaResumenRow[]>(
    "/api/v1/precios/fija/resumen"
  );
}

export function getFijaComparador() {
  return getPrecios<PrecioFijaPlanRow[]>(
    "/api/v1/precios/fija/comparador"
  );
}

export function getTriplePlay() {
  return getPrecios<PrecioTriplePlayRow[]>(
    "/api/v1/precios/triple-play"
  );
}

export function getTriplePlayResumen() {
  return getPrecios<PrecioTriplePlayResumenRow[]>(
    "/api/v1/precios/triple-play/resumen"
  );
}

export function getTriplePlayComparador(
  categoria?: string
) {
  const query = categoria
    ? `?categoria=${encodeURIComponent(categoria)}`
    : "";

  return getPrecios<PrecioTriplePlayPlanRow[]>(
    `/api/v1/precios/triple-play/comparador${query}`
  );
}

export function getTriplePlayCategorias() {
  return getPrecios<string[]>(
    "/api/v1/precios/triple-play/categorias"
  );
}