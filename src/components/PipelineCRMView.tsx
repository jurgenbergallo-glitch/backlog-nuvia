import React, { useState } from 'react';
import { Filter, Calendar } from 'lucide-react';

const mockAccumulatedData = [
  { label: 'Leads', value: 2500 },
  { label: 'Com Contato', value: 1800, conversionLabel: '72,0% Leads → Com Contato' },
  { label: 'Cotação Enviada', value: 1100, conversionLabel: '61,1% Com Contato → Cotação' },
  { label: 'Doc. Solicitada', value: 300, conversionLabel: '27,2% Cotação → Doc. Solicitada' },
  { label: 'Contratação', value: 150, conversionLabel: '50,0% Doc. Solicitada → Contratação' },
  { label: 'Pgto Agendado', value: 80, conversionLabel: '53,3% Contratação → Pgto Agendado' },
  { label: 'Contratado', value: 75, conversionLabel: '93,7% Pgto Agendado → Contratado' },
];

const mockMonthlyData = {
  period: 'Agosto',
  leads: 209,
  comContato: 181,
  cotacaoEnviada: 112,
  docSolicitada: 7,
  contrataIniciada: 3,
  pagAgendado: 0,
  contratado: 0,
  perdidos: 36,
  
  // Percentages relative to previous stage (as provided in mock)
  pctComContato: '86.60%',
  pctCotacaoEnviada: '61.88%',
  pctDocSolicitada: '6.25%',
  pctContrataIniciada: '42.86%',
  pctPagAgendado: '0.00%',
  pctContratado: '#N/A', // 0/0
  
  // Custom metrics
  pctContatoToDoc: '3.87%', // 7/181
  pctLeadToContratado: '0.00%',
};

