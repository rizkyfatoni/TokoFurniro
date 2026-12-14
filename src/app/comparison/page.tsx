import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { ComparisonView } from '@/components/compare/ComparisonView';

export const metadata: Metadata = { title: 'Product Comparison' };

export default function ComparisonPage() {
  return (
    <>
      <PageBanner title="Product Comparison" logo crumbs={[{ label: 'Home', href: '/' }, { label: 'Comparison' }]} />
      <ComparisonView />
      <Features />
    </>
  );
}
