"use client";

import { useState } from "react";

import type {
  PrecioTvRow,
  PrecioTvResumenRow,
  PrecioTvPlanRow,
} from "@/lib/precios/types";

import {
  TvResumen,
} from "./tv-resumen";

import {
  TvComparador,
} from "./tv-comparador";

import {
  TvPrestadores,
} from "./tv-prestadores";

import {
  TvPlanes,
} from "./tv-planes";

type TabKey =
  | "resumen"
  | "comparador"
  | "prestadores"
  | "planes";

const TABS: {
  key: TabKey;
  label: string;
}[] = [
  {
    key: "resumen",
    label: "Resumen",
  },
  {
    key: "comparador",
    label: "Comparador",
  },
  {
    key: "prestadores",
    label: "Prestadores",
  },
  {
    key: "planes",
    label: "Planes",
  },
];

type Props = {
  planes: PrecioTvRow[];

  resumen: PrecioTvResumenRow[];

  comparador: PrecioTvPlanRow[];

  categorias: string[];
};

export function TvTabs({
  planes,
  resumen,
  comparador,
  categorias,
}: Props) {
  const [active, setActive] =
    useState<TabKey>("resumen");

  return (
    <section className="section-wrap">
      <div className="section-inner">

        {/* NAVEGACIÓN */}

        <div className="tab-bar overflow-x-auto">
          <div className="flex gap-2 min-w-max pb-2">

            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`tab-btn ${
                  active === tab.key
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActive(tab.key)
                }
                aria-pressed={
                  active === tab.key
                }
              >
                {tab.label}
              </button>
            ))}

          </div>
        </div>

        {/* CONTENIDO */}

        {active === "resumen" && (
          <TvResumen
            resumen={resumen}
          />
        )}

        {active === "comparador" && (
          <TvComparador
            planes={comparador}
            categorias={categorias}
          />
        )}

        {active === "prestadores" && (
          <TvPrestadores
            resumen={resumen}
          />
        )}

        {active === "planes" && (
          <TvPlanes
            planes={planes}
          />
        )}

      </div>
    </section>
  );
}