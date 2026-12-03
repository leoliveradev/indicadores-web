import type {
  PrecioMovilRow,
  PrecioMovilResumenRow,
} from "@/lib/precios/types";

type Props = {
  planes: PrecioMovilRow[];
  resumen: PrecioMovilResumenRow[];
};

export function MovilesPrestadores({
  planes,
  resumen,
}: Props) {
  return (
    <section className="section-wrap">
      <div className="section-inner">

        <h2 className="section-heading">
          Prestadores
        </h2>

        <p>
          Próximamente.
        </p>

        <p>
          Prestadores relevados: {resumen.length}
        </p>

        <p>
          Planes disponibles: {planes.length}
        </p>

      </div>
    </section>
  );
}