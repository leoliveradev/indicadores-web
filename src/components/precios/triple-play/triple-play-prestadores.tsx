import type { PrecioTriplePlayResumenRow } from "@/lib/precios/types";
import { dispCurrency } from "@/lib/format";

type Props = { resumen: PrecioTriplePlayResumenRow[] };

export function TriplePlayPrestadores({ resumen }: Props) {
  if (!resumen.length) return <div className="error-box">Sin datos disponibles.</div>;

  const ordenados = [...resumen].sort((a, b) => a.precio_promedio - b.precio_promedio);
  const menorPromedio = ordenados[0].precio_promedio;

  return (
    <section className="section-wrap">
      <div className="section-inner">
        <h2 className="section-heading">Prestadores de paquetes combinados</h2>
        <p className="chart-description">
          Comparación descriptiva de abonos nominales por prestador. Los paquetes relevados
          pueden incluir diferentes servicios y velocidades.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {ordenados.map((p, index) => (
            <article key={p.prestador} className="chart-card comparison-card">
              <div className="flex items-start justify-between gap-3 mb-5">
                <h3 className="text-lg font-semibold">{index + 1}. {p.prestador}</h3>
                {p.precio_promedio === menorPromedio && (
                  <span className="badge-success">Menor promedio nominal</span>
                )}
              </div>
              <div className="mb-5">
                <p className="text-sm">Precio promedio nominal</p>
                <p className="text-3xl font-bold mt-1">{dispCurrency(p.precio_promedio)}</p>
              </div>
              <div className="space-y-4">
                <div><strong>Planes relevados</strong><p>{p.cantidad_planes}</p></div>
                <div><strong>Precio mínimo nominal</strong><p>{dispCurrency(p.precio_minimo)}</p></div>
                <div><strong>Precio máximo nominal</strong><p>{dispCurrency(p.precio_maximo)}</p></div>
                <div><strong>Planes con promoción</strong><p>{p.planes_con_promocion}</p></div>
                <div><strong>Promedio promocional</strong>
                  <p>{p.precio_promocional_promedio != null && p.planes_con_promocion > 0
                    ? dispCurrency(p.precio_promocional_promedio)
                    : "No informado"}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
