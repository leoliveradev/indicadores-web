import {
  getInternet,
  getInternetResumen,
  getInternetComparador,
  getInternetCategorias,
} from "@/lib/api/precios";

import {
  InternetTabs,
} from "@/components/precios/internet/internet-tabs";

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
    <InternetTabs
      planes={planes}
      resumen={resumen}
      comparador={comparador}
      categorias={categorias}
    />
  );
}