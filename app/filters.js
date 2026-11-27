// Search, filter and sort logic for the deal board. Pure functions over
// the DEALS array so the UI stays a thin shell.

import { bestOffer, discountPct } from './format.js';
import { dealScore } from './score.js';

export const DEFAULT_FILTERS = {
  query: '',
  category: 'all',
  store: 'all',
  verdict: 'all',
  minDiscount: 0,
  maxPrice: Infinity,
  sort: 'score',
};

export function allStores(deals) {
  const seen = new Set();
  for (const deal of deals) for (const offer of deal.offers) seen.add(offer.store);
  return [...seen].sort((a, b) => a.localeCompare(b));
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const haystack = [
    deal.name,
    deal.category,
    ...deal.offers.map((o) => o.store),
  ].join(' ').toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function applyFilters(deals, filters) {
  const out = deals.filter((deal) => {
    const offer = bestOffer(deal);
    if (filters.category !== 'all' && deal.category !== filters.category) return false;
    if (filters.store !== 'all' && !deal.offers.some((o) => o.store === filters.store)) return false;
    if (filters.verdict !== 'all' && deal.verdict !== filters.verdict) return false;
    if (discountPct(offer.now, offer.was) < filters.minDiscount) return false;
    if (offer.now > filters.maxPrice) return false;
    return matchesQuery(deal, filters.query);
  });
  return sortDeals(out, filters.sort);
}

export function sortDeals(deals, sort) {
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a),
    discount: (a, b) => {
      const oa = bestOffer(a); const ob = bestOffer(b);
      return discountPct(ob.now, ob.was) - discountPct(oa.now, oa.was);
    },
    'price-asc': (a, b) => bestOffer(a).now - bestOffer(b).now,
    'price-desc': (a, b) => bestOffer(b).now - bestOffer(a).now,
    savings: (a, b) => {
      const oa = bestOffer(a); const ob = bestOffer(b);
      return (ob.was - ob.now) - (oa.was - oa.now);
    },
  };
  return [...deals].sort(by[sort] ?? by.score);
}

export function topPicks(deals, count = 3) {
  return sortDeals(deals, 'score').slice(0, count);
}
