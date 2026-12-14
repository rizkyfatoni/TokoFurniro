'use client';

import * as React from 'react';
import Image from 'next/image';
import { Tabs } from '@hummingbirdui/react';
import type { ProductDetails } from '@/lib/catalog';
import { sampleReviews } from '@/lib/catalog';
import { Stars } from './Stars';

const trigger =
  'cursor-pointer border-0 bg-transparent p-0 text-lg text-[#9f9f9f] transition-colors hover:text-black data-[state=active]:text-black sm:text-2xl';

export function ProductTabs({ details, name }: { details: ProductDetails; name: string }) {
  const [tab, setTab] = React.useState('description');
  const root = React.useRef<HTMLElement>(null);
  const reviews = sampleReviews.slice(0, Math.min(sampleReviews.length, details.reviewCount));

  // the "N Customer Reviews" link above jumps here and opens the Reviews tab
  React.useEffect(() => {
    const open = () => {
      if (window.location.hash === '#reviews') {
        setTab('reviews');
        root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  return (
    <section
      id="reviews"
      ref={root}
      className="scroll-mt-24 border-t border-[#d9d9d9] lg:scroll-mt-28"
      aria-label="Product information"
    >
      <Tabs value={tab} onValueChange={setTab} className="container-page pt-10 pb-14 lg:pt-12 lg:pb-[4.0625rem]">
        <Tabs.List
          variant={null}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-[3.3125rem]"
        >
          <Tabs.Trigger value="description" className={trigger}>
            Description
          </Tabs.Trigger>
          <Tabs.Trigger value="info" className={trigger}>
            Additional Information
          </Tabs.Trigger>
          <Tabs.Trigger value="reviews" className={trigger}>
            Reviews [{details.reviewCount}]
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="description" className="mt-9 focus-visible:outline-none">
          <div className="mx-auto flex max-w-[64.125rem] flex-col gap-[1.875rem] text-justify text-base leading-[1.5] text-[#9f9f9f]">
            {details.description.map((p) => (
              <p key={p} className="mb-0">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:gap-[1.8125rem]">
            {details.gallery.slice(0, 2).map((img, i) => (
              <div key={i} className="aspect-[605/348] overflow-hidden rounded-[0.625rem] bg-highlight">
                <Image
                  src={img}
                  alt={i === 0 ? name : ''}
                  sizes="(min-width: 1240px) 605px, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>
        </Tabs.Content>

        <Tabs.Content value="info" className="mt-9 focus-visible:outline-none">
          <table className="mx-auto w-full max-w-[40rem] text-base">
            <tbody>
              {details.specs.map((s) => (
                <tr key={s.label} className="border-b border-[#d9d9d9] last:border-0">
                  <th scope="row" className="w-2/5 py-4 pe-6 text-start font-medium text-black">
                    {s.label}
                  </th>
                  <td className="py-4 text-[#9f9f9f]">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tabs.Content>

        <Tabs.Content value="reviews" className="mt-9 focus-visible:outline-none">
          <div className="mx-auto grid max-w-[64.125rem] gap-10 md:grid-cols-[14rem_minmax(0,1fr)]">
            <div className="text-center md:text-start">
              <p className="mb-0 text-5xl font-medium text-black">{details.rating.toFixed(1)}</p>
              <div className="mt-2 flex justify-center md:justify-start">
                <Stars value={details.rating} />
              </div>
              <p className="mt-2 mb-0 text-sm text-[#9f9f9f]">Based on {details.reviewCount} reviews</p>
            </div>
            <ul className="mb-0 list-none divide-y divide-[#d9d9d9] ps-0">
              {reviews.map((r) => (
                <li key={r.name} className="py-5 first:pt-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="mb-0 font-medium text-black">{r.name}</p>
                    <Stars value={r.rating} className="size-4" />
                  </div>
                  <p className="mt-0.5 mb-0 text-sm text-[#9f9f9f]">{r.date}</p>
                  <p className="mt-2 mb-0 text-[#666]">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Tabs.Content>
      </Tabs>
    </section>
  );
}
