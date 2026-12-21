"use client";

import { useMemo, useState } from "react";
import type { PrecioTriplePlayRow } from "@/lib/precios/types";
import { dispCurrency } from "@/lib/format";

type Props = { planes: PrecioTriplePlayRow[] };

const mostrar = (value: string | number | null | undefined) => {
  if (value == null) return "No informado";
  const s = String(value).trim();
  return !s || ["null", "-", "no especificado"].includes(s.toLowerCase())
    ? "No informado" : s;
};

export function TriplePlayPlanes({ planes }: Props) {
  const [prestador, setPrestador] = useState("Todos");
  const [categoria, setCategoria] = useState("Todas");
  const prestadores = useMemo(
    () => [...new Set(planes.map((p) => p.Prestador))].sort(), [planes]
  );
  const categorias = useMemo(
    () => [...new Set(planes.map((p) => p["Categoria Comparacion"]).filter(Boolean))]
      .sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10)), [planes]
  );
  const resultados = useMemo(() => planes.filter((p) =>
    (prestador === "Todos" || p.Prestador === prestador) &&
    (categoria === "Todas" || p["Categoria Comparacion"] === categoria)
  ), [planes, prestador, categoria]);

  return (
    <section className="section-wrap">
      <div className="section-inner">
        <h2 className="section-heading">Explorador de paquetes</h2>
        <p className="chart-description">Listado de planes y condiciones relevadas.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="filter-label" htmlFor="triple-prestador">Prestador</label>
            <select id="triple-prestador" className="filter-select w-full" value={prestador}
              onChange={(e) => setPrestador(e.target.value)}>
              <option value="Todos">Todos</option>
              {prestadores.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="filter-label" htmlFor="triple-segmento">Categoría</label>
            <select id="triple-segmento" className="filter-select w-full" value={categoria}
              onChange={(e) => setCategoria(e.target.value)}>
              <option value="Todas">Todas</option>
              {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <p className="chart-description">{resultados.length} paquetes encontrados</p>
        <div className="table-wrap overflow-x-auto" style={{ maxWidth: "100%" }}>
          <table className="data-table">
            <thead><tr>
              <th>Prestador</th><th>Plan</th><th>Alcance</th><th>Categoría</th>
              <th>Bajada / subida</th><th>Señales</th><th>Nominal</th>
              <th>Promocional</th><th>Descuento</th><th>Promoción</th><th>Instalación</th>
            </tr></thead>
            <tbody>
              {resultados.map((p, index) => (
                <tr key={`${p.import_id}-${p.Prestador}-${p.Plan}-${index}`}>
                  <td>{p.Prestador}</td>
                  <td>{p.Plan}</td>
                  <td>{mostrar(p.Alcance)}</td>
                  <td>{mostrar(p["Categoria Comparacion"])}</td>
                  <td>{p["Velocidad Bajada Mbps"]} / {p["Velocidad Subida Mbps"]} Mbps</td>
                  <td>{mostrar(p["Cantidad de Señales"])}</td>
                  <td>{dispCurrency(p["Abono Nominal Conjunto"])}</td>
                  <td>{p["Abono Promocional Conjunto"] != null && p["Abono Promocional Conjunto"]! > 0
                    ? dispCurrency(p["Abono Promocional Conjunto"]!) : "No informado"}</td>
                  <td>{p["Descuento Porcentaje"] != null ? `${p["Descuento Porcentaje"]}%` : "No informado"}</td>
                  <td>{mostrar(p["Meses de descuento"])}</td>
                  <td>{p["Instalacion Bonificada"] ? "Bonificada" : mostrar(p["Precio de instalación"])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!resultados.length && <div className="error-box mt-4">No hay paquetes para los filtros seleccionados.</div>}
      </div>
    </section>
  );
}
