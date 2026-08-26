const fs = require('fs');

let code = fs.readFileSync('src/components/BugModal.tsx', 'utf8');

// Change the green solution block
code = code.replace(/bg-emerald-500\/10 text-emerald-700 rounded-2xl p-5 text-sm leading-relaxed border border-emerald-200/g, 'bg-[color:var(--bg-secondary)] text-[color:var(--text-primary)] rounded-2xl p-5 text-sm leading-relaxed border border-[color:var(--border-color)]');
code = code.replace(/text-emerald-600/g, 'text-[color:var(--sami-coral)]');

// Change the "nenhuma" solution block
code = code.replace(/bg-white\/50 backdrop-blur-md rounded-2xl p-5 text-sm leading-relaxed border border-\[color:var\(--border-color\)\] text-\[color:var\(--text-primary\)\] font-medium italic/g, 'bg-[color:var(--bg-secondary)] rounded-2xl p-5 text-sm leading-relaxed border border-[color:var(--border-color)] text-[color:var(--text-primary)] font-medium italic');

// Make the modal background solid white just in case
code = code.replace(/bg-white\/80 backdrop-blur-xl\/95 backdrop-blur-3xl/g, 'bg-[color:var(--sami-white)]');

fs.writeFileSync('src/components/BugModal.tsx', code);
