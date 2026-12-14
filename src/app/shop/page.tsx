import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { ShopView } from '@/components/shop/ShopView';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Browse all Furniro furniture: chairs, sofas, beds, tables, lighting and décor.',
};

export default function ShopPage() {
  return (
    <>
      <PageBanner title="Shop" crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />
      <ShopView />
      <Features />
    </>
  );
}
