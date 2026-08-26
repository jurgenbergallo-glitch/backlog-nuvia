export interface Bug {
  id: string; // '#' column
  contact: string; // 'Contato'
  contactInfo: string; // 'Telefone/E-mail'
  conversationId: string; // 'ID da conversa'
  description: string; // 'O que foi identificado'
  severity: string; // 'Grau'
  status: string; // 'Status'
  solution: string; // 'Solução adotada'
  isRecurrence: boolean;
  parentId?: string;
}

export const COLUMNS = [
  'Aberto',
  'Em análise',
  'Corrigido',
  'Não é bug',
  'Fora do escopo (engenharia)',
] as const;

export type ColumnStatus = (typeof COLUMNS)[number];

export const SEVERITY_DOT_COLORS: Record<string, string> = {
  'Crítico': 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]',
  'Alto': 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]',
  'Médio': 'bg-yellow-500',
  'Baixo': 'bg-green-500',
  '—': 'bg-slate-600',
};

export const COLUMN_CONFIG: Record<string, { dot: string, opacity: string }> = {
  'Aberto': { dot: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]', opacity: 'opacity-100' },
  'Em análise': { dot: 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]', opacity: 'opacity-100' },
  'Corrigido': { dot: 'bg-emerald-500', opacity: 'opacity-70 hover:opacity-100 transition-opacity' },
  'Não é bug': { dot: 'bg-slate-500', opacity: 'opacity-50 hover:opacity-100 transition-opacity' },
  'Fora do escopo (engenharia)': { dot: 'bg-slate-600', opacity: 'opacity-40 hover:opacity-100 transition-opacity' },
};
