import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { CartView } from '@/components/cart/CartView';

export const metadata: Metadata = { title: 'Cart' };

export default function CartPage() {
  return (
    <>
      <PageBanner title="Cart" logo crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
      <CartView />
      <Features />
    </>
  );
}
