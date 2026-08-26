import React, { useMemo, useState } from 'react';
import { Bug, SEVERITY_DOT_COLORS } from '../types';
import { CheckCircle2, Search, Filter, ArrowDownWideNarrow } from 'lucide-react';

const SEVERITY_WEIGHT: Record<string, number> = {
  'Crítico': 4,
  'Alto': 3,
  'Médio': 2,
  'Baixo': 1,
  '—': 0
};

export const ResolvedView = ({ bugs }: { bugs: Bug[] }) => {
  const [resolvedSearch, setResolvedSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState<'nenhum' | 'criticidade'>('nenhum');

  const resolvedItems = useMemo(() => {
    let resolved = bugs.filter(b => b.status === 'Corrigido');
    
    if (resolvedSearch.trim()) {
      const query = resolvedSearch.toLowerCase();
      resolved = resolved.filter(b => 
        b.description?.toLowerCase().includes(query) || 
        b.solution?.toLowerCase().includes(query) ||
        b.id?.toLowerCase().includes(query)
      );
    }
    
    if (severityFilter !== 'Todos') {
      resolved = resolved.filter(b => b.severity?.toLowerCase().includes(severityFilter.toLowerCase()));
    }
    
    if (sortBy === 'criticidade') {
      resolved = [...resolved].sort((a, b) => {
        const getWeight = (sev: string) => {
          if (!sev) return 0;
          const s = sev.toLowerCase();
          if (s.includes('crítico') || s.includes('critico')) return 4;
          if (s.includes('alto')) return 3;
          if (s.includes('médio') || s.includes('medio')) return 2;
          if (s.includes('baixo')) return 1;
          return 0;
        };
        return getWeight(b.severity) - getWeight(a.severity);
      });
    }

    return resolved;
  }, [bugs, resolvedSearch, severityFilter, sortBy]);

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-8 h-full overflow-y-auto custom-scrollbar">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[color:var(--text-primary)] flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500" />
            Resolvidos
          </h2>
          <p className="text-[color:var(--text-secondary)] mt-1 text-sm">
            Histórico de {bugs.filter(b => b.status === 'Corrigido').length} itens solucionados
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Ordenar */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-white/[0.05] rounded-lg px-3 py-2">
            <ArrowDownWideNarrow size={14} className="text-[color:var(--text-secondary)]" />
            <select 
              className="bg-transparent text-[color:var(--text-primary)] text-sm outline-none cursor-pointer hover:text-[color:var(--text-primary)] transition-colors [&>option]:bg-white/80 backdrop-blur-xl"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="nenhum">Ordem Original</option>
              <option value="criticidade">Maior Criticidade</option>
            </select>
          </div>

          {/* Filtro de Criticidade */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-white/[0.05] rounded-lg px-3 py-2">
            <Filter size={14} className="text-[color:var(--text-secondary)]" />
            <select 
              className="bg-transparent text-[color:var(--text-primary)] text-sm outline-none cursor-pointer hover:text-[color:var(--text-primary)] transition-colors [&>option]:bg-white/80 backdrop-blur-xl"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="Todos">Todas Criticidades</option>
              {Object.keys(SEVERITY_DOT_COLORS).map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>

          <div className="relative group w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={14} className="text-[color:var(--text-secondary)] group-focus-within:text-[color:var(--text-primary)] transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Buscar em resolvidos..."
              className="bg-white/80 backdrop-blur-xl border border-white/[0.05] hover:border-[color:var(--sami-coral)] focus:border-[color:var(--sami-coral)] focus:bg-white/80 backdrop-blur-xl text-[color:var(--text-primary)] text-sm rounded-lg pl-9 pr-4 py-2 w-full sm:w-64 outline-none transition-all placeholder:text-[color:var(--text-secondary)]"
              value={resolvedSearch}
              onChange={(e) => setResolvedSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      {resolvedItems.length === 0 ? (
        <div className="text-center py-16 text-[color:var(--text-secondary)] text-sm border border-dashed border-[color:var(--border-color)] rounded-3xl bg-[color:var(--bg-secondary)]">
          Nenhum item encontrado.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {resolvedItems.map(bug => (
            <div key={bug.id} className="flex gap-4 p-6 rounded-2xl bg-white/80 backdrop-blur-xl hover:bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)]  shadow-sm transition-all group">
              <div className="mt-1">
                <CheckCircle2 size={20} className="text-emerald-500/50 group-hover:text-emerald-500 transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-sm font-bold text-[color:var(--text-primary)]">#{bug.id}</span>
                  <div className="flex items-center gap-1.5 bg-[color:var(--bg-tertiary)] px-2.5 py-1 rounded-full border border-[color:var(--border-color)]">
                    <div className={`w-2 h-2 rounded-full ${SEVERITY_DOT_COLORS[bug.severity] || 'bg-slate-500'}`} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--text-secondary)]">{bug.severity}</span>
                  </div>
                </div>
                <p className="text-[15px] text-[color:var(--text-primary)] leading-relaxed mb-4">
                  {bug.description}
                </p>
                {bug.solution && bug.solution.trim() !== '' && !bug.solution.toLowerCase().startsWith('nenhuma') && (
                  <div className="bg-[color:var(--bg-secondary)] p-4 rounded-xl border border-[color:var(--border-color)] text-sm text-[color:var(--text-primary)] font-medium italic">
                    <span className="font-semibold text-[color:var(--text-primary)] not-italic uppercase tracking-widest text-[10px] block mb-2">Solução adotada:</span>
                    {bug.solution}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
