export type PrecioResumenRow = {
  prestador: string;
  cantidad_planes: number;
  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;
};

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


export type PrecioInternetRow = {
  Id: number;
  Fecha: string;

  Prestador: string;
  Alcance: string;

  "Nombre del Plan": string;

  "Abono Nominal": number;
  "Abono Promocional": number;

  "Meses de Promoción": string;
  Descuento: string;

  VelocidadId: number;
  "Velocidad Bajada en Mbps": string;

  "Cuota Transfer Datos Límite GB": string;

  "Precio Instalación línea": string;
  "Precio Instalación internet": string;
  "Precio Modem": string;

  "Minutos Incluidos a teléfonos fijos": string;
  "Minutos Incluidos a celulares": string;

  "Condiciones de acceso a promoción": string;
};

export type PrecioInternetPlanRow = {
  prestador: string;

  plan: string;

  velocidad_mbps: number;
  velocidad_descripcion: string;
  categoria_comparacion: string;

  precio_nominal: number;
  precio_promocional: number;

  descuento: string;
};

export type PrecioInternetResumenRow = {
  Prestador: string;

  cantidad_planes: number;

  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;
};

export type PrecioInternetCategoriaRow =
  string;

export type PrecioTvRow = {
  import_id: number;
  Id: number;
  Fecha: string;

  Prestador: string;

  TipoId: number;
  Tipo: string | null;

  "Nombre del Plan": string;

  "Abono Nominal": number;
  "Abono Promocional": number;

  Descuento: string;
  "Meses de descuento": string;

  "Cantidad de Señales": string;
  "Cantidad de Señales HD": string;

  "Precio Instalación": string;

  "Precio Instalación adhiriendo a débito automático": string;

  "Precio Suscripción": string;

  created_at: string;
};

export type PrecioTvResumenRow = {
  prestador: string;

  cantidad_planes: number;

  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;
};

export type PrecioTvPlanRow = {
  prestador: string;
  plan: string;

  tipo_id: number;
  tipo: string | null;

  categoria_comparacion: string;

  precio_nominal: number;
  precio_promocional: number;

  descuento: string;
  meses_promocion: string;

  cantidad_seniales: string;
  cantidad_seniales_hd: string;

  precio_instalacion: string;
  precio_suscripcion: string;

  seniales_total: number | null;

  beneficios_descripcion: string | null;
};