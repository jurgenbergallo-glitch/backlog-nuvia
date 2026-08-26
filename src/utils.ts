import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Bug } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseCsvRow(row: Record<string, string>): Bug {
  const idStr = row['#']?.trim() || '';
  const isRecurrence = /[a-zA-Z]/.test(idStr);
  const parentId = isRecurrence ? idStr.replace(/[a-zA-Z]/g, '') : undefined;

  return {
    id: idStr,
    contact: row['Contato']?.trim() || '',
    contactInfo: row['Telefone/E-mail']?.trim() || '',
    conversationId: row['ID da conversa']?.trim() || '',
    description: row['O que foi identificado']?.trim() || '',
    severity: (row['Grau']?.trim() || '—').replace(/^(🔴|🟠|🟡|🟢)\s*/, ''),
    status: row['Status']?.trim() || 'Aberto',
    solution: row['Solução adotada']?.trim() || '',
    isRecurrence,
    parentId,
  };
}
