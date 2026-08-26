const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Container
code = code.replace(
  '<div className="flex h-screen overflow-hidden font-sans text-slate-200">',
  '<div className="flex h-screen overflow-hidden font-sans text-[color:var(--text-primary)]">'
);

// Sidebar background
code = code.replace(
  '<aside className="w-64 border-r border-white/5 bg-[#0b0f19]/80 backdrop-blur-2xl flex flex-col z-20">',
  '<aside className="w-64 border-r border-[color:var(--border-color)] bg-[color:var(--bg-primary)] flex flex-col z-20">'
);

// Sidebar text colors
code = code.replace(
  '<div className="p-6 flex items-center justify-between font-bold text-lg tracking-tight">',
  '<div className="p-6 flex items-center justify-between font-bold text-[length:var(--fs-card-title)] tracking-tight text-[color:var(--text-primary)]">'
);

// Settings icon
code = code.replace(
  '<button onClick={() => setIsConfiguringSheets(true)} className="text-slate-400 hover:text-white transition-colors" title="Configurar Google Sheets">',
  '<button onClick={() => setIsConfiguringSheets(true)} className="text-[color:var(--text-secondary)] hover:text-[color:var(--sami-coral)] transition-colors" title="Configurar Google Sheets">'
);

// Views label
code = code.replace(
  '<div className="px-4 text-xs font-semibold text-slate-500 mb-2 mt-4 tracking-wider uppercase">Views</div>',
  '<div className="px-4 text-[length:var(--fs-meta)] font-semibold text-[color:var(--text-secondary)] mb-2 mt-4 tracking-wider uppercase">Views</div>'
);

// Nav buttons
const inactiveClass = "text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--bg-tertiary)]";
const activeClass = "bg-[color:var(--sami-coral-bg)] text-[color:var(--sami-red-dark)] border-l-4 border-[color:var(--sami-coral)] rounded-l-none -ml-3 pl-6 shadow-sm";
const oldInactive = "text-slate-400 hover:text-white hover:bg-white/5";
const oldActiveDashboard = "bg-white/10 text-white shadow-sm";
const oldActiveKanban = "bg-white/10 text-white shadow-sm";
const oldActivePipeline = "bg-white/10 text-indigo-400 shadow-sm";
const oldActiveLog = "bg-white/10 text-blue-400 shadow-sm";
const oldActiveResolved = "bg-white/10 text-emerald-400 shadow-sm";

const oldInactivePipeline = "text-slate-400 hover:text-indigo-400 hover:bg-white/5";
const oldInactiveLog = "text-slate-400 hover:text-blue-400 hover:bg-white/5";
const oldInactiveResolved = "text-slate-400 hover:text-emerald-400 hover:bg-white/5";

code = code.replace(oldActiveDashboard, activeClass);
code = code.replace(oldActiveKanban, activeClass);
code = code.replace(oldActivePipeline, activeClass);
code = code.replace(oldActiveLog, activeClass);
code = code.replace(oldActiveResolved, activeClass);

code = code.split(oldInactive).join(inactiveClass);
code = code.split(oldInactivePipeline).join(inactiveClass);
code = code.split(oldInactiveLog).join(inactiveClass);
code = code.split(oldInactiveResolved).join(inactiveClass);

// Integration status
code = code.replace(
  '<div className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded-xl flex flex-col gap-1.5">',
  '<div className="text-[length:var(--fs-badge)] bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] text-[color:var(--text-primary)] p-3 rounded-xl flex flex-col gap-1.5">'
);
code = code.replace(
  '<span className="text-emerald-500/70 truncate opacity-80" title={spreadsheetId}>{spreadsheetId || "Nenhuma planilha"}</span>',
  '<span className="text-[color:var(--text-secondary)] truncate" title={spreadsheetId}>{spreadsheetId || "Nenhuma planilha"}</span>'
);
code = code.replace(
  '<button onClick={() => loadBugsFromSheets()} className="text-emerald-300 hover:text-white mt-1 bg-emerald-500/20 px-2 py-1 rounded transition-colors w-fit">Atualizar</button>',
  '<button onClick={() => loadBugsFromSheets()} className="text-[color:var(--sami-white)] bg-[color:var(--sami-coral)] hover:bg-[color:var(--sami-coral-light)] mt-1 px-3 py-1.5 rounded-lg transition-colors w-fit font-medium">Atualizar</button>'
);

code = code.replace(
  '<div className="text-xs bg-white/5 border border-white/10 text-slate-400 p-3 rounded-xl">',
  '<div className="text-[length:var(--fs-badge)] bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] text-[color:var(--text-secondary)] p-3 rounded-xl">'
);
code = code.replace(
  '<button \n                onClick={() => setIsConfiguringSheets(true)}\n                className="w-full bg-white/10 hover:bg-white/20 text-white py-1.5 rounded transition-colors text-center"',
  '<button \n                onClick={() => setIsConfiguringSheets(true)}\n                className="w-full bg-[color:var(--bg-tertiary)] hover:bg-[color:var(--sami-gray-100)] text-[color:var(--text-primary)] py-1.5 rounded transition-colors text-center font-medium"'
);

// Topbar
code = code.replace(
  '<header className="h-[72px] border-b border-white/5 flex items-center justify-between px-8 bg-transparent">',
  '<header className="h-[72px] border-b border-[color:var(--border-color)] flex items-center justify-between px-8 bg-[color:var(--bg-primary)]">'
);
code = code.replace(
  '<span className="text-slate-500">Workspace</span>',
  '<span className="text-[color:var(--text-secondary)]">Workspace</span>'
);
code = code.replace(
  '<span className="text-slate-600">/</span>',
  '<span className="text-[color:var(--border-color)]">/</span>'
);
code = code.replace(
  '<span className="text-slate-200 font-medium">',
  '<span className="text-[color:var(--text-primary)] font-semibold text-[length:var(--fs-subtitle)]">'
);

// Search inside App.tsx (Topbar)
code = code.replace(
  'bg-white/[0.03] border border-white/[0.05] hover:border-white/[0.1] focus:border-white/[0.2] focus:bg-white/[0.05] text-slate-200 text-sm rounded-lg pl-9 pr-4 py-2 w-64 outline-none transition-all placeholder:text-slate-500',
  'bg-[color:var(--bg-secondary)] border border-[color:var(--border-color)] focus:border-[color:var(--sami-coral)] text-[color:var(--text-primary)] text-[length:var(--fs-subtitle)] rounded-lg pl-9 pr-4 py-2 w-64 outline-none transition-all placeholder:text-[color:var(--text-secondary)]'
);
code = code.replace(
  '<Search size={14} className="text-slate-500 group-focus-within:text-slate-300 transition-colors" />',
  '<Search size={14} className="text-[color:var(--text-secondary)] group-focus-within:text-[color:var(--sami-coral)] transition-colors" />'
);

code = code.replace(
  '<Filter size={14} className="text-slate-500" />',
  '<Filter size={14} className="text-[color:var(--text-secondary)]" />'
);
code = code.replace(
  'bg-transparent text-slate-300 text-sm font-medium outline-none cursor-pointer hover:text-white transition-colors [&>option]:bg-[#1a1d27]',
  'bg-transparent text-[color:var(--text-primary)] text-[length:var(--fs-subtitle)] font-medium outline-none cursor-pointer transition-colors [&>option]:bg-[color:var(--bg-primary)]'
);

fs.writeFileSync('src/App.tsx', code);
