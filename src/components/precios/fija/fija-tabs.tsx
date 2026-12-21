"use client";

import { useState } from "react";

import type {
  PrecioFijaRow,
  PrecioFijaResumenRow,
  PrecioFijaPlanRow,
} from "@/lib/precios/types";

import {
  FijaResumen,
} from "./fija-resumen";

import {
  FijaComparador,
} from "./fija-comparador";

import {
  FijaPrestadores,
} from "./fija-prestadores";

import {
  FijaPlanes,
} from "./fija-planes";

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
  planes: PrecioFijaRow[];

  resumen: PrecioFijaResumenRow[];

  comparador: PrecioFijaPlanRow[];
};

export function FijaTabs({
  planes,
  resumen,
  comparador,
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
          <FijaResumen
            resumen={resumen}
          />
        )}

        {active === "comparador" && (
          <FijaComparador
            planes={comparador}
          />
        )}

        {active === "prestadores" && (
          <FijaPrestadores
            resumen={resumen}
          />
        )}

        {active === "planes" && (
          <FijaPlanes
            planes={planes}
          />
        )}

      </div>
    </section>
  );
}