export const PipelineCRMView = () => {
  const [viewType, setViewType] = useState<'mensal' | 'diario'>('mensal');

  // Hardcoded funnel stages for the visualization based on the data
  const funnelStages = [
    { label: 'Leads', value: mockMonthlyData.leads, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Com Contato', value: mockMonthlyData.comContato, pct: mockMonthlyData.pctComContato, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Cotação', value: mockMonthlyData.cotacaoEnviada, pct: mockMonthlyData.pctCotacaoEnviada, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Doc Solicitada', value: mockMonthlyData.docSolicitada, pct: mockMonthlyData.pctDocSolicitada, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Contratação', value: mockMonthlyData.contrataIniciada, pct: mockMonthlyData.pctContrataIniciada, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Pgto Agendado', value: mockMonthlyData.pagAgendado, pct: mockMonthlyData.pctPagAgendado, color: 'border-[color:var(--sami-coral)]' },
    { label: 'Contratado', value: mockMonthlyData.contratado, pct: mockMonthlyData.pctContratado, color: 'border-[color:var(--sami-coral)]' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-8 py-8 h-full overflow-y-auto custom-scrollbar">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-[color:var(--text-primary)] flex items-center gap-3">
          <Filter className="text-[color:var(--sami-coral)]" />
          Pipeline CRM
        </h2>
        <p className="text-[color:var(--text-secondary)] mt-1 text-sm">
          Visão de funil e conversão de leads
        </p>
      </div>
      
      {/* Funil Geral (Acumulado) */}
      <div className="mb-12">
        <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm">
          <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-8 text-center">
            Funil Geral (Acumulado Histórico)
          </h3>
          
          <div className="max-w-4xl mx-auto flex flex-col">
            {mockAccumulatedData.map((stage, i) => {
              const maxVal = mockAccumulatedData[0].value;
              const widthPct = Math.max((stage.value / maxVal) * 100, 2); // Minimum 2% to ensure number is visible
              
              return (
                <div key={stage.label} className="flex flex-col w-full">
                  <div className="flex w-full items-center gap-4">
                    <div className="flex-1 flex justify-end">
                       <div
                         className="h-12 bg-gradient-to-r from-red-500 to-rose-400 rounded-l-[8px] flex items-center justify-end px-4 shadow-sm transition-all duration-1000"
                         style={{ width: `${widthPct}%` }}
                       >
                         <span className="text-[#fdfdfd] font-bold text-lg">{stage.value}</span>
                       </div>
                    </div>
                    <div className="w-48 text-left font-bold text-[color:var(--text-primary)] text-lg shrink-0">
                      {stage.label}
                    </div>
                  </div>
                  {/* Conversion label */}
                  {stage.conversionLabel && (
                    <div className="flex w-full items-center gap-4 mt-1 mb-3">
                      <div className="flex-1 flex justify-end">
                         <span className="text-xs font-semibold text-[color:var(--text-secondary)] mr-2">{stage.conversionLabel}</span>
                      </div>
                      <div className="w-48 shrink-0"></div>
                    </div>
                  )}
                  {/* Spacing for last element */}
                  {!stage.conversionLabel && <div className="mb-3"></div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">Detalhamento Periódico</h3>
        <div className="flex bg-[color:var(--bg-tertiary)] p-1 rounded-xl border border-[color:var(--border-color)] w-fit">
          <button
            onClick={() => setViewType('mensal')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewType === 'mensal' 
                ? 'bg-[color:var(--sami-coral)] text-[color:var(--text-primary)] shadow-sm shadow-[color:var(--sami-coral)]/20' 
                : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'
            }`}
          >
            Visão Mensal
          </button>
          <button
            onClick={() => setViewType('diario')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewType === 'diario' 
                ? 'bg-[color:var(--sami-coral)] text-[color:var(--text-primary)] shadow-sm shadow-[color:var(--sami-coral)]/20' 
                : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'
            }`}
          >
            Visão Diária
          </button>
        </div>
      </div>

      {viewType === 'mensal' ? (
        <div className="space-y-8">
          {/* Funnel Visual */}
          <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] p-8 shadow-sm">
            <h3 className="font-semibold text-[color:var(--text-secondary)] uppercase tracking-widest text-[10px] mb-8 text-center">Funil de Conversão ({mockMonthlyData.period})</h3>
            
            <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 md:gap-2">
              {funnelStages.map((stage, index) => (
                <div key={stage.label} className="flex-1 flex flex-col items-center">
                  <div className={`w-full bg-white/80 backdrop-blur-xl border-t-2 ${stage.color} border-x border-b border-[color:var(--border-color)] rounded-xl p-4 flex flex-col items-center justify-center relative shadow-sm group hover:border-white/20 transition-all`}>
                    <span className="text-[10px] font-bold text-[color:var(--text-secondary)] uppercase tracking-widest text-center h-8 flex items-center justify-center">{stage.label}</span>
                    <span className="text-3xl font-mono font-bold text-[color:var(--text-primary)] mt-2 mb-1">{stage.value}</span>
                    
                    {/* Badge conversion over the arrow line on desktop, or normal below on mobile */}
                    {index > 0 && stage.pct && (
                      <div className="absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col items-center justify-center bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)] rounded-full w-10 h-10 shadow-sm text-[9px] font-bold text-[color:var(--sami-coral)]">
                        {stage.pct.replace('%', '')}
                        <span className="text-[8px] opacity-70">%</span>
                      </div>
                    )}
                  </div>
                  {/* Mobile conversion badge */}
                  {index > 0 && stage.pct && (
                    <div className="md:hidden flex items-center justify-center my-2 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full border border-indigo-500/20">
                      ↓ {stage.pct}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[color:var(--border-color)] flex flex-wrap gap-8 justify-center">
               <div className="flex flex-col items-center">
                 <span className="text-[10px] text-[color:var(--text-secondary)] uppercase font-semibold tracking-widest">Contato {'>'} Documentação</span>
                 <span className="text-xl font-mono text-[color:var(--text-primary)] font-bold">{mockMonthlyData.pctContatoToDoc}</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="text-[10px] text-[color:var(--text-secondary)] uppercase font-semibold tracking-widest">Lead {'>'} Contratado</span>
                 <span className="text-xl font-mono text-[color:var(--text-primary)] font-bold">{mockMonthlyData.pctLeadToContratado}</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="text-[10px] text-[color:var(--text-secondary)] uppercase font-semibold tracking-widest">Contratos Perdidos</span>
                 <span className="text-xl font-mono text-[color:var(--text-secondary)] font-bold">{mockMonthlyData.perdidos}</span>
               </div>
            </div>
          </div>

          {/* Table Data */}
          <div className="bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[color:var(--bg-secondary)] text-[10px] uppercase tracking-widest text-[color:var(--text-secondary)] font-semibold border-b border-[color:var(--border-color)]">
                    <th className="p-4">Período</th>
                    <th className="p-4 text-right">Leads</th>
                    <th className="p-4 text-right">Com Contato</th>
                    <th className="p-4 text-right">Cotação Enviada</th>
                    <th className="p-4 text-right">Doc. Solicitada</th>
                    <th className="p-4 text-right">Contrat. Iniciada</th>
                    <th className="p-4 text-right">Pgto Agendado</th>
                    <th className="p-4 text-right">Contratado</th>
                    <th className="p-4 text-right">Perdido</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-mono text-[color:var(--text-primary)] divide-y divide-white/5">
                  <tr className="hover:bg-white/80 backdrop-blur-xl transition-colors">
                    <td className="p-4 font-sans text-[color:var(--text-primary)]">{mockMonthlyData.period}</td>
                    <td className="p-4 text-right font-bold text-[color:var(--text-primary)]">{mockMonthlyData.leads}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)]">{mockMonthlyData.comContato}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)]">{mockMonthlyData.cotacaoEnviada}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)]">{mockMonthlyData.docSolicitada}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)]">{mockMonthlyData.contrataIniciada}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)]">{mockMonthlyData.pagAgendado}</td>
                    <td className="p-4 text-right text-[color:var(--text-primary)] font-bold">{mockMonthlyData.contratado}</td>
                    <td className="p-4 text-right text-[color:var(--text-secondary)]">{mockMonthlyData.perdidos}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-xl border border-[color:var(--border-color)]   rounded-[24px] shadow-sm text-center">
          <Calendar size={48} className="text-slate-600 mb-6" />
          <h3 className="text-xl font-bold text-[color:var(--text-primary)] mb-2">Visão Diária em Breve</h3>
          <p className="text-[color:var(--text-secondary)] max-w-md mx-auto text-sm leading-relaxed">
            A visão diária será preenchida automaticamente assim que conectarmos a fonte de dados externa na próxima iteração.
          </p>
        </div>
      )}
    </div>
  );
};
