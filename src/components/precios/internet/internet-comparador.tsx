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
      planes.filter(
        (r) =>
          r.categoria_comparacion ===
          categoria
      ),
    [planes, categoria]
  );

  const menorPrecio =
    filteredRows.length
      ? Math.min(
        ...filteredRows.map(
          (r) =>
            r.precio_promocional ||
            r.precio_nominal
        )
      )
      : 0;

  return (
    <section className="section-wrap">
      <div className="section-inner">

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {filteredRows.map((plan) => {

            const precioVisible =
              plan.precio_promocional ||
              plan.precio_nominal;

            return (
              <div
                key={`${plan.prestador}-${plan.plan}-${plan.velocidad_mbps}-${plan.velocidad_descripcion}`}
                className="chart-card comparison-card"
              >

                <div className="flex items-center justify-between mb-4">

                  <h3>
                    {plan.prestador}
                  </h3>

                  {precioVisible ===
                    menorPrecio && (

                      <span className="badge-success">
                        🏆 Mejor precio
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

                  <div>
                    <strong>
                      Precio nominal
                    </strong>
                    <br />
                    {
                      dispCurrency(
                        plan.precio_nominal
                      )
                    }
                  </div>

                  <div>
                    <strong>
                      Precio promocional
                    </strong>
                    <br />
                    {
                      dispCurrency(
                        precioVisible
                      )
                    }
                  </div>

                  <div>
                    <strong>
                      Descuento
                    </strong>
                    <br />
                    {plan.descuento}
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