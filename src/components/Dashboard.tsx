import React, { useMemo, useState } from 'react';
import { Bug, COLUMNS, SEVERITY_DOT_COLORS } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CountUp } from './CountUp';
import { CheckCircle2, AlertCircle, Search } from 'lucide-react';

const SEVERITY_CHART_COLORS: Record<string, string> = {
  'Crítico': '#ef4444', 
  'Alto': '#f97316', 
  'Médio': '#eab308', 
  'Baixo': '#22c55e', 
  '—': '#64748b', 
};

const STATUS_CHART_COLORS: Record<string, string> = {
  'Aberto': '#3b82f6',
  'Em análise': '#a855f7', 
  'Corrigido': '#10b981', 
  'Não é bug': '#64748b', 
  'Fora do escopo (engenharia)': '#475569', 
};

export const Dashboard = ({ bugs }: { bugs: Bug[] }) => {
  const [resolvedSearch, setResolvedSearch] = useState('');

  const stats = useMemo(() => {
    const validBugs = bugs.filter(b => b.status !== 'Não é bug');
    const totalValid = validBugs.length;
    
    const byStatus = COLUMNS.reduce((acc, col) => {
      acc[col] = bugs.filter(b => b.status === col).length;
      return acc;
    }, {} as Record<string, number>);
    
    const resolved = byStatus['Corrigido'] || 0;
    const resolutionRate = totalValid > 0 ? Math.round((resolved / totalValid) * 100) : 0;
    
    return { total: totalValid, byStatus, resolved, resolutionRate };
  }, [bugs]);

  const severityData = useMemo(() => {
    const counts: Record<string, number> = {};
    bugs.forEach(b => {
      counts[b.severity] = (counts[b.severity] || 0) + 1;
    });
    return Object.keys(SEVERITY_CHART_COLORS).map(name => ({
      name,
      value: counts[name] || 0
    })).filter(d => d.value > 0);
  }, [bugs]);

  const statusData = useMemo(() => {
    return COLUMNS.map(name => ({
      name,
      value: stats.byStatus[name] || 0
    })).filter(d => d.value > 0);
  }, [stats]);

  const criticalPending = useMemo(() => {
    return bugs.filter(b => b.severity === 'Crítico' && ['Aberto', 'Em análise'].includes(b.status));
  }, [bugs]);

  const resolvedItems = useMemo(() => {
    const resolved = bugs.filter(b => b.status === 'Corrigido');
    if (!resolvedSearch.trim()) return resolved;
    
    const query = resolvedSearch.toLowerCase();
    return resolved.filter(b => 
      b.description.toLowerCase().includes(query) || 
      b.solution.toLowerCase().includes(query) ||
      b.id.toLowerCase().includes(query)
    );
  }, [bugs, resolvedSearch]);

  return (
    <div className="max-w-[1600px] mx-auto px-8 py-8 h-full overflow-y-auto custom-scrollbar">
      {/* 1. Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[20px] p-5 shadow-sm">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[color:var(--text-secondary)] mb-2">Total Geral</div>
          <div className="text-4xl font-mono text-[color:var(--text-primary)]"><CountUp to={stats.total} /></div>
        </div>
        {COLUMNS.map(col => (
          <div key={col} className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[20px] p-5 shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-widest truncate text-[color:var(--text-secondary)] mb-2" title={col}>{col}</div>
            <div className="text-3xl font-mono text-[color:var(--text-primary)]"><CountUp to={stats.byStatus[col]} /></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* 4. Resolution Rate */}
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm flex flex-col items-center justify-center min-h-[300px]">
          <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-8 w-full text-center">Taxa de Resolução</h3>
          <div 
            className="radial-progress text-emerald-400 bg-[color:var(--bg-secondary)] border-4 border-black/20 transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(16,185,129,0.1)]" 
            style={{"--value": stats.resolutionRate, "--size": "14rem", "--thickness": "1rem"} as React.CSSProperties} 
            role="progressbar"
          >
            <div className="flex flex-col items-center">
              <span className="text-5xl font-bold font-mono text-[color:var(--text-primary)]"><CountUp to={stats.resolutionRate} />%</span>
              <span className="text-[10px] text-emerald-500 uppercase tracking-widest mt-2 font-bold">Corrigido</span>
            </div>
          </div>
        </div>

        {/* 2. Severity Distribution */}
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm min-h-[300px]">
          <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-2 text-center">Distribuição por Grau</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SEVERITY_CHART_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.3)', backgroundColor: 'var(--bg-primary)', backdropFilter: 'blur(12px)' }}
                  itemStyle={{ color: 'var(--text-primary)', fontSize: '13px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Status Distribution */}
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm min-h-[300px]">
          <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-2 text-center">Distribuição por Status</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_CHART_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.3)', backgroundColor: 'var(--bg-primary)', backdropFilter: 'blur(12px)' }}
                  itemStyle={{ color: 'var(--text-primary)', fontSize: '13px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 5. Automatic Highlights (Critical Pending) */}
      <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm mb-8">
        <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-8 flex items-center gap-2">
          <AlertCircle size={14} className="text-red-500" /> 
          Destaques Automáticos: Críticos Pendentes
        </h3>
        
        {criticalPending.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 bg-emerald-500/[0.02] border border-emerald-500/10 rounded-3xl text-center">
            <CheckCircle2 size={48} className="text-emerald-500 mb-5 drop-shadow-[0_0_12px_rgba(16,185,129,0.5)]" />
            <p className="text-emerald-400 font-bold text-xl tracking-tight">Tudo crítico resolvido!</p>
            <p className="text-[color:var(--text-secondary)] text-sm mt-3 max-w-sm leading-relaxed">Não há nenhum item com grau crítico aguardando resolução.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {criticalPending.map(bug => (
              <div key={bug.id} className="bg-red-500/[0.02] border border-red-500/20 border-t-red-500/30 rounded-[20px] p-6 flex flex-col h-full hover:bg-red-500/[0.04] transition-colors shadow-sm shadow-red-500/5">
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-sm font-bold text-[color:var(--text-primary)]">#{bug.id}</span>
                  <div className="bg-red-500/20 text-red-300 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-red-500/20">{bug.severity}</div>
                  <div className="bg-[color:var(--bg-tertiary)] text-[color:var(--text-secondary)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-[color:var(--border-color)]">{bug.status}</div>
                </div>
                <p className="text-sm text-[color:var(--text-primary)] line-clamp-4 leading-relaxed mb-6 flex-1">
                  {bug.description}
                </p>
                {bug.solution && bug.solution.trim() !== '' && (
                  <div className="bg-red-50 p-4 rounded-xl border border-[color:var(--border-color)] text-xs text-[color:var(--text-primary)] font-medium italic line-clamp-2">
                    <span className="font-semibold text-[color:var(--text-primary)] not-italic block mb-1.5 uppercase tracking-wider text-[10px]">Solução proposta:</span>
                    {bug.solution}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
