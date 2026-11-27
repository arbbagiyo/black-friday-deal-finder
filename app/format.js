// Small formatting helpers shared by the renderers.

export function money(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '$0';
  return '$' + n.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function discountPct(now, was) {
  if (!was || was <= 0) return 0;
  return Math.round((1 - now / was) * 100);
}

export function bestOffer(deal) {
  return deal.offers.reduce((a, b) => (b.now < a.now ? b : a), deal.offers[0]);
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
