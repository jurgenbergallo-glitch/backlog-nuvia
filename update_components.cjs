const fs = require('fs');
const glob = require('glob');

const files = [
  'src/components/Dashboard.tsx',
  'src/components/ResolvedView.tsx',
  'src/components/PipelineCRMView.tsx',
  'src/components/ConversationLogView.tsx',
  'src/components/KanbanColumn.tsx',
  'src/components/KanbanCard.tsx',
  'src/components/BugModal.tsx'
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let code = fs.readFileSync(file, 'utf8');

  // Convert cards background and borders
  code = code.replace(/bg-white\/\[0\.02\]/g, 'bg-[color:var(--bg-primary)]');
  code = code.replace(/border-white\/\[0\.04\]/g, 'border-[color:var(--border-color)]');
  code = code.replace(/border-t-white\/\[0\.08\]/g, '');
  code = code.replace(/backdrop-blur-xl/g, ''); // Remove glassmorphism

  // Fix texts
  code = code.replace(/text-slate-100/g, 'text-[color:var(--text-primary)]');
  code = code.replace(/text-slate-200/g, 'text-[color:var(--text-primary)]');
  code = code.replace(/text-slate-300/g, 'text-[color:var(--text-primary)]');
  code = code.replace(/text-slate-400/g, 'text-[color:var(--text-secondary)]');
  code = code.replace(/text-slate-500/g, 'text-[color:var(--text-secondary)]');
  
  // Specific border colors
  code = code.replace(/border-white\/5/g, 'border-[color:var(--border-color)]');
  code = code.replace(/border-white\/10/g, 'border-[color:var(--border-color)]');
  code = code.replace(/bg-white\/5/g, 'bg-[color:var(--bg-tertiary)]');
  code = code.replace(/bg-white\/10/g, 'bg-[color:var(--sami-gray-100)]');
  
  code = code.replace(/bg-black\/20/g, 'bg-[color:var(--bg-secondary)]');
  code = code.replace(/bg-black\/30/g, 'bg-[color:var(--bg-secondary)]');
  code = code.replace(/bg-black\/40/g, 'bg-[color:var(--bg-tertiary)]');
  
  // Fix hover states
  code = code.replace(/hover:bg-white\/\[0\.04\]/g, 'hover:bg-[color:var(--bg-secondary)]');
  code = code.replace(/hover:bg-white\/5/g, 'hover:bg-[color:var(--bg-secondary)]');
  code = code.replace(/hover:border-white\/\[0\.1\]/g, 'hover:border-[color:var(--sami-coral)]');
  code = code.replace(/focus:border-white\/\[0\.2\]/g, 'focus:border-[color:var(--sami-coral)]');
  code = code.replace(/focus:bg-white\/\[0\.05\]/g, 'focus:bg-[color:var(--bg-primary)]');
  
  // Modals
  code = code.replace(/bg-\[\#1a1d27\]/g, 'bg-[color:var(--bg-primary)]');
  code = code.replace(/bg-black\/60/g, 'bg-[color:var(--sami-gray-800)]/60');
  
  // Kanban columns
  code = code.replace(/bg-white\/\[0\.01\]/g, 'bg-[color:var(--bg-secondary)]');
  code = code.replace(/bg-white\/\[0\.03\]/g, 'bg-[color:var(--bg-primary)]');
  code = code.replace(/bg-\[\#0a0d14\]/g, 'bg-[color:var(--bg-tertiary)]');
  
  // Recharts text colors in Tooltip
  code = code.replace(/color: '#e2e8f0'/g, "color: 'var(--text-primary)'");
  code = code.replace(/color: '#94a3b8'/g, "color: 'var(--text-secondary)'");
  code = code.replace(/backgroundColor: 'rgba\(15, 17, 26, 0.9\)'/g, "backgroundColor: 'var(--bg-primary)'");
  code = code.replace(/border: '1px solid rgba\(255,255,255,0.1\)'/g, "border: '1px solid var(--border-color)'");

  // CRM specific
  code = code.replace(/bg-\[\#1a1d27\]/g, 'bg-[color:var(--bg-primary)]'); // CRM selects and funnel background
  code = code.replace(/bg-\[\#0f111a\]/g, 'bg-[color:var(--bg-primary)]'); // CRM badges
  
  // Table head
  code = code.replace(/bg-black\/20/g, 'bg-[color:var(--bg-tertiary)]');
  
  fs.writeFileSync(file, code);
});
