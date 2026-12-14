import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { CheckoutView } from '@/components/checkout/CheckoutView';

export const metadata: Metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <>
      <PageBanner title="Checkout" logo crumbs={[{ label: 'Home', href: '/' }, { label: 'Checkout' }]} />
      <CheckoutView />
      <Features />
    </>
  );
}
