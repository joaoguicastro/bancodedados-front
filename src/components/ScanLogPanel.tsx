import type { ScanDetalhadoResponse } from "../types";

type Props = {
  scanDetalhado?: ScanDetalhadoResponse | null;
};

export function ScanLogPanel({ scanDetalhado }: Props) {
  if (!scanDetalhado) return null;

  return (
    <div className="card">
      <h2>Log do Table Scan (detalhado)</h2>
      <pre>
{JSON.stringify(scanDetalhado, null, 2)}
      </pre>
    </div>
  );
}