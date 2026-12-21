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

export type PrecioFijaRow = {
  import_id: number;

  Fecha: string;
  Prestador: string;

  "Nombre del Plan": string;

  "Abono Nominal": number;
  "Abono Promocional": number | null;

  Descuento: number | null;
  "Meses de Descuento": number | null;

  "Minutos Incluidos a telefonos fijos": string;

  "Red Propia Nacional": string;
  "Red Fija Otras Empresas Nac": string;

  "Minutos Incluidos a celulares": string;

  "Red Propia Nacional1": string;
  "Red Otras Empresas Nac": string;

  "Precio Minuto a Celular Otras Empresas": number | null;

  Internacionales: string;

  "Precios del minuto adicional a fijos": string;
  "Local - Urbano": string;
  Nacional: string;

  "Precio Instalación línea": string;

  "Precio Minuto Celular Observación": string | null;

  "Precio Instalación Importe": number | null;
  "Precio Instalación Condición": string | null;

  created_at: string;
};

export type PrecioFijaResumenRow = {
  prestador: string;

  cantidad_planes: number;

  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;
};

export type PrecioFijaPlanRow = {
  fecha: string;

  prestador: string;
  plan: string;

  precio_nominal: number;
  precio_promocional: number | null;

  descuento: number | null;
  meses_promocion: number | null;

  minutos_fijos: string;
  minutos_celulares: string;

  precio_minuto_celular: number | null;
  observacion_minuto_celular: string | null;

  precio_instalacion: number | null;
  condicion_instalacion: string | null;
};

export type PrecioTriplePlayRow = {
  import_id: number;

  Fecha: string;
  Prestador: string;
  Alcance: string;
  Plan: string;

  "Abono Nominal Conjunto": number;
  "Abono Promocional Conjunto": number | null;

  "Descuento Porcentaje": number | null;
  "Meses de descuento": string | null;

  "Tipo de Plan": string;

  "Cantidad de Señales": string;
  "Cantidad de Señales HD": string;

  VelocidadId: number;

  "Velocidad Bajada Mbps": number;
  "Velocidad Subida Mbps": number;

  "Cuota Transfer Datos Límite GB": string;

  "Minutos Incluidos a teléfonos fijos": string;
  "Red Propia Nacional": string;
  "Red Fija Otras Empresas Nac": string;

  "Minutos Incluidos a celulares": string;
  "Red Propia Nacional1": string;
  "Red Otras Empresas Nac": string;

  "Precio Minuto a Celular Otras Empresas": string;

  "Instalacion Bonificada": boolean;
  "Precio de instalación": string;

  "Precio Decodificador TV": string;
  "Precio Modem Internet": string;

  "Condiciones de acceso a la bonificación": string;

  "Categoria Comparacion": string;

  created_at: string;
};

export type PrecioTriplePlayResumenRow = {
  prestador: string;

  cantidad_planes: number;

  precio_promedio: number;
  precio_minimo: number;
  precio_maximo: number;

  precio_promocional_promedio: number | null;
  planes_con_promocion: number;
};

export type PrecioTriplePlayPlanRow = {
  fecha: string;

  prestador: string;
  alcance: string;
  plan: string;
  tipo_plan: string;

  velocidad_id: number;
  categoria_comparacion: string;

  velocidad_bajada_mbps: number;
  velocidad_subida_mbps: number;

  cuota_transferencia: string;

  cantidad_seniales: string;
  cantidad_seniales_hd: string;

  precio_nominal: number;
  precio_promocional: number | null;

  descuento_porcentaje: number | null;
  meses_promocion: string | null;

  minutos_fijos: string;
  minutos_celulares: string;

  instalacion_bonificada: boolean;
  precio_instalacion: string;

  precio_decodificador: string;
  precio_modem: string;

  condiciones_promocion: string | null;
};