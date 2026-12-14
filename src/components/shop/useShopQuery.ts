'use client';

import * as React from 'react';
import type { CategoryId } from '@/lib/data';

export const sortOptions = [
  { id: 'default', label: 'Default' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
  { id: 'sale', label: 'Biggest discount' },
] as const;
export type SortId = (typeof sortOptions)[number]['id'];

export const perPageOptions = [8, 16, 24, 32] as const;

export type ShopQuery = {
  page: number;
  show: number;
  sort: SortId;
  view: 'grid' | 'list';
  categories: CategoryId[];
  sale: boolean;
  fresh: boolean;
  min: number | null;
  max: number | null;
};

export const defaultQuery: ShopQuery = {
  page: 1,
  show: 16,
  sort: 'default',
  view: 'grid',
  categories: [],
  sale: false,
  fresh: false,
  min: null,
  max: null,
};

function parse(search: string): ShopQuery {
  const p = new URLSearchParams(search);
  const num = (key: string) => {
    const v = Number(p.get(key));
    return p.has(key) && Number.isFinite(v) && v >= 0 ? v : null;
  };
  const show = num('show');
  const sort = p.get('sort') as SortId | null;
  return {
    page: Math.max(1, Math.floor(num('page') ?? 1)),
    show: show && (perPageOptions as readonly number[]).includes(show) ? show : defaultQuery.show,
    sort: sort && sortOptions.some((o) => o.id === sort) ? sort : 'default',
    view: p.get('view') === 'list' ? 'list' : 'grid',
    categories: (p.get('category')?.split(',').filter(Boolean) ?? []) as CategoryId[],
    sale: p.get('sale') === '1',
    fresh: p.get('new') === '1',
    min: num('min'),
    max: num('max'),
  };
}

function serialize(q: ShopQuery) {
  const p = new URLSearchParams();
  if (q.categories.length) p.set('category', q.categories.join(','));
  if (q.sale) p.set('sale', '1');
  if (q.fresh) p.set('new', '1');
  if (q.min != null) p.set('min', String(q.min));
  if (q.max != null) p.set('max', String(q.max));
  if (q.sort !== defaultQuery.sort) p.set('sort', q.sort);
  if (q.show !== defaultQuery.show) p.set('show', String(q.show));
  if (q.view !== defaultQuery.view) p.set('view', q.view);
  if (q.page > 1) p.set('page', String(q.page));
  const s = p.toString();
  return s ? `?${s.replace(/%2C/g, ',')}` : window.location.pathname;
}

/**
 * Shop state (filters, sort, page, view) kept in the URL, so results can be bookmarked and shared and the
 * back button steps through pages. Read on the client because the site is a static export.
 */
export function useShopQuery() {
  const [query, setQuery] = React.useState<ShopQuery>(defaultQuery);
  // layout effect: apply the URL before the first paint after client-side navigation
  React.useLayoutEffect(() => {
    const sync = () => setQuery(parse(window.location.search));
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  /** Change the query. Page changes add a history entry; everything else replaces it and resets to page 1. */
  const current = React.useRef(query);
  current.current = query;

  const update = React.useCallback((patch: Partial<ShopQuery>) => {
    const next = { ...current.current, ...('page' in patch ? {} : { page: 1 }), ...patch };
    current.current = next;
    setQuery(next);
    const url = serialize(next);
    if ('page' in patch) window.history.pushState(null, '', url);
    else window.history.replaceState(null, '', url);
  }, []);

  return { query, update };
}
