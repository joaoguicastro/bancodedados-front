/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { construirIndice } from "../services/indice";
import type { BuildResponse } from "../types";

type Props = {
  onBuilt: (data: BuildResponse) => void;
  setLoading: (v: boolean) => void;
};

export function BuildPanel({ onBuilt, setLoading }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [tamanhoPagina, setTamanhoPagina] = useState(100);
  const [capacidadeBucket, setCapacidadeBucket] = useState(4);

  const [error, setError] = useState<string | null>(null);

  async function handleBuild() {
    setError(null);
    if (!file) {
      setError("Selecione um arquivo .txt antes de construir.");
      return;
    }

    try {
      setLoading(true);
      const data = await construirIndice({
        file,
        tamanhoPagina,
        capacidadeBucket,
      });
      onBuilt(data);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Erro ao construir o índice (verifique o back).");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>1) Construção do Índice</h2>

      <div className="row">
        <label>
          Arquivo (.txt):
          <input
            type="file"
            accept=".txt"
            onChange={(ev) => setFile(ev.target.files?.[0] || null)}
          />
        </label>

        <label>
          Tamanho da página:
          <input
            type="number"
            min={1}
            value={tamanhoPagina}
            onChange={(e) => setTamanhoPagina(Number(e.target.value))}
          />
        </label>
        <label>
          FR (capacidade):
          <input
            type="number"
            min={1}
            value={capacidadeBucket}
            onChange={(e) => setCapacidadeBucket(Number(e.target.value))}
          />
        </label>

        <button onClick={handleBuild}>Construir índice</button>
      </div>

      {error && <div className="err" style={{ marginTop: 10 }}>{error}</div>}

    </div>
  );
}