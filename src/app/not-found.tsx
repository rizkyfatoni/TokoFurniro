import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="container-page py-16 lg:py-24">
      <div className="mx-auto max-w-[40.1875rem] rounded-[0.625rem] bg-cream px-6 py-14 text-center sm:px-12 lg:py-20">
        <p className="mb-0 leading-6 font-semibold tracking-[0.1875rem] text-default">Error 404</p>
        <h1 className="mt-2 mb-0 text-[2.5rem] leading-[1.2] font-bold text-primary sm:text-[3.25rem]">
          Page not found
        </h1>
        <p className="mx-auto mt-4 mb-0 max-w-[28rem] text-lg leading-6 font-medium text-default">
          The page you are looking for has been moved or no longer exists. Let&apos;s get you back to the collection.
        </p>
        <Link href="/" className="btn mt-10 btn-lg btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
