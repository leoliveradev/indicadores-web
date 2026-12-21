import {
  getTriplePlay,
  getTriplePlayResumen,
  getTriplePlayComparador,
  getTriplePlayCategorias,
} from "@/lib/api/precios";

import {
  PageHero,
} from "@/components/layout/page-hero";

import {
  TriplePlayTabs,
} from "@/components/precios/triple-play/triple-play-tabs";

export default async function PreciosTriplePlayPage() {
  const [
    planes,
    resumen,
    comparador,
    categorias,
  ] = await Promise.all([
    getTriplePlay(),
    getTriplePlayResumen(),
    getTriplePlayComparador(),
    getTriplePlayCategorias(),
  ]);

  return (
    <>
      <PageHero
        title="Precios de Triple Play"
        subtitle="Comparación de paquetes de Internet, televisión y telefonía · Datos relevados por ENACOM"
      />

      <TriplePlayTabs
        planes={planes}
        resumen={resumen}
        comparador={comparador}
        categorias={categorias}
      />
    </>
  );
}