export function formatCurrency(n: number | null | undefined): string {
  if (n === null || n === undefined || isNaN(n)) return '—';
  if (n >= 1e6)
    return 'R$' + new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n / 1e6) + 'M';
  if (n >= 1e3)
    return 'R$' + new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0 }).format(n / 1e3) + 'k';
  return 'R$' + new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0 }).format(n);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('pt-BR').format(Math.round(n));
}

export function formatPibPct(val: number): string {
  if (val >= 1) return val.toFixed(1) + '%';
  return val.toFixed(2) + '%';
}

export function pibLabel(val: number): string {
  if (val >= 5) return 'Metrópole Nacional (' + formatPibPct(val) + ' do PIB BR)';
  if (val >= 1) return 'Grande Metrópole (' + formatPibPct(val) + ' do PIB BR)';
  if (val >= 0.3) return 'Metrópole Regional (' + formatPibPct(val) + ' do PIB BR)';
  return 'Cidade Média (' + formatPibPct(val) + ' do PIB BR)';
}
