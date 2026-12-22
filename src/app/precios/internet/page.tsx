import {
  getInternet,
  getInternetResumen,
  getInternetComparador,
  getInternetCategorias,
} from "@/lib/api/precios";

import {
  InternetTabs,
} from "@/components/precios/internet/internet-tabs";
import { PageHero } from "@/components/layout/page-hero";

export default async function
  PreciosInternetPage() {

  const [
    planes,
    resumen,
    comparador,
    categorias,
  ] = await Promise.all([
    getInternet(),
    getInternetResumen(),
    getInternetComparador(),
    getInternetCategorias(),
  ]);

  return (
    <>
      <PageHero
        title="Precios Internet Fija"
        subtitle="Comparación de paquetes de Internet · Datos relevados por ENACOM"
      />

      <InternetTabs
        planes={planes}
        resumen={resumen}
        comparador={comparador}
        categorias={categorias}
      />
    </>
  );
}