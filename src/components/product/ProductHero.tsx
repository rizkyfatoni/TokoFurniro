'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@hummingbirdui/react';
import { Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import type { Product } from '@/lib/data';
import type { ProductDetails } from '@/lib/catalog';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/lib/cart';
import { Stars } from './Stars';
import { BrandIcon } from './BrandIcons';

type Props = { product: Product; details: ProductDetails; category: string };

export function ProductHero({ product, details, category }: Props) {
  const { addToCart, toggleCompare, compare, setCartOpen } = useStore();
  const [active, setActive] = React.useState(0);
  const [size, setSize] = React.useState(details.sizes[0]);
  const [color, setColor] = React.useState(details.colors[0].name);
  const [qty, setQty] = React.useState(1);
  const [shareUrl, setShareUrl] = React.useState('');
  const compared = compare.includes(product.id);

  React.useEffect(() => setShareUrl(window.location.href), []);
  const share = (base: string) => base + encodeURIComponent(shareUrl);

  const meta = [
    { label: 'SKU', value: details.sku },
    { label: 'Category', value: category },
    { label: 'Tags', value: details.tags.join(', ') },
  ];

  return (
    <section className="container-page pt-8 pb-14 lg:pt-[2.1875rem] lg:pb-[3.5rem]" aria-labelledby="product-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,33.125rem)_minmax(0,1fr)] lg:gap-16 xl:gap-[6.5625rem]">
        {/* gallery */}
        <div className="flex flex-col-reverse gap-4 self-start sm:flex-row sm:items-start sm:gap-[1.9375rem] lg:sticky lg:top-[8.25rem]">
          <div className="flex gap-3 sm:flex-col sm:gap-8" role="group" aria-label="Product photos">
            {details.gallery.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === active}
                className="h-20 w-[4.75rem] shrink-0 cursor-pointer overflow-hidden rounded-[0.625rem] bg-highlight ring-primary ring-offset-2 transition-shadow aria-pressed:ring-2"
              >
                <Image src={img} alt="" sizes="76px" className="size-full object-cover" />
              </button>
            ))}
          </div>
          <div className="relative aspect-[423/500] w-full shrink-0 overflow-hidden rounded-[0.625rem] bg-highlight sm:w-[min(26.4375rem,100%)] sm:flex-1">
            {details.gallery.map((img, i) => (
              <Image
                key={i}
                src={img}
                alt={i === 0 ? `${product.name} – ${product.description}` : ''}
                priority={i === 0}
                sizes="(min-width: 640px) 423px, 100vw"
                placeholder="blur"
                className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
                  i === active ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            {product.badge && (
              <span
                className={`absolute top-5 right-5 grid size-14 place-items-center rounded-full text-base font-medium text-white ${
                  product.badge.tone === 'danger' ? 'bg-danger' : 'bg-info'
                }`}
              >
                {product.badge.label}
              </span>
            )}
          </div>
        </div>

        {/* details */}
        <div>
          <h1 id="product-title" className="mb-0 text-[2rem] leading-[1.5] font-normal text-black sm:text-[2.625rem]">
            {product.name}
          </h1>
          <p className="mb-0 flex flex-wrap items-baseline gap-x-3 text-2xl font-medium text-[#9f9f9f]">
            {formatPrice(product.price)}
            {product.oldPrice && (
              <del className="text-base font-normal text-faint">{formatPrice(product.oldPrice)}</del>
            )}
          </p>
          <div className="mt-4 flex items-center gap-4 sm:gap-[1.375rem]">
            <Stars value={details.rating} />
            <span className="h-[1.875rem] w-px bg-[#9f9f9f]" aria-hidden="true" />
            <a href="#reviews" className="text-[0.8125rem] text-[#9f9f9f] no-underline hover:text-primary">
              {details.reviewCount} Customer Review{details.reviewCount === 1 ? '' : 's'}
            </a>
          </div>
          <p className="mt-[1.125rem] mb-0 max-w-[26.5rem] text-[0.8125rem] leading-[1.5] text-black">
            {details.summary}
          </p>

          <fieldset className="mt-[1.375rem]">
            <legend className="float-none mb-3 text-sm text-[#9f9f9f]">Size</legend>
            <div className="flex gap-4">
              {details.sizes.map((s) => (
                <label key={s} className="cursor-pointer">
                  <input
                    type="radio"
                    name="size"
                    value={s}
                    checked={size === s}
                    onChange={() => setSize(s)}
                    className="peer sr-only"
                  />
                  <span className="grid size-[1.875rem] place-items-center rounded-[0.3125rem] bg-highlight text-[0.8125rem] text-black transition-colors peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:bg-primary-light">
                    {s}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-[1.125rem]">
            <legend className="float-none mb-3 text-sm text-[#9f9f9f]">Color</legend>
            <div className="flex gap-4">
              {details.colors.map((c) => (
                <label key={c.name} className="cursor-pointer" title={c.name}>
                  <input
                    type="radio"
                    name="color"
                    value={c.name}
                    checked={color === c.name}
                    onChange={() => setColor(c.name)}
                    className="peer sr-only"
                  />
                  <span className="sr-only">{c.name}</span>
                  <span
                    className="block size-[1.875rem] rounded-full ring-offset-2 transition-shadow peer-checked:ring-2 peer-checked:ring-black/70 peer-focus-visible:ring-2 peer-focus-visible:ring-primary"
                    style={{ backgroundColor: c.value }}
                    aria-hidden="true"
                  />
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-[1.125rem]">
            <div className="flex h-16 w-[7.6875rem] items-center justify-between rounded-[0.625rem] border border-[#9f9f9f] px-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid size-8 cursor-pointer place-items-center text-black disabled:opacity-30"
                disabled={qty <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <input
                type="number"
                min={1}
                max={99}
                value={qty}
                onChange={(e) => setQty(Math.min(99, Math.max(1, Number(e.target.value) || 1)))}
                className="w-8 [appearance:textfield] border-0 bg-transparent p-0 text-center font-medium text-black focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                aria-label="Quantity"
              />
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="grid size-8 cursor-pointer place-items-center text-black"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              className="btn h-16 grow rounded-[0.9375rem] border-black bg-transparent px-6 text-xl font-normal text-black hover:bg-black hover:text-white xl:w-[13.4375rem] xl:grow-0"
              onClick={() => {
                addToCart(product.id, qty);
                toast.success(`${qty} × ${product.name} added to cart`, {
                  description: `${size} · ${color}`,
                  action: { label: 'View cart', onClick: () => setCartOpen(true) },
                });
              }}
            >
              Add To Cart
            </button>
            <button
              type="button"
              aria-pressed={compared}
              className="btn h-16 w-full rounded-[0.9375rem] border-black bg-transparent px-6 text-xl font-normal text-black hover:bg-black hover:text-white aria-pressed:border-primary aria-pressed:text-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-white xl:w-[13.4375rem]"
              onClick={() => {
                const added = toggleCompare(product.id);
                toast(added ? `${product.name} added to compare` : `${product.name} removed from compare`);
              }}
            >
              {compared ? (
                'Comparing'
              ) : (
                <>
                  <Plus className="size-5" aria-hidden="true" /> Compare
                </>
              )}
            </button>
          </div>

          <ul className="mt-6 mb-0 flex list-none flex-wrap gap-x-6 gap-y-2 ps-0 text-sm text-[#666]">
            <li className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-info" aria-hidden="true" /> In stock, ready to ship
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-primary" aria-hidden="true" /> Free delivery over Rp 1.500.000
            </li>
            <li className="flex items-center gap-2">
              <RotateCcw className="size-4 text-primary" aria-hidden="true" /> 30-day returns
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" /> 2-year warranty
            </li>
          </ul>

          <dl className="mt-10 mb-0 grid grid-cols-[auto_auto_minmax(0,1fr)] gap-x-3 gap-y-3 border-t border-[#d9d9d9] pt-10 text-base text-[#9f9f9f] lg:mt-12 lg:pt-[2.5625rem]">
            {meta.map((m) => (
              <React.Fragment key={m.label}>
                <dt className="w-[4.75rem] font-normal">{m.label}</dt>
                <span aria-hidden="true">:</span>
                <dd className="mb-0">
                  {m.label === 'Category' ? (
                    <Link
                      href={`/shop?category=${product.category}`}
                      className="text-[#9f9f9f] no-underline hover:text-primary"
                    >
                      {m.value}
                    </Link>
                  ) : (
                    m.value
                  )}
                </dd>
              </React.Fragment>
            ))}
            <dt className="font-normal">Share</dt>
            <span aria-hidden="true">:</span>
            <dd className="mb-0 flex items-center gap-6">
              <a
                href={share('https://www.facebook.com/sharer/sharer.php?u=')}
                target="_blank"
                rel="noopener"
                aria-label="Share on Facebook"
                className="transition-opacity hover:opacity-70"
              >
                <BrandIcon name="facebook" />
              </a>
              <a
                href={share('https://www.linkedin.com/sharing/share-offsite/?url=')}
                target="_blank"
                rel="noopener"
                aria-label="Share on LinkedIn"
                className="transition-opacity hover:opacity-70"
              >
                <BrandIcon name="linkedin" />
              </a>
              <a
                href={share('https://twitter.com/intent/tweet?url=')}
                target="_blank"
                rel="noopener"
                aria-label="Share on Twitter"
                className="transition-opacity hover:opacity-70"
              >
                <BrandIcon name="twitter" />
              </a>
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
