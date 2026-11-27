// Deal card and detail rendering — one job: turn deals into HTML.
// No network loads here: the "art" is a CSS tile with the category initials.

import { CHECKED_LABEL, DEALS } from './data.js';
import { discountPct, dollarsSaved, money, verdictLabel } from './filters.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initials(category) {
  return category
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return (
    '<article class="card" data-id="' +
    esc(deal.id) +
    '">' +
    '<div class="tile tile-' +
    esc(deal.category.toLowerCase().replace(/[^a-z]+/g, '-')) +
    '" aria-hidden="true">' +
    esc(initials(deal.category)) +
    '</div>' +
    '<div class="card-body">' +
    '<div class="card-top"><span class="store">' +
    esc(deal.store) +
    '</span><span class="category">' +
    esc(deal.category) +
    '</span></div>' +
    '<h3><a href="#/deal/' +
    esc(deal.id) +
    '">' +
    esc(deal.name) +
    '</a></h3>' +
    '<p class="prices"><span class="sale">' +
    money(deal.sale) +
    '</span> <span class="usual">' +
    money(deal.usual) +
    '</span> <span class="pct">-' +
    pct +
    '%</span></p>' +
    '<p class="saved">You save ' +
    money(dollarsSaved(deal)) +
    '</p>' +
    '<p class="verdict verdict-' +
    esc(deal.verdict) +
    '">' +
    esc(verdictLabel(deal.verdict)) +
    '</p>' +
    '<p class="evidence">' +
    esc(deal.evidence) +
    '</p>' +
    (deal.note ? '<p class="note">' + esc(deal.note) + '</p>' : '') +
    '<p class="checked">' +
    esc(CHECKED_LABEL) +
    ' · Source: ' +
    esc(deal.source) +
    '</p>' +
    '<a class="buy" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    ' &rarr;</a>' +
    '</div></article>'
  );
}

export function dealGrid(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deals match those filters. Clear the search or widen the filters.</p>';
  }
  return '<div class="grid">' + deals.map(dealCard).join('') + '</div>';
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  return (
    '<div class="detail">' +
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<div class="detail-head"><span class="store">' +
    esc(deal.store) +
    '</span><span class="category">' +
    esc(deal.category) +
    '</span></div>' +
    '<h2>' +
    esc(deal.name) +
    '</h2>' +
    '<p class="prices big"><span class="sale">' +
    money(deal.sale) +
    '</span> <span class="usual">' +
    money(deal.usual) +
    '</span> <span class="pct">-' +
    pct +
    '%</span></p>' +
    '<p class="saved">You save ' +
    money(dollarsSaved(deal)) +
    ' (' +
    pct +
    '% off the usual price of ' +
    money(deal.usual) +
    ').</p>' +
    '<p class="verdict verdict-' +
    esc(deal.verdict) +
    '">' +
    esc(verdictLabel(deal.verdict)) +
    '</p>' +
    '<p class="evidence">' +
    esc(deal.evidence) +
    '</p>' +
    (deal.note ? '<p class="note">' + esc(deal.note) + '</p>' : '') +
    '<h3>How this price was checked</h3>' +
    '<p class="checked">' +
    esc(CHECKED_LABEL) +
    '. Price read from the deals source named below, which names ' +
    esc(deal.store) +
    ' as the store. Prices can change during Black Friday — check the store page before you buy.</p>' +
    '<p class="source">Source: ' +
    esc(deal.source) +
    '</p>' +
    '<a class="buy" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    ' &rarr;</a>' +
    '</div>'
  );
}

export function findDeal(id) {
  return DEALS.find((deal) => deal.id === id);
}
