"use client";

import { useMemo, useState } from "react";

import type {
  PrecioTriplePlayPlanRow,
} from "@/lib/precios/types";

import { dispCurrency } from "@/lib/format";

import { ComparadorDetalles } from
  "@/components/precios/shared/comparador-detalles";

type Props = {
  planes: PrecioTriplePlayPlanRow[];
  categorias: string[];
};

const texto = (
  value: string | number | null | undefined
): string => {
  if (value == null) return "No informado";

  const result = String(value).trim();

  return !result ||
    ["null", "-", "no especificado"].includes(
      result.toLowerCase()
    )
    ? "No informado"
    : result;
};

const precioMensual = (
  plan: PrecioTriplePlayPlanRow
): number =>
  plan.precio_promocional != null &&
    plan.precio_promocional > 0
    ? plan.precio_promocional
    : plan.precio_nominal;

export function TriplePlayComparador({
  planes,
  categorias,
}: Props) {
  const opciones = useMemo(
    () =>
      [...new Set(categorias)].sort((a, b) => {
        const x = Number.parseInt(a, 10);
        const y = Number.parseInt(b, 10);

        return Number.isFinite(x) &&
          Number.isFinite(y)
          ? x - y
          : a.localeCompare(b, "es-AR");
      }),
    [categorias]
  );

  const [seleccion, setSeleccion] = useState("");

  const categoria = opciones.includes(seleccion)
    ? seleccion
    : (opciones[0] ?? "");

  const resultados = useMemo(
    () =>
      planes
        .filter(
          (p) =>
            p.categoria_comparacion === categoria
        )
        .sort(
          (a, b) =>
            precioMensual(a) - precioMensual(b)
        ),
    [planes, categoria]
  );

  const menor = resultados.length
    ? Math.min(...resultados.map(precioMensual))
    : null;

  return (
    <section className="section-wrap">
      <div className="section-inner section-inner-comparador">
        <h2 className="section-heading">
          Comparador de paquetes
        </h2>

        <p className="chart-description">
          Compará abonos, velocidades de Internet,
          televisión, telefonía y condiciones
          comerciales. Los paquetes de una misma
          categoría pueden incluir prestaciones
          diferentes.
        </p>

        {/* FILTRO */}

        <div className="filter-group">
          <label
            className="filter-label"
            htmlFor="triple-categoria"
          >
            Categoría de comparación
          </label>

          <select
            id="triple-categoria"
            className="filter-select"
            value={categoria}
            onChange={(e) =>
              setSeleccion(e.target.value)
            }
            disabled={!opciones.length}
          >
            {!opciones.length && (
              <option value="">
                Sin categorías
              </option>
            )}

            {opciones.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* RESULTADOS */}

        <p className="chart-description">
          {resultados.length} paquetes encontrados
        </p>

        {!resultados.length ? (
          <div className="error-box">
            No hay paquetes disponibles en esta
            categoría.
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-4
              2xl:grid-cols-4
              gap-5
              items-start
              [&>.comparison-card]:mb-0
            "
          >
            {resultados.map((plan, index) => {
              const efectivo = precioMensual(plan);

              const promocion =
                plan.precio_promocional != null &&
                plan.precio_promocional > 0;

              const mejorPrecio =
                menor !== null &&
                efectivo === menor;

              return (
                <article
                  key={`${plan.prestador}-${plan.plan}-${plan.fecha}-${index}`}
                  className="chart-card comparison-card"
                >
                  {/* PRESTADOR */}

                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h3 className="text-lg font-semibold">
                      {plan.prestador}
                    </h3>

                    {mejorPrecio && (
                      <span className="badge-success">
                        Menor precio
                      </span>
                    )}
                  </div>

                  {/* PLAN */}

                  <div className="mb-5 xl:min-h-[100]">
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

                    {promocion && (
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

                    {promocion &&
                      plan.descuento_porcentaje != null &&
                      plan.descuento_porcentaje > 0 && (
                        <div>
                          <span className="badge-success">
                            {plan.descuento_porcentaje}%
                            OFF
                          </span>
                        </div>
                      )}
                  </div>

                  {/* CARACTERÍSTICAS PRINCIPALES */}

                  <div className="space-y-3">
                    <div>
                      <strong>
                        Velocidad de Internet
                      </strong>

                      <p>
                        {texto(
                          plan.velocidad_bajada_mbps
                        )}{" "}
                        Mbps de bajada
                      </p>
                    </div>

                    <div>
                      <strong>
                        Señales de televisión
                      </strong>

                      <p>
                        {texto(
                          plan.cantidad_seniales
                        )}
                      </p>
                    </div>
                  </div>

                  {/* DETALLES EXPANDIBLES */}

                  <ComparadorDetalles>
                    {/* INFORMACIÓN GENERAL */}

                    <div>
                      <h4 className="font-semibold mb-3">
                        Información del paquete
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <strong>Alcance</strong>

                          <p>
                            {texto(plan.alcance)}
                          </p>
                        </div>

                        {promocion && (
                          <div>
                            <strong>
                              Vigencia de la promoción
                            </strong>

                            <p>
                              {texto(
                                plan.meses_promocion
                              )}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* INTERNET */}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">
                        Internet
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <strong>
                            Velocidad de bajada
                          </strong>

                          <p>
                            {texto(
                              plan.velocidad_bajada_mbps
                            )}{" "}
                            Mbps
                          </p>
                        </div>

                        <div>
                          <strong>
                            Velocidad de subida
                          </strong>

                          <p>
                            {texto(
                              plan.velocidad_subida_mbps
                            )}{" "}
                            Mbps
                          </p>
                        </div>

                        <div>
                          <strong>
                            Cuota de transferencia
                          </strong>

                          <p>
                            {texto(
                              plan.cuota_transferencia
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* TELEVISIÓN */}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">
                        Televisión
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <strong>
                            Tipo de plan
                          </strong>

                          <p>
                            {texto(plan.tipo_plan)}
                          </p>
                        </div>

                        <div>
                          <strong>
                            Señales incluidas
                          </strong>

                          <p>
                            {texto(
                              plan.cantidad_seniales
                            )}
                          </p>
                        </div>

                        <div>
                          <strong>
                            Señales HD
                          </strong>

                          <p>
                            {texto(
                              plan.cantidad_seniales_hd
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* TELEFONÍA */}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">
                        Telefonía
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <strong>
                            Minutos a teléfonos fijos
                          </strong>

                          <p>
                            {texto(
                              plan.minutos_fijos
                            )}
                          </p>
                        </div>

                        <div>
                          <strong>
                            Minutos a celulares
                          </strong>

                          <p>
                            {texto(
                              plan.minutos_celulares
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* CONDICIONES COMERCIALES */}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">
                        Condiciones comerciales
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <strong>
                            Instalación
                          </strong>

                          <p>
                            {plan.instalacion_bonificada
                              ? "Bonificada"
                              : texto(
                                plan.precio_instalacion
                              )}
                          </p>
                        </div>

                        <div>
                          <strong>
                            Decodificador
                          </strong>

                          <p>
                            {texto(
                              plan.precio_decodificador
                            )}
                          </p>
                        </div>

                        <div>
                          <strong>
                            Módem
                          </strong>

                          <p>
                            {texto(
                              plan.precio_modem
                            )}
                          </p>
                        </div>

                        {texto(
                          plan.condiciones_promocion
                        ) !== "No informado" && (
                            <div>
                              <strong>
                                Condiciones de promoción
                              </strong>

                              <p className="text-sm mt-2">
                                {
                                  plan.condiciones_promocion
                                }
                              </p>
                            </div>
                          )}
                      </div>
                    </div>
                  </ComparadorDetalles>
                </article>
              );
            })}
          </div>
        )}

        {/* ACLARACIÓN METODOLÓGICA */}

        <p className="chart-description mt-6">
          El distintivo identifica el menor abono
          mensual publicado en la categoría,
          considerando el precio promocional cuando
          existe. No incluye instalación, equipamiento
          ni el costo posterior a la promoción.
          La categoría no garantiza prestaciones
          equivalentes.
        </p>
      </div>
    </section>
  );
}