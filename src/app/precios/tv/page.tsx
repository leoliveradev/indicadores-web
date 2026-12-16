import {
  getTv,
  getTvResumen,
  getTvComparador,
  getTvCategorias,
} from "@/lib/api/precios";

import {
  PageHero,
} from "@/components/layout/page-hero";

import {
  TvTabs,
} from "@/components/precios/tv/tv-tabs";

export default async function PreciosTvPage() {
  const [
    planes,
    resumen,
    comparador,
    categorias,
  ] = await Promise.all([
    getTv(),
    getTvResumen(),
    getTvComparador(),
    getTvCategorias(),
  ]);

  return (
    <>
      <PageHero
        title="Precios de televisión por suscripción"
        subtitle="Comparación de planes comerciales de televisión · Datos relevados por ENACOM"
      />

      <TvTabs
        planes={planes}
        resumen={resumen}
        comparador={comparador}
        categorias={categorias}
      />
    </>
  );
}