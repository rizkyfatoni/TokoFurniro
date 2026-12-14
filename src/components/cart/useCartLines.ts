'use client';

import { useStore } from '@/lib/cart';
import { getProduct } from '@/lib/catalog';

/** Cart lines joined with their products, plus the subtotal. */
export function useCartLines() {
  const store = useStore();
  const lines = store.cart.flatMap((line) => {
    const product = getProduct(line.id);
    return product ? [{ ...line, product, total: product.price * line.qty }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  return { ...store, lines, subtotal };
}
