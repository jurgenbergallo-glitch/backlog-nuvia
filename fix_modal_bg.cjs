const fs = require('fs');

let code = fs.readFileSync('src/components/BugModal.tsx', 'utf8');

// The modal box itself: 
code = code.replace(/bg-\[color:var\(--sami-white\)\]/g, 'bg-[color:var(--sami-gray-100)]');

// The solution boxes inside (make them white to stand out from the gray background):
code = code.replace(/bg-\[color:var\(--bg-secondary\)\]/g, 'bg-[color:var(--sami-white)]');

// The metadata grid inside (make it white):
// Current: <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8  p-5 rounded-2xl border border-[color:var(--border-color)]">
code = code.replace(/<div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8  p-5 rounded-2xl border border-\[color:var\(--border-color\)\]">/g, 
  '<div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8 bg-[color:var(--sami-white)] p-5 rounded-2xl border border-[color:var(--border-color)]">');

fs.writeFileSync('src/components/BugModal.tsx', code);
