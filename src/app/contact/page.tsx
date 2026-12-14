import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { ContactView } from '@/components/contact/ContactView';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with the Furniro team.' };

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" logo crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <ContactView />
      <Features />
    </>
  );
}
