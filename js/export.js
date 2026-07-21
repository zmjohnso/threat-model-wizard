function buildReportText(result) {
  const lines = [];
  lines.push('# Personal Threat Model Report');
  lines.push('');
  lines.push(`Generated: ${new Date().toLocaleString()}`);
  lines.push('');
  lines.push(`Tier(s) reached: ${result.tiers.map((t) => TIER_LABELS[t]).join(', ')}`);
  lines.push('');

  const grouped = groupItemsByTier(result.items);
  for (const tier of Object.keys(grouped)) {
    lines.push(`## ${TIER_LABELS[tier]}`);
    lines.push('');
    for (const item of grouped[tier]) {
      lines.push(`- [ ] ${item.title}`);
      lines.push(`  ${item.why}`);
      lines.push('');
    }
  }

  lines.push('---');
  lines.push('Generated locally by the Personal Threat Model Wizard. Nothing here was ever sent to a server.');

  return lines.join('\n');
}

function downloadReport(result) {
  const text = buildReportText(result);
  const blob = new Blob([text], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'threat-model-report.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
