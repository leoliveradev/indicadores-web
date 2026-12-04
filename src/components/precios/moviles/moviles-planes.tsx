"use client";

import { useMemo, useState } from "react";

import type {
  PrecioMovilPlanRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  planes: PrecioMovilPlanRow[];
};

export function MovilesPlanes({
  planes,
}: Props) {

  const [prestador, setPrestador] =
    useState("Todos");

  const [modalidad, setModalidad] =
    useState("Todas");

  const prestadores = useMemo(
    () =>
      [
        ...new Set(
          planes.map(
            (r) => r.prestador
          )
        ),
      ].sort(),
    [planes]
  );

  const modalidades = useMemo(
    () =>
      [
        ...new Set(
          planes.map(
            (r) => r.modalidad
          )
        ),
      ].sort(),
    [planes]
  );

  const filteredRows = planes.filter(
    (row) =>
      (prestador === "Todos" ||
        row.prestador === prestador) &&
      (modalidad === "Todas" ||
        row.modalidad === modalidad)
  );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Explorador de planes
        </h2>

        <div className="filters-grid">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="filter-label">
                Prestador
              </label>

              <select
                className="filter-select"
                value={prestador}
                onChange={(e) =>
                  setPrestador(
                    e.target.value
                  )
                }
              >
                <option value="Todos">
                  Todos
                </option>

                {prestadores.map((p) => (
                  <option
                    key={p}
                    value={p}
                  >
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="filter-label">
                Modalidad
              </label>

              <select
                className="filter-select"
                value={modalidad}
                onChange={(e) =>
                  setModalidad(
                    e.target.value
                  )
                }
              >
                <option value="Todas">
                  Todas
                </option>

                {modalidades.map((m) => (
                  <option
                    key={m}
                    value={m}
                  >
                    {m}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        <div className="table-wrap overflow-x-auto">

          <table className="data-table">

            <thead>
              <tr>
                <th>Prestador</th>
                <th>Modalidad</th>
                <th>Plan</th>
                <th>Datos incluidos</th>
                <th>Abono nominal</th>
                <th>Promocional</th>
              </tr>
            </thead>

            <tbody>

              {filteredRows.map((row) => (
                <tr
                  key={`${row.prestador}-${row.plan}`}
                >
                  <td>{row.prestador}</td>

                  <td>{row.modalidad}</td>

                  <td>{row.plan}</td>

                  <td>{row.datos_incluidos}</td>

                  <td>
                    {dispCurrency(row.abono_nominal)}
                  </td>

                  <td>
                    {row.abono_promocional > 0
                      ? dispCurrency(row.abono_promocional)
                      : "-"}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </section>
  );
}