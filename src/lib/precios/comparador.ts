import { KPIItem } from "@/components/home/kpi-section";
import type {
  PrecioMovilPlanRow,
} from "./types";
import { dispCurrency } from "../format";

export type SegmentoDatos =
  | "4 GB"
  | "8 GB"
  | "15 GB"
  | "30 GB"
  | "50 GB";

export function getSegmentoDatos(
  plan: PrecioMovilPlanRow
): SegmentoDatos | null {

  const datos =
    plan.datos_incluidos.toUpperCase();

  if (datos.includes("50 GB")) {
    return "50 GB";
  }

  if (datos.includes("30 GB")) {
    return "30 GB";
  }

  if (datos.includes("15 GB")||
    datos.includes("10 GB")) {
    return "15 GB";
  }

  if (
    datos.includes("8 GB") ||
    datos.includes("7 GB")
  ) {
    return "8 GB";
  }

  if (
    datos.includes("4 GB")
  ) {
    return "4 GB";
  }

  return null;
}