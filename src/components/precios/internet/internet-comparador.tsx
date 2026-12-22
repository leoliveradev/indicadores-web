"use client";

import { useMemo, useState } from "react";

import type {
  PrecioInternetPlanRow,
} from "@/lib/precios/types";

import { dispCurrency }
  from "@/lib/format";

type Props = {
  planes: PrecioInternetPlanRow[];
  categorias: string[];
};

function getPrecioEfectivo(
  plan: PrecioInternetPlanRow
): number {
  return plan.precio_promocional > 0
    ? plan.precio_promocional
    : plan.precio_nominal;
}

export function InternetComparador({
  planes,
  categorias,
}: Props) {

  const [categoria, setCategoria] =
    useState(
      categorias[0] ?? ""
    );

  const filteredRows = useMemo(
    () =>
      planes
        .filter(
          (r) =>
            r.categoria_comparacion === categoria
        )
        .sort(
          (a, b) =>
            getPrecioEfectivo(a) -
            getPrecioEfectivo(b)
        ),
    [planes, categoria]
  );

  const menorPrecio = filteredRows.length
    ? getPrecioEfectivo(filteredRows[0])
    : null;

  return (
    <section className="section-wrap">
      <div className="section-inner section-inner-comparador">

        <h2 className="section-heading">
          Comparador de planes
        </h2>

        <div className="mb-6">

          <label className="filter-label">
            Velocidad / categoría
          </label>

          <select
            className="filter-select"
            value={categoria}
            onChange={(e) =>
              setCategoria(
                e.target.value
              )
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

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-5
            items-start
            [&>.comparison-card]:mb-0
          "
        >

          {filteredRows.map((plan) => {

            const precioVisible = getPrecioEfectivo(plan);

            const tienePromocion =
              plan.precio_promocional > 0;

            return (
              <div
                key={`${plan.prestador}-${plan.plan}-${plan.velocidad_mbps}-${plan.velocidad_descripcion}`}
                className="chart-card comparison-card"
              >

                <div className="flex items-center justify-between mb-4">

                  <h3>
                    {plan.prestador}
                  </h3>

                  {menorPrecio !== null &&
                    precioVisible === menorPrecio && (
                      <span className="badge-success">
                        Mejor precio
                      </span>
                    )}

                </div>

                <div className="space-y-3">

                  <div>
                    <strong>Plan</strong>
                    <br />
                    {plan.plan}
                  </div>

                  <div>
                    <strong>
                      Velocidad
                    </strong>
                    <br />
                    {
                      plan.velocidad_descripcion
                    }
                  </div>

                  {/* PRECIOS */}

                  <div>
                    <p className="text-sm text-secondary">
                      Precio nominal
                    </p>

                    <p className="font-semibold">
                      {dispCurrency(plan.precio_nominal)}
                    </p>
                  </div>

                  {tienePromocion && (
                    <div>
                      <p className="text-sm text-secondary">
                        Precio promocional
                      </p>

                      <p className="text-2xl font-bold text-green-700">
                        {dispCurrency(plan.precio_promocional)}
                      </p>
                    </div>
                  )}

                  {tienePromocion &&
                    plan.descuento &&
                    !["null", "-", "no informado"].includes(
                      plan.descuento.trim().toLowerCase()
                    ) && (
                      <div>
                        <span className="badge-success">
                          {plan.descuento}
                        </span>
                      </div>
                    )}

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}