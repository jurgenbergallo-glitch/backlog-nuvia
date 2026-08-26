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

  // Change cards background back to transparent white and add backdrop-blur
  code = code.replace(/bg-\[color:var\(--bg-primary\)]/g, 'bg-white/80 backdrop-blur-xl');
  
  // Decrease shadows
  code = code.replace(/shadow-2xl/g, 'shadow-sm');
  code = code.replace(/shadow-lg/g, 'shadow-sm');

  // Specific fix for "Solução adotada" block in ResolvedView & BugModal
  code = code.replace(/bg-\[color:var\(--bg-secondary\)] p-4 rounded-xl/g, 'bg-red-50 p-4 rounded-xl');
  code = code.replace(/text-\[color:var\(--text-secondary\)] italic/g, 'text-[color:var(--text-primary)] font-medium italic');
  code = code.replace(/text-\[color:var\(--text-secondary\)] mt-2 italic/g, 'text-[color:var(--text-primary)] mt-2 font-medium italic');

  fs.writeFileSync(file, code);
});
