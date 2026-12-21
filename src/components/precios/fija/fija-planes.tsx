"use client";

import { useMemo, useState } from "react";

import type {
  PrecioFijaRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

type Props = {
  planes: PrecioFijaRow[];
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

  return dispCurrency(value);
}

export function FijaPlanes({
  planes,
}: Props) {

  const [prestador, setPrestador] =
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

  // Filtrado por prestador

  const filteredRows = useMemo(
    () =>
      planes.filter(
        (row) =>
          prestador === "Todos" ||
          row.Prestador === prestador
      ),
    [planes, prestador]
  );

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Explorador de planes de telefonía fija
        </h2>

        <p className="chart-description">
          Consultá los planes relevados,
          sus precios, minutos incluidos
          y condiciones comerciales.
        </p>

        {/* FILTROS */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

          <div>
            <label
              htmlFor="fija-prestador"
              className="filter-label"
            >
              Prestador
            </label>

            <select
              id="fija-prestador"
              className="filter-select w-full"
              value={prestador}
              onChange={(e) =>
                setPrestador(e.target.value)
              }
            >
              <option value="Todos">
                Todos los prestadores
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
                <th>Abono nominal</th>
                <th>Promocional</th>
                <th>Descuento</th>
                <th>Promoción</th>
                <th>Minutos a fijos</th>
                <th>Minutos a celulares</th>
                <th>Minuto adicional celular</th>
                <th>Instalación</th>
              </tr>
            </thead>

            <tbody>

              {filteredRows.map((row) => {

                const instalacion =
                  row["Precio Instalación Condición"]
                    ?.toLowerCase()
                    .includes("bonificado")
                    ? "Bonificada"
                    : row["Precio Instalación Importe"] !== null
                      ? formatOptionalPrice(
                          row["Precio Instalación Importe"]
                        )
                      : formatOptionalValue(
                          row["Precio Instalación línea"]
                        );

                return (
                  <tr
                    key={`${row.import_id}-${row.Prestador}`}
                  >

                    <td>
                      {row.Prestador}
                    </td>

                    <td>
                      {row["Nombre del Plan"]}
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
                      {row.Descuento !== null
                        ? `${row.Descuento}%`
                        : "No informado"}
                    </td>

                    <td>
                      {row["Meses de Descuento"] !== null
                        ? `${row["Meses de Descuento"]} meses`
                        : "No informado"}
                    </td>

                    <td>
                      {formatOptionalValue(
                        row["Minutos Incluidos a telefonos fijos"]
                      )}
                    </td>

                    <td>
                      {formatOptionalValue(
                        row["Minutos Incluidos a celulares"]
                      )}
                    </td>

                    <td>
                      {formatOptionalPrice(
                        row["Precio Minuto a Celular Otras Empresas"]
                      )}
                    </td>

                    <td>
                      {instalacion}
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

        {/* SIN RESULTADOS */}

        {filteredRows.length === 0 && (
          <div className="error-box mt-4">
            No se encontraron planes para
            el prestador seleccionado.
          </div>
        )}

      </div>
    </section>
  );
}