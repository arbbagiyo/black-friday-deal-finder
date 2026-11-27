// Deal score: one number so shoppers can sort "best first".
// It blends the size of the cut with how much we trust it (the verdict):
// a huge discount on an inflated list price should not outrank a smaller
// cut to a genuine new low.

import { bestOffer, discountPct } from './format.js';

const VERDICT_WEIGHT = {
  'new-low': 1.25,
  strong: 1.1,
  routine: 0.85,
  inflated: 0.55,
};

export function dealScore(deal) {
  const offer = bestOffer(deal);
  const pct = discountPct(offer.now, offer.was);
  const weight = VERDICT_WEIGHT[deal.verdict] ?? 1;
  // Dollars saved matter too, but with diminishing returns (log scale),
  // so a $5,000 TV cut does not bury every sub-$100 steal.
  const saved = Math.max(0, offer.was - offer.now);
  const savedBonus = Math.log10(saved + 1) * 4;
  return Math.round((pct * weight + savedBonus) * 10) / 10;
}

export function scoreLabel(score) {
  if (score >= 75) return 'Exceptional';
  if (score >= 55) return 'Great';
  if (score >= 35) return 'Good';
  return 'Fair';
}
