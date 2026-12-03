"use client";

import { useState } from "react";

import type {
  PrecioMovilPlanRow,
} from "@/lib/precios/types";

import {
  PLAN_SIZES,
} from "@/lib/precios/filters";

import { dispCurrency }
  from "@/lib/format";
import { getSegmentoDatos } from "@/lib/precios/comparador";
import { KPISection } from "@/components/home/kpi-section";

type Props = {
  planes: PrecioMovilPlanRow[];
};

export function MovilesComparador({
  planes,
}: Props) {

  const [capacity, setCapacity] =
    useState("50 GB");

  const rows = planes.filter(
    (plan) =>
      getSegmentoDatos(plan) === capacity
  );

  const menorPrecio =
    Math.min(
      ...rows.map(
        r => r.abono_nominal
      )
    );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Comparador de planes
        </h2>

        <div className="mb-6">
          <label className="filter-label">
            Capacidad
          </label>

          <select
            className="filter-select"
            value={capacity}
            onChange={(e) =>
              setCapacity(
                e.target.value
              )
            }
          >
            {PLAN_SIZES.map((size) => (
              <option
                key={size}
                value={size}
              >
                {size}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {rows.map((plan) => {

            const gb =
              Number(
                plan.datos_incluidos
                  .replace("GB", "")
                  .trim()
              );

            const costoPorGb =
              gb > 0
                ? plan.abono_nominal / gb
                : 0;

            const descuento =
              plan.abono_promocional > 0
                ? (
                  (plan.abono_nominal -
                    plan.abono_promocional) /
                  plan.abono_nominal
                ) * 100
                : 0;

            return (
              <div
                key={`${plan.prestador}-${plan.plan}`}
                className="chart-card comparison-card"
              >

                <div className="flex items-center justify-between mb-4">

                  <h3 className="text-lg font-semibold">
                    {plan.prestador}
                  </h3>

                  {plan.abono_nominal === menorPrecio && (
                    <span className="badge-success">
                      Mejor precio
                    </span>
                  )}

                </div>

                <div className="space-y-3 mt-4">

                  <div>
                    <strong>Plan</strong>
                    <br />
                    {plan.plan}
                  </div>

                  <div>
                    <strong>Nominal</strong>
                    <br />
                    {
                      dispCurrency(plan.abono_nominal)
                    }
                  </div>

                  <div>
                    <strong>
                      Promocional
                    </strong>
                    <br />
                    {
                      plan.abono_promocional > 0
                        ? dispCurrency(plan.abono_promocional)
                        : "-"
                    }
                  </div>

                  <div>
                    <strong>
                      Descuento
                    </strong>
                    <br />
                    {
                      descuento > 0
                        ? `${descuento.toFixed(
                          0
                        )}%`
                        : "-"
                    }
                  </div>

                  <div>
                    <strong>
                      Costo por GB
                    </strong>
                    <br />
                    {
                      dispCurrency(costoPorGb)
                    }
                  </div>

                </div>

              </div>
        );
          })}

      </div>

    </div>
    </section >
  );
}