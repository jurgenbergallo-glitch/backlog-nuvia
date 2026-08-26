import React, { useMemo, useState } from 'react';
import { Search, Filter, ArrowDownWideNarrow, MessageSquareText } from 'lucide-react';

// Dados simulados enquanto não integramos com a planilha real
const MOCK_LOGS = [
  { id: '1', hubspotId: 'HS-10293', name: 'Iara', phone: '11981392208', date: '2026-08-25', status: 'Analisado' },
  { id: '2', hubspotId: 'HS-10294', name: 'Analu Soares', phone: '11983736620', date: '2026-08-25', status: 'Pendente' },
  { id: '3', hubspotId: 'HS-10295', name: 'Raquel', phone: '11968030702', date: '2026-08-24', status: 'Analisado' },
  { id: '4', hubspotId: 'HS-10296', name: 'Paulo Rezende', phone: '11993034967', date: '2026-08-24', status: 'Analisado' },
  { id: '5', hubspotId: 'HS-10297', name: 'Luciana', phone: '11977777777', date: '2026-08-26', status: 'Pendente' },
  { id: '6', hubspotId: 'HS-10298', name: 'Carlos Andrade', phone: '11955554444', date: '2026-08-26', status: 'Pendente' },
  { id: '7', hubspotId: 'HS-10299', name: 'Mariana Lima', phone: '11933332222', date: '2026-08-22', status: 'Analisado' },
];

const ALL_STATUSES = [
  'Analisado',
  'Pendente'
];

const STATUS_COLORS: Record<string, string> = {
  'Analisado': 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold',
  'Pendente': 'bg-orange-100 text-orange-800 border-orange-300 font-bold',
};

export const ConversationLogView = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState<'mais_recentes' | 'mais_antigos'>('mais_recentes');

  const filteredLogs = useMemo(() => {
    let logs = [...MOCK_LOGS];

    // Filtro de Busca
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      logs = logs.filter(log => 
        log.name.toLowerCase().includes(query) || 
        log.phone.includes(query) ||
        log.hubspotId.toLowerCase().includes(query)
      );
    }

    // Filtro de Status
    if (statusFilter !== 'Todos') {
      logs = logs.filter(log => log.status === statusFilter);
    }

    // Ordenação por Data
    logs.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      
      if (sortBy === 'mais_recentes') {
        return dateB - dateA;
      } else {
        return dateA - dateB;
      }
    });

    return logs;
  }, [searchQuery, statusFilter, sortBy]);

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-8 h-full overflow-y-auto custom-scrollbar">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[color:var(--text-primary)] flex items-center gap-3">
            <MessageSquareText className="text-blue-500" />
            Log de Conversas
          </h2>
          <p className="text-[color:var(--text-secondary)] mt-1 text-sm">
            Histórico e status das conversas extraídas da planilha
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
          {/* Ordenar */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-white/[0.05] rounded-lg px-3 py-2 w-full sm:w-auto">
            <ArrowDownWideNarrow size={14} className="text-[color:var(--text-secondary)] shrink-0" />
            <select 
              className="bg-transparent text-[color:var(--text-primary)] text-sm outline-none cursor-pointer hover:text-[color:var(--text-primary)] transition-colors [&>option]:bg-white/80 backdrop-blur-xl w-full"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="mais_recentes">Mais Recentes</option>
              <option value="mais_antigos">Mais Antigos</option>
            </select>
          </div>

          {/* Filtro de Status */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-white/[0.05] rounded-lg px-3 py-2 w-full sm:w-auto">
            <Filter size={14} className="text-[color:var(--text-secondary)] shrink-0" />
            <select 
              className="bg-transparent text-[color:var(--text-primary)] text-sm outline-none cursor-pointer hover:text-[color:var(--text-primary)] transition-colors [&>option]:bg-white/80 backdrop-blur-xl w-full"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Todos">Todos os Status</option>
              {ALL_STATUSES.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* Busca */}
          <div className="relative group w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={14} className="text-[color:var(--text-secondary)] group-focus-within:text-[color:var(--text-primary)] transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Buscar nome, telefone ou ID..."
              className="bg-white/80 backdrop-blur-xl border border-white/[0.05] hover:border-[color:var(--sami-coral)] focus:border-[color:var(--sami-coral)] focus:bg-white/80 backdrop-blur-xl text-[color:var(--text-primary)] text-sm rounded-lg pl-9 pr-4 py-2 w-full sm:w-64 outline-none transition-all placeholder:text-[color:var(--text-secondary)]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      {filteredLogs.length === 0 ? (
        <div className="text-center py-16 text-[color:var(--text-secondary)] text-sm border border-dashed border-[color:var(--border-color)] rounded-3xl bg-[color:var(--bg-secondary)]">
          Nenhuma conversa encontrada com os filtros atuais.
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[color:var(--bg-secondary)] text-[10px] uppercase tracking-widest text-[color:var(--text-secondary)] font-semibold border-b border-[color:var(--border-color)]">
                  <th className="p-5">Contact ID (HubSpot)</th>
                  <th className="p-5">Nome</th>
                  <th className="p-5">Telefone</th>
                  <th className="p-5">Data de captura</th>
                  <th className="p-5">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm text-[color:var(--text-primary)] divide-y divide-white/5">
                {filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-white/80 backdrop-blur-xl transition-colors group">
                    <td className="p-5 font-mono text-[color:var(--text-secondary)] group-hover:text-[color:var(--text-primary)] transition-colors">
                      {log.hubspotId}
                    </td>
                    <td className="p-5 font-medium text-[color:var(--text-primary)]">
                      {log.name}
                    </td>
                    <td className="p-5 text-[color:var(--text-secondary)]">
                      {log.phone}
                    </td>
                    <td className="p-5 text-[color:var(--text-secondary)]">
                      {new Date(log.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${STATUS_COLORS[log.status] || 'bg-slate-500/20 text-[color:var(--text-primary)] border-slate-500/20'}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
