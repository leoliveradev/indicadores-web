"use client";

import { useMemo, useState } from "react";

import type {
  PrecioTvPlanRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

import { ComparadorDetalles } from
  "@/components/precios/shared/comparador-detalles";

type Props = {
  planes: PrecioTvPlanRow[];
  categorias: string[];
};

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

function getPrecioEfectivo(
  plan: PrecioTvPlanRow
): number {
  return plan.precio_promocional > 0
    ? plan.precio_promocional
    : plan.precio_nominal;
}

export function TvComparador({
  planes,
  categorias,
}: Props) {

  const [categoria, setCategoria] =
    useState(categorias[0] ?? "");

  const filteredRows = useMemo(
    () =>
      planes.filter(
        (plan) =>
          plan.categoria_comparacion === categoria
      ),
    [planes, categoria]
  );

  const menorPrecio = filteredRows.length
    ? Math.min(
      ...filteredRows.map(getPrecioEfectivo)
    )
    : null;

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Comparador de planes de televisión
        </h2>

        <p className="chart-description">
          Compará precios, señales y beneficios
          de los planes disponibles según su
          categoría.
        </p>

        {/* FILTRO */}

        <div className="filter-group">

          <label
            htmlFor="tv-categoria"
            className="filter-label"
          >
            Categoría de comparación
          </label>

          <select
            id="tv-categoria"
            className="filter-select"
            value={categoria}
            onChange={(e) =>
              setCategoria(e.target.value)
            }
          >
            {categorias.map((cat) => (
              <option
                key={cat}
                value={cat}
              >
                {cat}
              </option>
            ))}
          </select>

        </div>

        {/* RESULTADOS */}

        <p className="chart-description">
          {filteredRows.length} planes disponibles
          en esta categoría.
        </p>

        {filteredRows.length === 0 ? (

          <div className="error-box">
            No hay planes disponibles para
            la categoría seleccionada.
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredRows.map((plan, index) => {

              const precioEfectivo =
                getPrecioEfectivo(plan);

              const esMejorPrecio =
                menorPrecio !== null &&
                precioEfectivo === menorPrecio;

              const tienePromocion =
                plan.precio_promocional > 0;

              return (
                <article
                  key={`${plan.prestador}-${plan.plan}-${plan.tipo_id}-${index}`}
                  className="chart-card comparison-card"
                >

                  {/* PRESTADOR */}

                  <div className="flex items-center justify-between gap-3 mb-4">

                    <h3 className="text-lg font-semibold">
                      {plan.prestador}
                    </h3>

                    {esMejorPrecio && (
                      <span className="badge-success">
                        Mejor precio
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
                        Precio nominal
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
                          Precio promocional
                        </p>

                        <p className="text-2xl font-bold text-green-700">
                          {dispCurrency(
                            plan.precio_promocional
                          )}
                        </p>
                      </div>

                    )}

                    {tienePromocion &&
                      formatOptionalValue(plan.descuento) !==
                      "No informado" && (
                        <div>
                          <span className="badge-success">
                            {formatOptionalValue(plan.descuento)} OFF
                          </span>
                        </div>
                      )}

                  </div>

                  {/* CARACTERÍSTICAS PRINCIPALES */}

                  <div className="space-y-3">
                    <div>
                      <strong>Señales incluidas</strong>

                      <p>
                        {plan.seniales_total != null
                          ? plan.seniales_total.toLocaleString("es-AR")
                          : formatOptionalValue(
                            plan.cantidad_seniales
                          )}
                      </p>
                    </div>
                  </div>

                  {/* DETALLES COMERCIALES */}

                  <ComparadorDetalles>
                    <div>
                      <strong>Señales HD</strong>

                      <p>
                        {formatOptionalValue(
                          plan.cantidad_seniales_hd
                        )}
                      </p>
                    </div>

                    {tienePromocion && (
                      <div>
                        <strong>Duración de la promoción</strong>

                        <p>
                          {formatOptionalValue(
                            plan.meses_promocion
                          )}
                        </p>
                      </div>
                    )}

                    <div>
                      <strong>Instalación</strong>

                      <p>
                        {formatOptionalValue(
                          plan.precio_instalacion
                        )}
                      </p>
                    </div>

                    <div>
                      <strong>Suscripción</strong>

                      <p>
                        {formatOptionalValue(
                          plan.precio_suscripcion
                        )}
                      </p>
                    </div>

                    {/* BENEFICIOS */}
                    {plan.beneficios_descripcion &&
                      !["null", "-"].includes(
                        plan.beneficios_descripcion
                          .trim()
                          .toLowerCase()
                      ) && (
                        <div className="border-t pt-4">
                          <strong>Beneficios incluidos</strong>

                          <p className="mt-2 text-sm">
                            {plan.beneficios_descripcion}
                          </p>
                        </div>
                      )}
                  </ComparadorDetalles>

                </article>
              );
            })}

          </div>

        )}

      </div>
    </section>
  );
}