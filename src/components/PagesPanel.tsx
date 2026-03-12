import type { PaginasResumoResponse, BuildResponse } from "../types";

type Props = {
  resumo?: PaginasResumoResponse | null;
  build?: BuildResponse | null;
  activePage?: number | null;
};

export function PagesPanel({ resumo, build, activePage }: Props) {
  const r = resumo ?? build ?? {};

  const firstPage = r.firstPage;
  const lastPage = r.lastPage;

  return (
    <div className="card">
      <h2>2) Resumo de Páginas</h2>

      <div className="row" style={{ marginBottom: 12 }}>
        <span className="badge">Primeira: {firstPage ?? "-"}</span>
        <span className="badge">Última: {lastPage ?? "-"}</span>
        {activePage !== null && activePage !== undefined && (
          <span className="badge">Página acessada: <b>{activePage}</b></span>
        )}
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ boxShadow: "none" }}>
          <h2 style={{ marginBottom: 6 }}>Primeiros 5</h2>
          <div className="mono small">
            {(r.first5 && r.first5.length > 0) ? r.first5.join(", ") : "-"}
          </div>
        </div>
        <div className="card" style={{ boxShadow: "none" }}>
          <h2 style={{ marginBottom: 6 }}>Últimos 5</h2>
          <div className="mono small">
            {(r.last5 && r.last5.length > 0) ? r.last5.join(", ") : "-"}
          </div>
        </div>
      </div>
    </div>
  );
}