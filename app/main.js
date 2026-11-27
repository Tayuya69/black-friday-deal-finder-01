// Bargain Beacon wiring — one job: read the controls and the URL, then render.
// Query params (?q=, ?category=, ?store=, ?min=, ?verdict=, ?sort=) preset the
// controls so a filtered view can be shared; the hash (#/deal/<id>) opens a deal.

import { DEALS } from './data.js';
import { applyFilters, discountPct, dollarsSaved } from './filters.js';
import { dealDetail, dealGrid, findDeal } from './render.js';

const app = document.getElementById('app');
const stats = document.getElementById('stats');
const count = document.getElementById('count');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const verdictSelect = document.getElementById('verdict');
const sortSelect = document.getElementById('sort');
const clearButton = document.getElementById('clear');

function fillOptions(select, values) {
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

fillOptions(categorySelect, [...new Set(DEALS.map((d) => d.category))].sort());
fillOptions(storeSelect, [...new Set(DEALS.map((d) => d.store))].sort());

const params = new URLSearchParams(window.location.search);
if (params.get('q')) searchInput.value = params.get('q');
if (params.get('category')) categorySelect.value = params.get('category');
if (params.get('store')) storeSelect.value = params.get('store');
if (params.get('min')) discountSelect.value = params.get('min');
if (params.get('verdict')) verdictSelect.value = params.get('verdict');
if (params.get('sort')) sortSelect.value = params.get('sort');

function readControls() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: discountSelect.value,
    verdict: verdictSelect.value,
    sort: sortSelect.value,
  };
}

function renderStats() {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const best = Math.max(...DEALS.map(discountPct));
  const avg = Math.round(DEALS.reduce((sum, d) => sum + discountPct(d), 0) / DEALS.length);
  const totalSaved = DEALS.reduce((sum, d) => sum + dollarsSaved(d), 0);
  stats.innerHTML =
    '<span><strong>' +
    DEALS.length +
    '</strong> deals checked</span>' +
    '<span><strong>' +
    stores +
    '</strong> stores</span>' +
    '<span><strong>' +
    avg +
    '%</strong> average discount</span>' +
    '<span><strong>-' +
    best +
    '%</strong> biggest cut</span>' +
    '<span><strong>$' +
    Math.round(totalSaved).toLocaleString('en-US') +
    '</strong> total savings if you bought one of each</span>';
}

function render() {
  const match = window.location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = findDeal(match[1]);
    app.innerHTML = deal ? dealDetail(deal) : '<p class="empty">That deal is not in the list.</p>';
    count.textContent = '';
    window.scrollTo(0, 0);
    return;
  }
  const shown = applyFilters(DEALS, readControls());
  app.innerHTML = dealGrid(shown);
  count.textContent =
    shown.length === DEALS.length
      ? 'Showing all ' + shown.length + ' deals, biggest discount first.'
      : 'Showing ' + shown.length + ' of ' + DEALS.length + ' deals.';
}

[searchInput, categorySelect, storeSelect, discountSelect, verdictSelect, sortSelect].forEach(
  (control) => control.addEventListener('input', render),
);

clearButton.addEventListener('click', () => {
  searchInput.value = '';
  categorySelect.value = '';
  storeSelect.value = '';
  discountSelect.value = '';
  verdictSelect.value = '';
  sortSelect.value = 'discount';
  render();
});

window.addEventListener('hashchange', render);

renderStats();
render();
