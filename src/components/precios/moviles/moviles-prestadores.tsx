import type {
  PrecioMovilResumenRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  resumen: PrecioMovilResumenRow[];
};

export function MovilesPrestadores({
  resumen,
}: Props) {

  if (!resumen.length) {
    return (
      <div className="error-box">
        Sin datos disponibles
      </div>
    );
  }

  const prestadores = [...resumen].sort(
    (a, b) =>
      a.precio_promedio -
      b.precio_promedio
  );

  const mejorPrecioPromedio =
    prestadores[0].precio_promedio;

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Prestadores
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {prestadores.map((prestador, index) => {

            const esMejorPrecio =
              prestador.precio_promedio ===
              mejorPrecioPromedio;

            return (
              <div
                key={prestador.Prestador}
                className="chart-card comparison-card"
              >

                <div className="flex items-center justify-between mb-4">

                  <h3 className="text-lg font-semibold">
                    {index + 1}. {prestador.Prestador}
                  </h3>

                  {esMejorPrecio && (
                    <span className="badge-success">
                      Menor precio promedio
                    </span>
                  )}

                </div>

                <div className="space-y-5">

                  <div>
                    <div className="text-sm text-secondary">
                      Precio promedio
                    </div>

                    <div className="text-3xl font-bold mt-1">
                      {dispCurrency(
                        prestador.precio_promedio
                      )}
                    </div>
                  </div>

                  <div>
                    <strong>
                      Plan más económico
                    </strong>

                    <br />

                    {dispCurrency(
                      prestador.precio_minimo
                    )}
                  </div>

                  <div>
                    <strong>
                      Plan más caro
                    </strong>

                    <br />

                    {dispCurrency(
                      prestador.precio_maximo
                    )}
                  </div>

                  <div>
                    <strong>
                      Rango de precios
                    </strong>

                    <br />

                    {dispCurrency(
                      prestador.precio_maximo -
                      prestador.precio_minimo
                    )}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
