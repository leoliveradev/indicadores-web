"use client";

import { useMemo, useState } from "react";

import type {
  PrecioInternetRow,
} from "@/lib/precios/types";

import { dispCurrency }
  from "@/lib/format";

type Props = {
  planes: PrecioInternetRow[];
};

export function InternetPlanes({
  planes,
}: Props) {

  const [prestador, setPrestador] =
    useState("Todos");

  const prestadores =
    useMemo(
      () =>
        [
          ...new Set(
            planes.map(
              (r) => r.Prestador
            )
          ),
        ].sort(),
      [planes]
    );

  const filteredRows =
    planes.filter(
      (row) =>
        prestador === "Todos" ||
        row.Prestador ===
          prestador
    );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Explorador de planes
        </h2>

        <div className="mb-4">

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

        <div className="table-wrap overflow-x-auto">

          <table className="data-table">

            <thead>
              <tr>
                <th>Prestador</th>
                <th>Plan</th>
                <th>Velocidad</th>
                <th>Nominal</th>
                <th>Promocional</th>
              </tr>
            </thead>

            <tbody>

              {filteredRows.map(
                (row) => (

                <tr
                  key={row.Id}
                >
                  <td>
                    {
                      row.Prestador
                    }
                  </td>

                  <td>
                    {
                      row[
                        "Nombre del Plan"
                      ]
                    }
                  </td>

                  <td>
                    {
                      row[
                        "Velocidad Bajada en Mbps"
                      ]
                    }
                  </td>

                  <td>
                    {
                      dispCurrency(
                        row[
                          "Abono Nominal"
                        ]
                      )
                    }
                  </td>

                  <td>
                    {
                      dispCurrency(
                        row[
                          "Abono Promocional"
                        ]
                      )
                    }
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