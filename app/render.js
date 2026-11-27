// HTML builders for deal cards and the deal detail page.

import { CHECKED_AT, VERDICTS, CATEGORIES } from './deals.js';
import { money, discountPct, bestOffer, escapeHtml } from './format.js';
import { dealScore, scoreLabel } from './score.js';

export function categoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${escapeHtml(v.blurb)}">${escapeHtml(v.label)}</span>`;
}

function priceLine(offer) {
  const per = offer.per ? `<span class="per">${escapeHtml(offer.per)}</span>` : '';
  return `<span class="price-now">${money(offer.now)}</span>${per}
    <span class="price-was">${money(offer.was)}</span>
    <span class="price-off">−${discountPct(offer.now, offer.was)}%</span>`;
}

function alsoAtLine(deal, best) {
  const others = deal.offers.filter((o) => o !== best);
  if (!others.length) return '';
  const parts = others.map((o) => `${escapeHtml(o.store)} ${money(o.now)}`);
  return `<p class="also-at">Also at ${parts.join(' · ')}</p>`;
}

export function dealCard(deal) {
  const best = bestOffer(deal);
  const score = dealScore(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="cat-tag">${escapeHtml(categoryLabel(deal.category))}</span>
      ${verdictBadge(deal)}
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <p class="card-store">at <strong>${escapeHtml(best.store)}</strong></p>
    <p class="card-price">${priceLine(best)}</p>
    ${alsoAtLine(deal, best)}
    <p class="card-evidence">${escapeHtml(deal.evidence)}</p>
    <div class="card-foot">
      <span class="score" title="DealScope score: discount size, dollars saved, and how much we trust the cut">Score ${score} · ${scoreLabel(score)}</span>
      <a class="store-link" href="${escapeHtml(best.url)}" target="_blank" rel="noopener">View at ${escapeHtml(best.store)} →</a>
    </div>
    <p class="card-checked">Price checked ${CHECKED_AT} · read at ${escapeHtml(deal.source)}</p>
  </article>`;
}

export function topPickCard(deal, rank) {
  const best = bestOffer(deal);
  return `<article class="pick">
    <span class="pick-rank">#${rank}</span>
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <p class="pick-price">${priceLine(best)}</p>
    <p class="pick-meta">${escapeHtml(best.store)} · ${verdictBadge(deal)} · Score ${dealScore(deal)}</p>
  </article>`;
}

function offerRow(offer, isBest) {
  const per = offer.per ? ` <span class="per">${escapeHtml(offer.per)}</span>` : '';
  return `<tr class="${isBest ? 'best-row' : ''}">
    <td>${escapeHtml(offer.store)}${isBest ? ' <span class="best-tag">lowest</span>' : ''}</td>
    <td class="num"><strong>${money(offer.now)}</strong>${per}</td>
    <td class="num was">${money(offer.was)}</td>
    <td class="num">−${discountPct(offer.now, offer.was)}%</td>
    <td class="num">${money(offer.was - offer.now)}</td>
    <td><a href="${escapeHtml(offer.url)}" target="_blank" rel="noopener">View deal →</a></td>
  </tr>`;
}

export function dealDetail(deal) {
  const best = bestOffer(deal);
  const sorted = [...deal.offers].sort((a, b) => a.now - b.now);
  const spread = deal.offers.length > 1
    ? `<p class="spread">Price spread across stores: <strong>${money(sorted[sorted.length - 1].now - sorted[0].now)}</strong> between the cheapest (${escapeHtml(sorted[0].store)}) and the dearest (${escapeHtml(sorted[sorted.length - 1].store)}).</p>`
    : '';
  return `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a> · ${escapeHtml(categoryLabel(deal.category))}</p>
    <h2>${escapeHtml(deal.name)}</h2>
    <p class="detail-verdict">${verdictBadge(deal)} <span class="score">DealScope score ${dealScore(deal)} · ${scoreLabel(dealScore(deal))}</span></p>
    <p class="detail-price">${priceLine(best)} <span class="at-store">at ${escapeHtml(best.store)}</span></p>
    <section class="evidence-box">
      <h3>Is it really a deal?</h3>
      <p>${escapeHtml(deal.evidence)}</p>
      <p class="verdict-meaning"><strong>${escapeHtml(VERDICTS[deal.verdict].label)}:</strong> ${escapeHtml(VERDICTS[deal.verdict].blurb)}</p>
    </section>
    <h3>Every price we checked</h3>
    <div class="table-wrap"><table class="offers">
      <thead><tr><th>Store</th><th class="num">Sale price</th><th class="num">Usual price</th><th class="num">Discount</th><th class="num">You save</th><th></th></tr></thead>
      <tbody>${sorted.map((o) => offerRow(o, o === best)).join('')}</tbody>
    </table></div>
    ${spread}
    <p class="detail-checked">Prices checked ${CHECKED_AT}. Read at: ${escapeHtml(deal.source)}. Prices and stock can change — the store page has the final word.</p>
    <p><a class="cta" href="${escapeHtml(best.url)}" target="_blank" rel="noopener">Get it at ${escapeHtml(best.store)} for ${money(best.now)} →</a></p>
  </article>`;
}
