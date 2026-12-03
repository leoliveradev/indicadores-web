"use client";

import { useState } from "react";

import type {
  PrecioMovilRow,
  PrecioMovilResumenRow,
  PrecioMovilPlanRow,
} from "@/lib/precios/types";

import {
  MovilesResumen,
} from "./moviles-resumen";

import {
  MovilesPlanes,
} from "./moviles-planes";

import {
  MovilesComparador,
} from "./moviles-comparador";

import {
  MovilesPrestadores,
} from "./moviles-prestadores";

type TabKey =
  | "resumen"
  | "planes"
  | "comparador"
  | "prestadores";

const TABS: {
  key: TabKey;
  label: string;
}[] = [
  {
    key: "resumen",
    label: "Resumen",
  },
  {
    key: "planes",
    label: "Planes",
  },
  {
    key: "comparador",
    label: "Comparador",
  },
  {
    key: "prestadores",
    label: "Prestadores",
  },
];

type Props = {
  resumen: PrecioMovilResumenRow[];
  planes: PrecioMovilRow[];
  comparador: PrecioMovilPlanRow[];
};

export function MovilesTabs({
  resumen,
  planes,
  comparador,
}: Props) {

  const [active, setActive] =
    useState<TabKey>("resumen");

  return (
    <section className="section-wrap">
      <div className="section-inner">

        <div className="tab-bar">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`tab-btn ${
                active === tab.key
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActive(tab.key)
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {active === "resumen" && (
          <MovilesResumen
            resumen={resumen}
          />
        )}

        {active === "planes" && (
          <MovilesPlanes
            planes={planes}
          />
        )}

        {active === "comparador" && (
          <MovilesComparador
            planes={comparador}
          />
        )}

        {active === "prestadores" && (
          <MovilesPrestadores
            planes={planes}
            resumen={resumen}
          />
        )}

      </div>
    </section>
  );
}