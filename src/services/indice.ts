/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "../lib/api";
import type {
  BuildResponse,
  MetricasBackendResponse,
  MetricasResponse,
  PaginasResumoBackendResponse,
  PaginasResumoResponse,
  BuscaResponse,
  ScanDetalhadoResponse,
} from "../types";

function extractErrorMessage(e: any): string {
  const data = e?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  return "Erro na requisição (verifique o back-end/logs).";
}

export async function construirIndice(params: {
  file: File;
  tamanhoPagina: number;
  capacidadeBucket: number;
}) {
  const fd = new FormData();
  fd.append("arquivo", params.file);
  fd.append("tamanhoPagina", String(params.tamanhoPagina));
  fd.append("capacidadeBucket", String(params.capacidadeBucket));

  try {
    const { data } = await api.post<BuildResponse>("/indice/construir", fd);
    return data;
  } catch (e: any) {
    console.error("Erro construirIndice:", e?.response?.status, e?.response?.data);
    throw new Error(extractErrorMessage(e));
  }
}

// ✅ ADAPTADO: backend -> formato UI
export async function getMetricas(): Promise<MetricasResponse> {
  try {
    const { data } = await api.get<MetricasBackendResponse>("/indice/metricas");

    return {
      taxaColisao: data.taxaColisao,
      taxaOverflow: data.taxaOverflow,
    };
  } catch (e: any) {
    console.error("Erro getMetricas:", e?.response?.status, e?.response?.data);
    throw new Error(extractErrorMessage(e));
  }
}

// ✅ ADAPTADO: backend -> formato UI (firstPage, first5, last5...)
export async function getResumoPaginas(): Promise<PaginasResumoResponse> {
  try {
    const { data } = await api.get<PaginasResumoBackendResponse>("/indice/paginas/resumo");

    return {
      totalPaginas: data.totalPaginas,
      firstPage: data.primeiraPagina?.numero,
      lastPage: data.ultimaPagina?.numero,
      first5: data.primeiraPagina?.primeiros5Registros ?? [],
      last5: data.ultimaPagina?.primeiros5Registros ?? [],
    };
  } catch (e: any) {
    console.error("Erro getResumoPaginas:", e?.response?.status, e?.response?.data);
    throw new Error(extractErrorMessage(e));
  }
}

export async function buscarHash(palavra: string) {
  const { data } = await api.get<BuscaResponse>("/indice/busca/hash", {
    params: { palavra },
  });
  return data;
}

export async function buscarScan(palavra: string) {
  const { data } = await api.get<BuscaResponse>("/indice/busca/scan", {
    params: { palavra },
  });
  return data;
}

export async function buscarScanDetalhado(palavra: string, limiteRegistros = 200) {
  const { data } = await api.get<ScanDetalhadoResponse>("/indice/busca/scan-detalhado", {
    params: { palavra, limiteRegistros },
  });
  return data;
}