// DealScope bootstrap: hash routing (#/ board, #/deal/<id> detail),
// filter state mirrored into the hash so views are shareable and
// screenshot-able, and the board render loop.

import { DEALS, CATEGORIES, VERDICTS } from './deals.js';
import { DEFAULT_FILTERS, applyFilters, allStores, topPicks } from './filters.js';
import { dealCard, topPickCard, dealDetail } from './render.js';

const boardEl = document.getElementById('board');
const picksEl = document.getElementById('picks');
const detailEl = document.getElementById('detail');
const countEl = document.getElementById('result-count');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('filter-category');
const storeEl = document.getElementById('filter-store');
const verdictEl = document.getElementById('filter-verdict');
const discountEl = document.getElementById('filter-discount');
const sortEl = document.getElementById('filter-sort');
const resetEl = document.getElementById('filter-reset');

function fillSelect(select, options, allLabel) {
  select.innerHTML = `<option value="all">${allLabel}</option>` +
    options.map((o) => `<option value="${o.value}">${o.label}</option>`).join('');
}

fillSelect(categoryEl, CATEGORIES.map((c) => ({ value: c.id, label: c.label })), 'All categories');
fillSelect(storeEl, allStores(DEALS).map((s) => ({ value: s, label: s })), 'All stores');
fillSelect(verdictEl, Object.entries(VERDICTS).map(([id, v]) => ({ value: id, label: v.label })), 'Any verdict');

function filtersFromHash() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, queryString] = hash.split('?');
  const params = new URLSearchParams(queryString ?? '');
  const filters = { ...DEFAULT_FILTERS };
  if (params.has('q')) filters.query = params.get('q');
  if (params.has('cat')) filters.category = params.get('cat');
  if (params.has('store')) filters.store = params.get('store');
  if (params.has('verdict')) filters.verdict = params.get('verdict');
  if (params.has('min')) filters.minDiscount = Number(params.get('min')) || 0;
  if (params.has('sort')) filters.sort = params.get('sort');
  return { path: path ?? '', filters };
}

function syncControls(filters) {
  searchEl.value = filters.query;
  categoryEl.value = filters.category;
  storeEl.value = filters.store;
  verdictEl.value = filters.verdict;
  discountEl.value = String(filters.minDiscount);
  sortEl.value = filters.sort;
}

function renderBoard(filters) {
  const results = applyFilters(DEALS, filters);
  countEl.textContent = results.length === DEALS.length
    ? `Showing all ${DEALS.length} checked deals`
    : `${results.length} of ${DEALS.length} deals match`;
  boardEl.innerHTML = results.length
    ? results.map(dealCard).join('')
    : `<div class="empty"><h3>No deals match those filters</h3><p>Try a wider discount range or clear the search.</p></div>`;
  detailEl.hidden = true;
  boardEl.hidden = false;
  picksEl.hidden = false;
}

function renderPicks() {
  picksEl.innerHTML = `<h2 class="picks-title">Best of the board</h2><div class="picks-row">` +
    topPicks(DEALS, 3).map((d, i) => topPickCard(d, i + 1)).join('') + `</div>`;
}

function render() {
  const { path, filters } = filtersFromHash();
  if (path.startsWith('deal/')) {
    const deal = DEALS.find((d) => d.id === path.slice('deal/'.length));
    if (deal) {
      detailEl.innerHTML = dealDetail(deal);
      detailEl.hidden = false;
      boardEl.hidden = true;
      picksEl.hidden = true;
      window.scrollTo(0, 0);
      window.__shotReady = true;
      return;
    }
  }
  syncControls(filters);
  renderBoard(filters);
  window.__shotReady = true;
}

function pushFilters() {
  const params = new URLSearchParams();
  if (searchEl.value.trim()) params.set('q', searchEl.value.trim());
  if (categoryEl.value !== 'all') params.set('cat', categoryEl.value);
  if (storeEl.value !== 'all') params.set('store', storeEl.value);
  if (verdictEl.value !== 'all') params.set('verdict', verdictEl.value);
  if (discountEl.value !== '0') params.set('min', discountEl.value);
  if (sortEl.value !== 'score') params.set('sort', sortEl.value);
  const qs = params.toString();
  history.replaceState(null, '', qs ? `#/?${qs}` : '#/');
  renderBoard({ ...DEFAULT_FILTERS, ...filtersFromHash().filters });
}

for (const el of [categoryEl, storeEl, verdictEl, discountEl, sortEl]) {
  el.addEventListener('change', pushFilters);
}
let searchTimer;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(pushFilters, 150);
});
resetEl.addEventListener('click', () => {
  history.replaceState(null, '', '#/');
  render();
});
window.addEventListener('hashchange', render);

renderPicks();
render();
