const Papa = require('papaparse');
const fs = require('fs');

const csvText = fs.readFileSync('public/backlog_bugs_v7.csv', 'utf8');
const results = Papa.parse(csvText, { header: true, skipEmptyLines: true });

const counts = {};
results.data.forEach(row => {
  const sev = (row['Grau']?.trim() || '—').replace(/^[🔴🟠🟡🟢]\s*/, '');
  counts[sev] = (counts[sev] || 0) + 1;
});
console.log(counts);
