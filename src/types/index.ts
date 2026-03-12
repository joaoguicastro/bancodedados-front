// ====== BUILD (seu back pode retornar isso completo no /construir) ======
export type BuildResponse = {
  nr?: number;
  nb?: number;
  fr?: number;
  pageSize?: number;
  totalPaginas?: number;
  taxaColisao?: number;
  taxaOverflow?: number;
  tempoConstrucaoNano?: number;

  // campos "antigos" que sua UI já usa (mantemos por compatibilidade)
  firstPage?: number;
  lastPage?: number;
  first5?: string[];
  last5?: string[];
};

// ====== MÉTRICAS (FORMATO REAL DO BACK) ======
export type MetricasBackendResponse = {
  taxaColisao: number;
  taxaOverflow: number;
};

// ====== MÉTRICAS (FORMATO QUE A UI ESPERA) ======
export type MetricasResponse = {
  taxaColisao?: number;
  taxaOverflow?: number;

  // esses campos NÃO vêm do endpoint /metricas no seu JSON,
  // mas você pode preencher via /construir (build) se quiser
  nr?: number;
  nb?: number;
  fr?: number;
  pageSize?: number;
  totalPaginas?: number;
  tempoConstrucaoNano?: number;
};

// ====== RESUMO DE PÁGINAS (FORMATO REAL DO BACK) ======
export type PaginaResumoBackend = {
  numero: number;
  primeiros5Registros: string[];
};

export type PaginasResumoBackendResponse = {
  totalPaginas: number;
  primeiraPagina: PaginaResumoBackend;
  ultimaPagina: PaginaResumoBackend;
};

// ====== RESUMO DE PÁGINAS (FORMATO QUE A UI JÁ USA) ======
export type PaginasResumoResponse = {
  totalPaginas?: number;
  firstPage?: number;
  lastPage?: number;
  first5?: string[];
  last5?: string[];
};

// ====== BUSCAS ======
export type BuscaResponse = {
  encontrada?: boolean;
  palavra?: string;
  pagina?: number;
  bucket?: number;
  custo?: number;
  tempoNano?: number;
  mensagem?: string;
};

export type ScanDetalhadoResponse = {
  encontrada?: boolean;
  palavra?: string;
  pagina?: number;
  custoPaginas?: number;
  tempoMs?: number;
  paginasLidas?: number[];
  registrosLidos?: string[];
};