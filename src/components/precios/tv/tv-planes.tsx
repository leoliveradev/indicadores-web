"use client";

import { useMemo, useState } from "react";

import type {
  PrecioTvRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  planes: PrecioTvRow[];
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

  return value > 0
    ? dispCurrency(value)
    : "-";
}

export function TvPlanes({
  planes,
}: Props) {

  const [prestador, setPrestador] =
    useState("Todos");

  const [tipo, setTipo] =
    useState("Todos");

  // Prestadores disponibles

  const prestadores = useMemo(
    () =>
      [
        ...new Set(
          planes.map(
            (row) => row.Prestador
          )
        ),
      ].sort(),
    [planes]
  );

  // Tipos disponibles

  const tipos = useMemo(
    () =>
      [
        ...new Set(
          planes
            .map((row) => row.Tipo)
            .filter(
              (value): value is string =>
                typeof value === "string" &&
                value.trim() !== "" &&
                value.toLowerCase() !== "null"
            )
        ),
      ].sort(),
    [planes]
  );

  // Filtrado combinado

  const filteredRows = useMemo(
    () =>
      planes.filter(
        (row) =>
          (
            prestador === "Todos" ||
            row.Prestador === prestador
          ) &&
          (
            tipo === "Todos" ||
            row.Tipo === tipo
          )
      ),
    [planes, prestador, tipo]
  );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Explorador de planes de televisión
        </h2>

        <p className="chart-description">
          Consultá los planes relevados,
          sus características y precios comerciales.
        </p>

        {/* FILTROS */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

          <div>

            <label
              htmlFor="tv-prestador"
              className="filter-label"
            >
              Prestador
            </label>

            <select
              id="tv-prestador"
              className="filter-select w-full"
              value={prestador}
              onChange={(e) =>
                setPrestador(e.target.value)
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

            <label
              htmlFor="tv-tipo"
              className="filter-label"
            >
              Tipo de servicio
            </label>

            <select
              id="tv-tipo"
              className="filter-select w-full"
              value={tipo}
              onChange={(e) =>
                setTipo(e.target.value)
              }
            >
              <option value="Todos">
                Todos
              </option>

              {tipos.map((t) => (
                <option
                  key={t}
                  value={t}
                >
                  {t}
                </option>
              ))}

            </select>

          </div>

        </div>

        {/* RESULTADOS */}

        <p className="chart-description">
          {filteredRows.length} planes encontrados
        </p>

        {/* TABLA */}

        <div className="table-wrap overflow-x-auto">

          <table className="data-table">

            <thead>
              <tr>
                <th>Prestador</th>
                <th>Plan</th>
                <th>Tipo</th>
                <th>Señales</th>
                <th>Nominal</th>
                <th>Promocional</th>
                <th>Descuento</th>
              </tr>
            </thead>

            <tbody>

              {filteredRows.map((row) => (

                <tr
                  key={`${row.import_id}-${row.Id}`}
                >

                  <td>
                    {row.Prestador}
                  </td>

                  <td>
                    {row["Nombre del Plan"]}
                  </td>

                  <td>
                    {formatOptionalValue(
                      row.Tipo
                    )}
                  </td>

                  <td>
                    {formatOptionalValue(
                      row["Cantidad de Señales"]
                    )}
                  </td>

                  <td>
                    {dispCurrency(
                      row["Abono Nominal"]
                    )}
                  </td>

                  <td>
                    {formatOptionalPrice(
                      row["Abono Promocional"]
                    )}
                  </td>

                  <td>
                    {formatOptionalValue(
                      row.Descuento
                    )}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {filteredRows.length === 0 && (
          <div className="error-box mt-4">
            No se encontraron planes para
            los filtros seleccionados.
          </div>
        )}

      </div>
    </section>
  );
}