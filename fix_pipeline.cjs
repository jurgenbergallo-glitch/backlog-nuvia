const fs = require('fs');

let code = fs.readFileSync('src/components/PipelineCRMView.tsx', 'utf8');

// 1. Funnel stages top border colors
code = code.replace(/color: 'border-slate-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-blue-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-indigo-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-purple-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-fuchsia-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-pink-500'/g, "color: 'border-[color:var(--sami-coral)]'");
code = code.replace(/color: 'border-emerald-500'/g, "color: 'border-[color:var(--sami-coral)]'");

// 2. Table text colors
code = code.replace(/text-blue-200/g, 'text-[color:var(--text-primary)]');
code = code.replace(/text-indigo-200/g, 'text-[color:var(--text-primary)]');
code = code.replace(/text-purple-200/g, 'text-[color:var(--text-primary)]');
code = code.replace(/text-fuchsia-200/g, 'text-[color:var(--text-primary)]');
code = code.replace(/text-pink-200/g, 'text-[color:var(--text-primary)]');
code = code.replace(/text-emerald-400 font-bold/g, 'text-[color:var(--text-primary)] font-bold');
code = code.replace(/text-red-400/g, 'text-[color:var(--text-secondary)]');

// 3. Arrow badges
code = code.replace(/text-indigo-300/g, 'text-[color:var(--sami-coral)]');

// 4. Header Icon
code = code.replace(/text-indigo-500/g, 'text-[color:var(--sami-coral)]');

fs.writeFileSync('src/components/PipelineCRMView.tsx', code);
