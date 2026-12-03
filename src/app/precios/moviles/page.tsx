import {
  getMoviles,
  getMovilesResumen,
  getMovilesPlanes,
} from "@/lib/api/precios";

import {
  PageHero,
} from "@/components/layout/page-hero";

import {
  MovilesTabs,
} from "@/components/precios/moviles/moviles-tabs";

export default async function PreciosMovilesPage() {
  const [
    planes,
    resumen,
    comparador,
  ] = await Promise.all([
    getMoviles(),
    getMovilesResumen(),
    getMovilesPlanes(),
  ]);

  return (
    <>
      <PageHero
        title="Precios de comunicaciones móviles"
        subtitle="Comparación de planes comerciales vigentes"
      />

      <MovilesTabs
        planes={planes}
        resumen={resumen}
        comparador={comparador}
      />

    </>
  );
}