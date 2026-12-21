"use client";

import { useMemo, useState } from "react";
import type { PrecioTriplePlayPlanRow } from "@/lib/precios/types";
import { dispCurrency } from "@/lib/format";

type Props = {
  planes: PrecioTriplePlayPlanRow[];
  categorias: string[];
};

const texto = (value: string | number | null | undefined) => {
  if (value == null) return "No informado";
  const result = String(value).trim();
  return !result || ["null", "-", "no especificado"].includes(result.toLowerCase())
    ? "No informado"
    : result;
};

const precioMensual = (plan: PrecioTriplePlayPlanRow) =>
  plan.precio_promocional != null && plan.precio_promocional > 0
    ? plan.precio_promocional
    : plan.precio_nominal;

export function TriplePlayComparador({ planes, categorias }: Props) {
  const opciones = useMemo(
    () => [...new Set(categorias)].sort((a, b) => {
      const x = Number.parseInt(a, 10);
      const y = Number.parseInt(b, 10);
      return Number.isFinite(x) && Number.isFinite(y)
        ? x - y
        : a.localeCompare(b, "es-AR");
    }),
    [categorias]
  );
  const [seleccion, setSeleccion] = useState("");
  const categoria = opciones.includes(seleccion) ? seleccion : (opciones[0] ?? "");

  const resultados = useMemo(
    () => planes.filter((p) => p.categoria_comparacion === categoria)
      .sort((a, b) => precioMensual(a) - precioMensual(b)),
    [planes, categoria]
  );
  const menor = resultados.length ? Math.min(...resultados.map(precioMensual)) : null;

  return (
    <section className="section-wrap">
      <div className="section-inner">
        <h2 className="section-heading">Comparador de paquetes</h2>
        <p className="chart-description">
          Compará abonos, velocidades reales, televisión, telefonía y condiciones comerciales.
          Los paquetes de una misma categoría pueden incluir prestaciones diferentes.
        </p>

        <div className="filter-group">
          <label className="filter-label" htmlFor="triple-categoria">Categoría de comparación</label>
          <select id="triple-categoria" className="filter-select" value={categoria}
            onChange={(e) => setSeleccion(e.target.value)} disabled={!opciones.length}>
            {!opciones.length && <option value="">Sin categorías</option>}
            {opciones.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <p className="chart-description">{resultados.length} paquetes encontrados</p>
        {!resultados.length ? (
          <div className="error-box">No hay paquetes disponibles en esta categoría.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {resultados.map((plan, index) => {
              const efectivo = precioMensual(plan);
              const promocion = plan.precio_promocional != null && plan.precio_promocional > 0;
              return (
                <article key={`${plan.prestador}-${plan.plan}-${plan.fecha}-${index}`}
                  className="chart-card comparison-card">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h3 className="text-lg font-semibold">{plan.prestador}</h3>
                    {menor !== null && efectivo === menor && (
                      <span className="badge-success">Menor abono publicado</span>
                    )}
                  </div>
                  <h4 className="font-semibold mb-2">{plan.plan}</h4>
                  <p className="text-sm mb-4">Alcance: {texto(plan.alcance)}</p>
                  <div className="space-y-3">
                    <div><strong>Abono nominal</strong><p>{dispCurrency(plan.precio_nominal)}</p></div>
                    <div><strong>Abono promocional</strong>
                      <p className={promocion ? "text-2xl font-bold" : ""}>
                        {promocion ? dispCurrency(plan.precio_promocional!) : "No informado"}
                      </p>
                    </div>
                    {promocion && plan.descuento_porcentaje != null && (
                      <span className="badge-success">{plan.descuento_porcentaje}% OFF</span>
                    )}
                    <div><strong>Vigencia de la promoción</strong><p>{texto(plan.meses_promocion)}</p></div>
                  </div>
                  <div className="mt-5 pt-4 border-t space-y-3">
                    <h4 className="font-semibold">Internet</h4>
                    <div><strong>Bajada / subida</strong><p>{plan.velocidad_bajada_mbps} / {plan.velocidad_subida_mbps} Mbps</p></div>
                    <div><strong>Cuota de datos</strong><p>{texto(plan.cuota_transferencia)}</p></div>
                  </div>
                  <div className="mt-5 pt-4 border-t space-y-3">
                    <h4 className="font-semibold">Televisión</h4>
                    <div><strong>Tipo de plan</strong><p>{texto(plan.tipo_plan)}</p></div>
                    <div><strong>Señales / HD</strong><p>{texto(plan.cantidad_seniales)} / {texto(plan.cantidad_seniales_hd)}</p></div>
                  </div>
                  <div className="mt-5 pt-4 border-t space-y-3">
                    <h4 className="font-semibold">Telefonía</h4>
                    <div><strong>Minutos a fijos</strong><p>{texto(plan.minutos_fijos)}</p></div>
                    <div><strong>Minutos a celulares</strong><p>{texto(plan.minutos_celulares)}</p></div>
                  </div>
                  <div className="mt-5 pt-4 border-t space-y-3">
                    <h4 className="font-semibold">Condiciones comerciales</h4>
                    <div><strong>Instalación</strong><p>{plan.instalacion_bonificada ? "Bonificada" : texto(plan.precio_instalacion)}</p></div>
                    <div><strong>Decodificador</strong><p>{texto(plan.precio_decodificador)}</p></div>
                    <div><strong>Módem</strong><p>{texto(plan.precio_modem)}</p></div>
                    <div><strong>Condiciones</strong><p>{texto(plan.condiciones_promocion)}</p></div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <p className="chart-description mt-6">
          El distintivo identifica el menor abono mensual publicado en la categoría, considerando
          el precio promocional cuando existe. No incluye instalación, equipamiento ni el costo
          posterior a la promoción. La categoría no garantiza prestaciones equivalentes.
        </p>
      </div>
    </section>
  );
}
