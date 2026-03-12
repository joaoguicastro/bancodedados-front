import { useEffect, useState } from "react";
import "./index.css";
import type {
  BuildResponse,
  MetricasResponse,
  PaginasResumoResponse,
  ScanDetalhadoResponse
} from "./types";

import { BuildPanel } from "./components/BuildPanel";
import { MetricsCards } from "./components/MetricsCards";
import { PagesPanel } from "./components/PagesPanel";
import { SearchPanel } from "./components/SearchPanel";
import { ScanLogPanel } from "./components/ScanLogPanel";

import { getMetricas, getResumoPaginas } from "./services/indice";

export default function App() {
  const [loading, setLoading] = useState(false);

  const [build, setBuild] = useState<BuildResponse | null>(null);
  const [metricas, setMetricas] = useState<MetricasResponse | null>(null);
  const [resumo, setResumo] = useState<PaginasResumoResponse | null>(null);

  const [, setActiveBucket] = useState<number | null>(null);
  const [activePage, setActivePage] = useState<number | null>(null);

  const [scanDetalhado, setScanDetalhado] = useState<ScanDetalhadoResponse | null>(null);

  async function refreshAfterBuild() {
    try {
      const [m, r] = await Promise.all([getMetricas(), getResumoPaginas()]);
      setMetricas(m);
      setResumo(r);
    } catch {
      // se algo falhar aqui, ainda dá pra usar o build response
    }
  }

  useEffect(() => {
    // se você já tiver índice persistido no back, pode tentar carregar métricas ao abrir
    // (se não tiver, ignore)
  }, []);

  return (
    <div className="container">
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 16 }}>
        <h1>Projeto Índice HASH — Front (React)</h1>
        <span className="badge">{loading ? "Carregando..." : "Pronto"}</span>
      </div>

      <div className="grid" style={{ gap: 16 }}>
        <BuildPanel
          setLoading={setLoading}
          onBuilt={async (data) => {
            setBuild(data);
            setActiveBucket(null);
            setActivePage(null);
            setScanDetalhado(null);
            await refreshAfterBuild();
          }}
        />

        <MetricsCards build={build} metricas={metricas} />

        <PagesPanel resumo={resumo} build={build} activePage={activePage} />

        <SearchPanel
          setLoading={setLoading}
          setActiveBucket={setActiveBucket}
          setActivePage={setActivePage}
          setScanDetalhado={setScanDetalhado}
        />

        <ScanLogPanel scanDetalhado={scanDetalhado} />
      </div>
    </div>
  );
}