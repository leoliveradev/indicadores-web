"use client";

import type {
  PrecioFijaPlanRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  planes: PrecioFijaPlanRow[];
};

// Precio mensual disponible para comparar
function getPrecioEfectivo(
  plan: PrecioFijaPlanRow
): number {
  return plan.precio_promocional !== null &&
    plan.precio_promocional > 0
    ? plan.precio_promocional
    : plan.precio_nominal;
}

// Formatear valores opcionales
function formatOptionalValue(
  value: string | number | null | undefined
): string {
  if (value === null || value === undefined) {
    return "No informado";
  }

  const text = String(value).trim();

  if (
    !text ||
    text.toLowerCase() === "null" ||
    text === "-"
  ) {
    return "No informado";
  }

  return text;
}

// Formatear costos opcionales
function formatOptionalPrice(
  value: number | null | undefined
): string {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(value)
  ) {
    return "No informado";
  }

  return dispCurrency(value);
}

export function FijaComparador({
  planes,
}: Props) {

  if (!planes.length) {
    return (
      <div className="error-box">
        No hay planes disponibles para comparar.
      </div>
    );
  }

  const menorPrecio = Math.min(
    ...planes.map(getPrecioEfectivo)
  );

  // Ordenar por precio mensual efectivo
  const planesOrdenados = [...planes].sort(
    (a, b) =>
      getPrecioEfectivo(a) -
      getPrecioEfectivo(b)
  );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Comparador de telefonía fija
        </h2>

        <p className="chart-description">
          Compará los abonos mensuales,
          promociones, llamadas incluidas
          y costos adicionales de los planes
          relevados.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {planesOrdenados.map((plan, index) => {

            const precioEfectivo =
              getPrecioEfectivo(plan);

            const tienePromocion =
              plan.precio_promocional !== null &&
              plan.precio_promocional > 0;

            const esMenorPrecio =
              precioEfectivo === menorPrecio;

            const instalacionBonificada =
              plan.condicion_instalacion
                ?.toLowerCase()
                .includes("bonificado") ?? false;

            return (
              <article
                key={`${plan.prestador}-${plan.plan}-${plan.fecha}-${index}`}
                className="chart-card comparison-card"
              >

                {/* PRESTADOR */}

                <div className="flex items-center justify-between gap-3 mb-4">

                  <h3 className="text-lg font-semibold">
                    {plan.prestador}
                  </h3>

                  {esMenorPrecio && (
                    <span className="badge-success">
                      Menor abono mensual
                    </span>
                  )}

                </div>

                {/* PLAN */}

                <div className="mb-5">

                  <p className="text-sm text-secondary">
                    Plan
                  </p>

                  <h4 className="font-semibold mt-1">
                    {plan.plan}
                  </h4>

                </div>

                {/* PRECIOS */}

                <div className="space-y-3 mb-5">

                  <div>
                    <p className="text-sm text-secondary">
                      Abono nominal
                    </p>

                    <p className="font-semibold">
                      {dispCurrency(
                        plan.precio_nominal
                      )}
                    </p>
                  </div>

                  {tienePromocion && (

                    <div>
                      <p className="text-sm text-secondary">
                        Abono promocional
                      </p>

                      <p className="text-2xl font-bold text-green-700">
                        {dispCurrency(
                          plan.precio_promocional!
                        )}
                      </p>
                    </div>

                  )}

                  {tienePromocion &&
                    plan.descuento !== null && (

                    <span className="badge-success">
                      {plan.descuento}% OFF
                    </span>

                  )}

                  {tienePromocion &&
                    plan.meses_promocion !== null && (

                    <div>
                      <p className="text-sm text-secondary">
                        Duración de la promoción
                      </p>

                      <p>
                        {plan.meses_promocion} meses
                      </p>
                    </div>

                  )}

                </div>

                {/* LLAMADAS */}

                <div className="space-y-3">

                  <div>
                    <strong>
                      Llamadas a teléfonos fijos
                    </strong>

                    <p>
                      {formatOptionalValue(
                        plan.minutos_fijos
                      )}
                    </p>
                  </div>

                  <div>
                    <strong>
                      Llamadas a celulares incluidas
                    </strong>

                    <p>
                      {formatOptionalValue(
                        plan.minutos_celulares
                      )}
                    </p>
                  </div>

                  <div>
                    <strong>
                      Precio por minuto a celular
                    </strong>

                    <p>
                      {formatOptionalPrice(
                        plan.precio_minuto_celular
                      )}
                    </p>
                  </div>

                </div>

                {/* INSTALACIÓN */}

                <div className="mt-5 pt-4 border-t">

                  <strong>
                    Instalación
                  </strong>

                  <p className="mt-2">
                    {instalacionBonificada
                      ? "Bonificada"
                      : formatOptionalPrice(
                          plan.precio_instalacion
                        )}
                  </p>

                </div>

                {/* OBSERVACIONES */}

                {plan.observacion_minuto_celular &&
                  plan.observacion_minuto_celular
                    .trim() !== "" && (

                  <div className="mt-5 pt-4 border-t">

                    <strong>
                      Observaciones
                    </strong>

                    <p className="text-sm mt-2">
                      {plan.observacion_minuto_celular}
                    </p>

                  </div>

                )}

              </article>
            );
          })}

        </div>

        {/* ACLARACIÓN */}

        <p className="chart-description mt-6">
          Los precios promocionales pueden
          tener una duración limitada.
          Los costos de instalación y llamadas
          adicionales no están incluidos en
          el abono mensual.
        </p>

      </div>
    </section>
  );
}