export type PrecioMovilRow = {
  prestador: string;
  modalidad: string;
  plan: string;

  datos_incluidos: string;
  minutos_incluidos: number;

  abono_nominal: number;
  abono_promocional: number;

  whatsapp: string;
  beneficios: string;
};

export type PrecioMovilPlanRow = {
  prestador: string;
  modalidad: string;
  plan: string;

  datos_incluidos: string;
  minutos_incluidos: number;

  abono_nominal: number;
  abono_promocional: number;
};

export type PrecioMovilResumenRow = {
  Prestador: string;

  cantidad_planes: number;

  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;
};

export type Prestador =
  | "Claro"
  | "Movistar"
  | "Personal";

export type Modalidad =
  | "Prepago"
  | "Mixto";

export type PrecioMovilResponse =
  PrecioMovilRow[];

export type PrecioMovilResumenResponse =
  PrecioMovilResumenRow[];

export type PrecioMovilComparadorResponse =
  PrecioMovilPlanRow[];