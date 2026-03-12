/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { buscarHash, buscarScan, buscarScanDetalhado } from "../services/indice";
import type { BuscaResponse, ScanDetalhadoResponse } from "../types";

type Props = {
  setActiveBucket: (n: number | null) => void;
  setActivePage: (n: number | null) => void;
  setScanDetalhado: (d: ScanDetalhadoResponse | null) => void;
  setLoading: (v: boolean) => void;
};

export function SearchPanel({
  setActiveBucket,
  setActivePage,
  setScanDetalhado,
  setLoading,
}: Props) {
  const [palavra, setPalavra] = useState("");
  const [hashRes, setHashRes] = useState<BuscaResponse | null>(null);
  const [scanRes, setScanRes] = useState<BuscaResponse | null>(null);
  const [limiteRegistros, setLimiteRegistros] = useState(200);

  const [error, setError] = useState<string | null>(null);

  async function runHash() {
    setError(null);
    setScanDetalhado(null);
    setHashRes(null);

    const p = palavra.trim();
    if (!p) return setError("Digite uma palavra para buscar.");

    try {
      setLoading(true);
      const res = await buscarHash(p);
      setHashRes(res);

      if (typeof res.bucket === "number") setActiveBucket(res.bucket);
      if (typeof res.pagina === "number") setActivePage(res.pagina);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Erro na busca HASH.");
    } finally {
      setLoading(false);
    }
  }

  async function runScan() {
    setError(null);
    setScanDetalhado(null);
    setScanRes(null);

    const p = palavra.trim();
    if (!p) return setError("Digite uma palavra para buscar.");

    try {
      setLoading(true);
      const res = await buscarScan(p);
      setScanRes(res);

      // scan não tem bucket; ainda pode marcar página se vier
      setActiveBucket(null);
      if (typeof res.pagina === "number") setActivePage(res.pagina);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Erro no table scan.");
    } finally {
      setLoading(false);
    }
  }

  async function runScanDetalhado() {
    setError(null);
    setScanDetalhado(null);

    const p = palavra.trim();
    if (!p) return setError("Digite uma palavra para buscar.");

    try {
      setLoading(true);
      const res = await buscarScanDetalhado(p, limiteRegistros);
      setScanDetalhado(res);

      setActiveBucket(null);
      if (typeof res.pagina === "number") setActivePage(res.pagina);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Erro no scan detalhado.");
    } finally {
      setLoading(false);
    }
  }

  function status(res?: BuscaResponse | null) {
    if (!res) return "-";
    if (res.encontrada) return "ENCONTRADA";
    return "NÃO ENCONTRADA";
  }

  function nsToMs(ns?: number) {
  if (!ns) return "-";
  return (ns / 1_000_000).toFixed(2);
}

  return (
    <div className="card">
      <h2>3) Busca (Hash vs Scan)</h2>

      <div className="row" style={{ marginBottom: 10 }}>
        <label>
          Palavra:
          <input
            type="text"
            value={palavra}
            onChange={(e) => setPalavra(e.target.value)}
            placeholder="ex: zumbooruk"
          />
        </label>

        <button onClick={runHash}>Buscar (HASH)</button>
        <button className="secondary" onClick={runScan}>Buscar (SCAN)</button>

        <label>
          Limite registros (scan detalhado):
          <input
            type="number"
            min={10}
            value={limiteRegistros}
            onChange={(e) => setLimiteRegistros(Number(e.target.value))}
          />
        </label>

        <button className="secondary" onClick={runScanDetalhado}>
          Scan detalhado
        </button>
      </div>

      {error && <div className="err" style={{ marginBottom: 10 }}>{error}</div>}

      <div className="grid grid-2">
        <div className="card" style={{ boxShadow: "none" }}>
          <h2>HASH</h2>
          <div className="kv">
            <div>Status</div><div className="mono">{status(hashRes)}</div>
            <div>Página</div><div className="mono">{hashRes?.pagina ?? "-"}</div>
            {/* <div>Bucket</div><div className="mono">{hashRes?.bucket ?? "-"}</div> */}
            <div>Custo (páginas)</div><div className="mono">{hashRes?.custo ?? "-"}</div>
            <div>Tempo</div><div className="mono">{nsToMs(hashRes?.tempoNano) ?? "-"} ms</div>
          </div>
        </div>

        <div className="card" style={{ boxShadow: "none" }}>
          <h2>SCAN</h2>
          <div className="kv">
            <div>Status</div><div className="mono">{status(scanRes)}</div>
            <div>Página</div><div className="mono">{scanRes?.pagina ?? "-"}</div>
            <div>Custo (páginas)</div><div className="mono">{scanRes?.custo ?? "-"}</div>
            <div>Tempo</div><div className="mono">{nsToMs(scanRes?.tempoNano) ?? "-"} ms</div>
          </div>
        </div>
      </div>

    </div>
  );
}