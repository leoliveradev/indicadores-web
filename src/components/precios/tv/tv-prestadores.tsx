import type {
  PrecioTvResumenRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  resumen: PrecioTvResumenRow[];
};

export function TvPrestadores({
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
      a.precio_promedio - b.precio_promedio
  );

  const menorPrecioPromedio =
    prestadores[0].precio_promedio;

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Prestadores de televisión
        </h2>

        <p className="chart-description">
          Comparación de precios promedio,
          mínimos y máximos de los prestadores
          relevados.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {prestadores.map((prestador, index) => {

            const esMenorPrecio =
              prestador.precio_promedio ===
              menorPrecioPromedio;

            return (
              <article
                key={prestador.prestador}
                className="chart-card comparison-card"
              >

                {/* PRESTADOR */}

                <div className="flex items-center justify-between gap-3 mb-5">

                  <h3 className="text-lg font-semibold">
                    {index + 1}. {prestador.prestador}
                  </h3>

                  {esMenorPrecio && (
                    <span className="badge-success">
                      Menor precio promedio
                    </span>
                  )}

                </div>

                {/* PRECIO PROMEDIO */}

                <div className="mb-5">

                  <p className="text-sm text-secondary">
                    Precio promedio
                  </p>

                  <p className="text-3xl font-bold mt-1">
                    {dispCurrency(
                      prestador.precio_promedio
                    )}
                  </p>

                </div>

                {/* DETALLES */}

                <div className="space-y-4">

                  <div>
                    <p className="text-sm text-secondary">
                      Planes relevados
                    </p>

                    <strong>
                      {prestador.cantidad_planes}
                    </strong>
                  </div>

                  <div>
                    <p className="text-sm text-secondary">
                      Precio mínimo
                    </p>

                    <strong>
                      {dispCurrency(
                        prestador.precio_minimo
                      )}
                    </strong>
                  </div>

                  <div>
                    <p className="text-sm text-secondary">
                      Precio máximo
                    </p>

                    <strong>
                      {dispCurrency(
                        prestador.precio_maximo
                      )}
                    </strong>
                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
