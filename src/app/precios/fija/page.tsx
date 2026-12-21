import {
  getFija,
  getFijaResumen,
  getFijaComparador,
} from "@/lib/api/precios";

import {
  PageHero,
} from "@/components/layout/page-hero";

import {
  FijaTabs,
} from "@/components/precios/fija/fija-tabs";

export default async function PreciosFijaPage() {
  const [
    planes,
    resumen,
    comparador,
  ] = await Promise.all([
    getFija(),
    getFijaResumen(),
    getFijaComparador(),
  ]);

  return (
    <>
      <PageHero
        title="Precios de telefonía fija"
        subtitle="Comparación de planes comerciales de telefonía fija · Datos relevados por ENACOM"
      />

      <FijaTabs
        planes={planes}
        resumen={resumen}
        comparador={comparador}
      />
    </>
  );
}