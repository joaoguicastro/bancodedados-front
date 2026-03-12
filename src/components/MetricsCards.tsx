import type { MetricasResponse, BuildResponse, PaginasResumoResponse } from "../types";

type Props = {
  build?: BuildResponse | null;
  metricas?: MetricasResponse | null;
  paginaResponse?: PaginasResumoResponse | null;
};

function pct(n?: number) {
  if (n === undefined || n === null) return "-";
  return `${n.toFixed(2)}%`;
}

function nsToMs(ns?: number) {
  if (!ns) return "-";
  return (ns / 1_000_000).toFixed(2);
}

export function MetricsCards({ build, metricas }: Props) {
  const m = { ...(build ?? {}), ...(metricas ?? {}) };

  return (
    <div className="grid grid-3">
      <div className="card">
        <h2>Métricas</h2>
        <div className="kv">
          <div>Taxa de colisões</div>
          <div className="mono">{pct(m.taxaColisao)}</div>

          <div>Taxa de overflow</div>
          <div className="mono">{pct(m.taxaOverflow)}</div>

          <div>Tempo de build</div>
          <div className="mono">{nsToMs(m.tempoConstrucaoNano)} ms</div>
        </div>
      </div>
    </div>
  );
}