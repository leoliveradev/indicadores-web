"use client";

import { useState } from "react";

import type {
  PrecioTriplePlayRow,
  PrecioTriplePlayResumenRow,
  PrecioTriplePlayPlanRow,
} from "@/lib/precios/types";

import {
  TriplePlayResumen,
} from "./triple-play-resumen";

import {
  TriplePlayComparador,
} from "./triple-play-comparador";

import {
  TriplePlayPrestadores,
} from "./triple-play-prestadores";

import {
  TriplePlayPlanes,
} from "./triple-play-planes";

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
  planes: PrecioTriplePlayRow[];

  resumen: PrecioTriplePlayResumenRow[];

  comparador: PrecioTriplePlayPlanRow[];

  categorias: string[];
};

export function TriplePlayTabs({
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
                aria-pressed={active === tab.key}
              >
                {tab.label}
              </button>
            ))}

          </div>
        </div>

        {/* CONTENIDO DINÁMICO */}

        {active === "resumen" && (
          <TriplePlayResumen
            resumen={resumen}
          />
        )}

        {active === "comparador" && (
          <TriplePlayComparador
            planes={comparador}
            categorias={categorias}
          />
        )}

        {active === "prestadores" && (
          <TriplePlayPrestadores
            resumen={resumen}
          />
        )}

        {active === "planes" && (
          <TriplePlayPlanes
            planes={planes}
          />
        )}

      </div>
    </section>
  );
}