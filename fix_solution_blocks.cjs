const fs = require('fs');

function fixBugModal() {
  let code = fs.readFileSync('src/components/BugModal.tsx', 'utf8');
  
  // Restore the solution block 1 (when there is a solution)
  code = code.replace(/className="bg-emerald-50 text-emerald-900 rounded-2xl p-5/g, 'className="bg-emerald-500/10 text-emerald-700 rounded-2xl p-5');
  code = code.replace(/CheckCircle2 className="text-emerald-600/g, 'CheckCircle2 className="text-emerald-600');
  
  // Restore the solution block 2 (when "nenhuma")
  code = code.replace(/className="bg-white\/80 backdrop-blur-xl rounded-2xl p-5 text-sm leading-relaxed border border-\[color:var\(--border-color\)] text-\[color:var\(--text-primary\)] font-medium italic"/g, 'className="bg-white/50 backdrop-blur-md rounded-2xl p-5 text-sm leading-relaxed border border-[color:var(--border-color)] text-[color:var(--text-primary)] font-medium italic"');

  fs.writeFileSync('src/components/BugModal.tsx', code);
}

function fixResolvedView() {
  let code = fs.readFileSync('src/components/ResolvedView.tsx', 'utf8');
  
  // Restore solution block background
  code = code.replace(/bg-red-50 p-4 rounded-xl border border-\[color:var\(--border-color\)] text-sm text-\[color:var\(--text-primary\)] font-medium italic/g, 'bg-[color:var(--bg-secondary)] p-4 rounded-xl border border-[color:var(--border-color)] text-sm text-[color:var(--text-primary)] font-medium italic');
  
  fs.writeFileSync('src/components/ResolvedView.tsx', code);
}

fixBugModal();
fixResolvedView();
