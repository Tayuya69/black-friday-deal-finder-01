// Deal filtering, searching and sorting — one job: turn the deal list plus the
// current controls into the ordered list the page shows.

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

export function money(value) {
  return '$' + value.toFixed(2).replace(/\.00$/, '');
}

export function applyFilters(deals, controls) {
  const query = (controls.query || '').trim().toLowerCase();
  const filtered = deals.filter((deal) => {
    if (query) {
      const haystack = (deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (controls.category && deal.category !== controls.category) return false;
    if (controls.store && deal.store !== controls.store) return false;
    if (controls.minDiscount && discountPct(deal) < Number(controls.minDiscount)) return false;
    if (controls.verdict && deal.verdict !== controls.verdict) return false;
    return true;
  });
  return sortDeals(filtered, controls.sort);
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  switch (sort) {
    case 'saving':
      return list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
    case 'price-asc':
      return list.sort((a, b) => a.sale - b.sale);
    case 'price-desc':
      return list.sort((a, b) => b.sale - a.sale);
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'discount':
    default:
      return list.sort((a, b) => discountPct(b) - discountPct(a));
  }
}

export const VERDICT_LABELS = {
  'new-low': 'NEW LOW',
  strong: 'STRONG PRICE',
  modest: 'MODEST CUT',
};

export function verdictLabel(verdict) {
  return VERDICT_LABELS[verdict] || verdict;
}
