import type {
  PrecioInternetResumenRow,
} from "@/lib/precios/types";

import { dispCurrency }
  from "@/lib/format";

type Props = {
  resumen: PrecioInternetResumenRow[];
};

export function InternetPrestadores({
  resumen,
}: Props) {

  const prestadores =
    [...resumen].sort(
      (a, b) =>
        a.precio_promedio -
        b.precio_promedio
    );

  const mejorPrecio =
    prestadores[0]?.precio_promedio;

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Prestadores
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {prestadores.map(
            (prestador, index) => (

            <div
              key={
                prestador.Prestador
              }
              className="chart-card comparison-card"
            >

              <div className="flex items-center justify-between mb-4">

                <h3>
                  {index + 1}.{" "}
                  {
                    prestador.Prestador
                  }
                </h3>

                {
                  prestador.precio_promedio ===
                  mejorPrecio && (

                  <span className="badge-success">
                    🏆 Menor precio promedio
                  </span>

                )}

              </div>

              <div className="space-y-4">

                <div>
                  <strong>
                    Precio promedio
                  </strong>

                  <br />

                  {
                    dispCurrency(
                      prestador.precio_promedio
                    )
                  }
                </div>

                <div>
                  <strong>
                    Precio mínimo
                  </strong>

                  <br />

                  {
                    dispCurrency(
                      prestador.precio_minimo
                    )
                  }
                </div>

                <div>
                  <strong>
                    Precio máximo
                  </strong>

                  <br />

                  {
                    dispCurrency(
                      prestador.precio_maximo
                    )
                  }
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}