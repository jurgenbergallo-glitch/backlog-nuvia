import React, { useEffect, useState, useMemo } from 'react';
import Papa from 'papaparse';
import { Search, Filter, Columns, LayoutDashboard, Calendar, CheckCircle2, CheckSquare, Settings, MessageSquareText } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { Bug, COLUMNS, SEVERITY_DOT_COLORS, ColumnStatus } from './types';
import { parseCsvRow } from './utils';
import { fetchSpreadsheetData } from './sheets';
import { KanbanColumn } from './components/KanbanColumn';
import { BugModal } from './components/BugModal';
import { Dashboard } from './components/Dashboard';
import { ResolvedView } from './components/ResolvedView';
import { PipelineCRMView } from './components/PipelineCRMView';
import { ConversationLogView } from './components/ConversationLogView';

export default function App() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('Todos');
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'kanban' | 'dashboard' | 'resolved' | 'pipeline' | 'log'>('dashboard');

  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [spreadsheetId, setSpreadsheetId] = useState<string>(import.meta.env.VITE_GOOGLE_SPREADSHEET_ID || '');
  const [isConfiguringSheets, setIsConfiguringSheets] = useState(false);
  const [sheetsError, setSheetsError] = useState<string | null>(null);

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      setAccessToken(codeResponse.access_token);
      setSheetsError(null);
    },
    onError: (error) => {
      console.error('Login Failed:', error);
      setSheetsError('Falha ao fazer login com o Google.');
    },
    scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
  });

  const loadBugsFromCSV = async () => {
    try {
      setLoading(true);
      const csvPath = `${import.meta.env.BASE_URL}backlog_bugs_v7.csv`;
      const response = await fetch(csvPath);
      const csvText = await response.text();
      
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const parsedBugs = results.data.map((row: any) => parseCsvRow(row));
          setBugs(parsedBugs);
          setLoading(false);
        },
      });
    } catch (error) {
      console.error('Error loading CSV:', error);
      setLoading(false);
    }
  };

  const loadBugsFromSheets = async () => {
    if (!accessToken || !spreadsheetId) return;
    try {
      setLoading(true);
      setSheetsError(null);
      const sheetBugs = await fetchSpreadsheetData(accessToken, spreadsheetId);
      setBugs(sheetBugs);
      setLoading(false);
    } catch (error: any) {
      console.error('Error loading from Sheets:', error);
      setSheetsError(error.message || 'Erro ao carregar dados da planilha.');
      setLoading(false);
      // Se falhar a planilha, caímos pro CSV como fallback ou apenas limpamos?
    }
  };

  useEffect(() => {
    if (accessToken && spreadsheetId && !isConfiguringSheets) {
      loadBugsFromSheets();
    } else if (!accessToken) {
      loadBugsFromCSV();
    }
  }, [accessToken, spreadsheetId, isConfiguringSheets]);

  const filteredBugs = useMemo(() => {
    return bugs.filter((bug) => {
      const matchesSearch = 
        bug.contactInfo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bug.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bug.id?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSeverity = severityFilter === 'Todos' || (bug.severity && bug.severity.toLowerCase().includes(severityFilter.toLowerCase()));
      
      return matchesSearch && matchesSeverity;
    });
  }, [bugs, searchQuery, severityFilter]);

  if (loading && bugs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-indigo-500"></span>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden font-sans text-[color:var(--text-primary)]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[color:var(--border-color)] bg-[color:var(--bg-primary)] flex flex-col z-20">
        <div className="p-6 flex items-center justify-between font-bold text-[length:var(--fs-card-title)] tracking-tight text-[color:var(--text-primary)]">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg">
              <CheckCircle2 size={16} />
            </div>
            Backlog UI
          </div>
          <button onClick={() => setIsConfiguringSheets(true)} className="text-[color:var(--text-secondary)] hover:text-[color:var(--sami-coral)] transition-colors" title="Configurar Google Sheets">
            <Settings size={18} />
          </button>
        </div>
        
        <div className="px-4 text-[length:var(--fs-meta)] font-semibold text-[color:var(--text-secondary)] mb-2 mt-4 tracking-wider uppercase">Views</div>
        <nav className="flex-1 px-3 space-y-1">
           <button onClick={() => setView('dashboard')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm' : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'}`}>
             <LayoutDashboard size={18} /> Analytics (Home)
           </button>
           <button onClick={() => setView('kanban')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view === 'kanban' ? 'bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm' : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'}`}>
             <Columns size={18} /> Board
           </button>
           <button onClick={() => setView('pipeline')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view === 'pipeline' ? 'bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm' : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'}`}>
             <Filter size={18} /> Pipeline CRM
           </button>
           <button onClick={() => setView('log')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view === 'log' ? 'bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm' : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'}`}>
             <MessageSquareText size={18} /> Log de Conversas
           </button>
           <button onClick={() => setView('resolved')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view === 'resolved' ? 'bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm' : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]'}`}>
             <CheckSquare size={18} /> Resolvidos
           </button>
        </nav>

        {/* Integration Status Indicator */}
        <div className="p-4 mt-auto">
          {accessToken ? (
            <div className="text-[length:var(--fs-badge)] bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] text-[color:var(--text-primary)] p-3 rounded-xl flex flex-col gap-1.5">
              <span className="font-semibold flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div> Sheets Sync On</span>
              <span className="text-[color:var(--text-secondary)] truncate" title={spreadsheetId}>{spreadsheetId || "Nenhuma planilha"}</span>
              <button onClick={() => loadBugsFromSheets()} className="text-[color:var(--sami-white)] bg-[color:var(--sami-coral)] hover:bg-[color:var(--sami-coral-light)] mt-1 px-3 py-1.5 rounded-lg transition-colors w-fit font-medium">Atualizar</button>
            </div>
          ) : (
            <div className="text-[length:var(--fs-badge)] bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] text-[color:var(--text-secondary)] p-3 rounded-xl">
              <span className="font-semibold block mb-2">Modo Offline (CSV)</span>
              <button 
                onClick={() => setIsConfiguringSheets(true)}
                className="w-full bg-[color:var(--bg-tertiary)] hover:bg-[color:var(--sami-gray-100)] text-[color:var(--text-primary)] py-1.5 rounded transition-colors text-center font-medium"
              >
                Conectar Google Sheets
              </button>
            </div>
          )}
        </div>
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        {/* Topbar */}
        <header className="h-[72px] border-b border-[color:var(--border-color)] flex items-center justify-between px-8 bg-[color:var(--bg-primary)]">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[color:var(--text-secondary)]">Workspace</span> 
            <span className="text-[color:var(--border-color)]">/</span> 
            <span className="text-[color:var(--text-primary)] font-semibold text-[length:var(--fs-subtitle)]">
              {accessToken ? 'Integração Google Sheets' : 'Product Bugs v7 (CSV Local)'}
            </span>
          </div>
          
          {view === 'kanban' && (
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={14} className="text-[color:var(--text-secondary)] group-focus-within:text-[color:var(--sami-coral)] transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Search tasks..."
                  className="bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] focus:border-[color:var(--sami-coral)] text-[color:var(--text-primary)] text-[length:var(--fs-subtitle)] rounded-lg pl-9 pr-4 py-2 w-64 outline-none transition-all placeholder:text-[color:var(--text-secondary)]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={14} className="text-[color:var(--text-secondary)]" />
                <select 
                  className="bg-transparent text-[color:var(--text-primary)] text-[length:var(--fs-subtitle)] font-medium outline-none cursor-pointer transition-colors [&>option]:bg-[color:var(--bg-primary)]"
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                >
                  <option value="Todos">All Priorities</option>
                  {Object.keys(SEVERITY_DOT_COLORS).map(severity => (
                    <option key={severity} value={severity}>{severity}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </header>

        {/* Board / Dashboard Area */}
        <main className="flex-1 overflow-hidden relative">
           {view === 'kanban' && (
              <div className="h-full overflow-x-auto overflow-y-hidden custom-scrollbar px-8 py-8 flex gap-6 items-start">
                {COLUMNS.map((colStatus) => (
                  <KanbanColumn
                    key={colStatus}
                    title={colStatus}
                    bugs={filteredBugs.filter(b => b.status === colStatus)}
                    onCardClick={setSelectedBug}
                  />
                ))}
                {/* Empty state "Add column" button matching the image */}
                <div className="min-w-[320px] h-[120px] rounded-[24px] border border-dashed border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-300 hover:border-white/20 hover:bg-white/[0.01] transition-all cursor-pointer shadow-sm">
                  + add another column
                </div>
              </div>
           )}
           {view === 'dashboard' && <Dashboard bugs={bugs} />}
           {view === 'resolved' && <ResolvedView bugs={bugs} />}
           {view === 'pipeline' && <PipelineCRMView />}
           {view === 'log' && <ConversationLogView />}
        </main>
      </div>
      
      <BugModal bug={selectedBug} onClose={() => setSelectedBug(null)} />

      {/* Sheets Config Modal */}
      {isConfiguringSheets && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#1a1d27] border border-white/10 rounded-[24px] p-8 max-w-md w-full shadow-2xl relative">
            <h3 className="text-xl font-bold text-white mb-2">Integração Google Sheets</h3>
            <p className="text-slate-400 text-sm mb-6">
              Conecte sua conta do Google e informe o ID da sua planilha para carregar os dados dinamicamente.
            </p>

            {sheetsError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6">
                {sheetsError}
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">ID da Planilha</label>
                <input 
                  type="text"
                  placeholder="Ex: 1BxiMvs0XRYFgwnAKBTO214..."
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-all placeholder:text-slate-600"
                  value={spreadsheetId}
                  onChange={(e) => setSpreadsheetId(e.target.value)}
                />
                <p className="text-[11px] text-slate-500 mt-2">
                  Você encontra esse ID na URL da sua planilha: docs.google.com/spreadsheets/d/<strong>[ESTE-ID-AQUI]</strong>/edit
                </p>
              </div>

              {!accessToken ? (
                <button
                  onClick={() => login()}
                  className="w-full flex items-center justify-center gap-3 bg-white text-slate-900 font-semibold py-3 px-4 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg>
                  Sign in with Google
                </button>
              ) : (
                <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl">
                  <CheckCircle2 size={18} />
                  <span className="text-sm font-semibold">Conta Conectada</span>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-white/5">
              <button 
                onClick={() => setIsConfiguringSheets(false)}
                className="px-5 py-2.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={() => {
                  setIsConfiguringSheets(false);
                  if (accessToken && spreadsheetId) {
                    loadBugsFromSheets();
                  }
                }}
                className="px-5 py-2.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-500/20 transition-all"
              >
                Salvar e Sincronizar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
