"use client";

import { useState } from "react";

import type {
  PrecioInternetRow,
  PrecioInternetPlanRow,
  PrecioInternetResumenRow,
} from "@/lib/precios/types";

import {
  InternetResumen,
} from "./internet-resumen";

import {
  InternetComparador,
} from "./internet-comparador";

import {
  InternetPrestadores,
} from "./internet-prestadores";

import {
  InternetPlanes,
} from "./internet-planes";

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
  planes: PrecioInternetRow[];
  resumen: PrecioInternetResumenRow[];
  comparador: PrecioInternetPlanRow[];
  categorias: string[];
};

export function InternetTabs({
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
          <InternetResumen
            resumen={resumen}
          />
        )}

        {active === "comparador" && (
          <InternetComparador
            planes={comparador}
            categorias={categorias}
          />
        )}

        {active === "prestadores" && (
          <InternetPrestadores
            resumen={resumen}
          />
        )}

        {active === "planes" && (
          <InternetPlanes
            planes={planes}
          />
        )}

      </div>
    </section>
  );
}