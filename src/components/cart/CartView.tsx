'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import { useCartLines } from './useCartLines';

const cols = 'xl:grid-cols-[8.875rem_11.0625rem_11rem_6.6875rem_11rem_minmax(0,1fr)]';

/** Solid trash can from the design. */
function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
      <path d="M9 3a1 1 0 0 0-1 1v1H4.75a.75.75 0 0 0 0 1.5h14.5a.75.75 0 0 0 0-1.5H16V4a1 1 0 0 0-1-1H9Zm.5 1.5h5V5h-5v-.5Z" />
      <path d="M5.5 8h13l-.8 11.6A2.5 2.5 0 0 1 15.2 22H8.8a2.5 2.5 0 0 1-2.5-2.4L5.5 8Z" />
    </svg>
  );
}

function QtyInput({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <input
      type="number"
      min={1}
      max={99}
      value={value}
      onChange={(e) => onChange(Math.min(99, Math.max(1, Number(e.target.value) || 1)))}
      className="h-8 w-10 rounded-[0.3125rem] border border-[#9f9f9f] bg-white text-center text-base text-black focus:border-primary focus:outline-none"
      aria-label={label}
    />
  );
}

export function CartView() {
  const { lines, subtotal, setQty, removeFromCart, ready } = useCartLines();

  // keep the space while the saved cart loads, so the page doesn't flash "empty"
  if (!ready) return <section className="min-h-[34rem]" aria-busy="true" />;

  if (!lines.length) {
    return (
      <section className="container-page py-20 text-center xl:py-28">
        <ShoppingBag className="mx-auto size-16 text-[#d9d9d9]" strokeWidth={1.25} aria-hidden="true" />
        <h2 className="mt-5 mb-0 text-[2rem] font-semibold text-black">Your cart is empty</h2>
        <p className="mt-2 mb-0 text-[#9f9f9f]">Browse the collection and add something you love.</p>
        <Link href="/shop" className="btn mt-8 font-semibold btn-primary">
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section
      className="container-page grid items-start gap-8 pt-12 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-10 lg:pt-[4.5rem] lg:pb-[5.3125rem] xl:grid-cols-[minmax(0,51.0625rem)_minmax(0,24.5625rem)] xl:justify-between"
      aria-label="Your cart"
    >
      <div>
        {/* header row (desktop) */}
        <div
          className={`hidden h-[3.4375rem] items-center bg-highlight text-base font-medium text-black xl:grid ${cols}`}
          aria-hidden="true"
        >
          <span />
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
          <span />
        </div>

        <ul className="mb-0 list-none space-y-6 ps-0 xl:mt-[3.4375rem] xl:space-y-8">
          {lines.map(({ product, qty, total }) => (
            <li
              key={product.id}
              className={`grid grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-[#d9d9d9] pb-6 xl:gap-0 xl:border-0 xl:pb-0 ${cols}`}
            >
              <Link
                href={`/product/${product.id}`}
                className="row-span-3 size-[5.5rem] overflow-hidden rounded-[0.625rem] bg-highlight xl:row-span-1 xl:size-[6.75rem] xl:h-[6.5625rem]"
              >
                <Image src={product.image} alt="" sizes="108px" className="size-full object-cover" />
              </Link>
              <Link
                href={`/product/${product.id}`}
                className="text-base text-[#9f9f9f] no-underline hover:text-primary xl:pe-4"
              >
                {product.name}
              </Link>
              <span className="text-[#9f9f9f] max-xl:hidden">{formatPrice(product.price)}</span>
              <span className="max-xl:col-start-2 max-xl:row-start-2 max-xl:flex max-xl:items-center max-xl:gap-3 xl:ps-5">
                <QtyInput value={qty} onChange={(n) => setQty(product.id, n)} label={`Quantity of ${product.name}`} />
                <span className="text-sm text-[#9f9f9f] xl:hidden">× {formatPrice(product.price)}</span>
              </span>
              <span className="text-black max-xl:col-start-2 max-xl:row-start-3 max-xl:font-medium">
                {formatPrice(total)}
              </span>
              <button
                type="button"
                onClick={() => removeFromCart(product.id)}
                className="grid size-10 cursor-pointer place-items-center justify-self-end text-primary transition-colors hover:text-danger max-xl:col-start-3 max-xl:row-start-1 xl:justify-self-start"
                aria-label={`Remove ${product.name}`}
              >
                <TrashIcon />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <aside
        className="bg-highlight px-6 pt-4 pb-12 sm:px-[4.6875rem] lg:px-8 xl:min-h-[24.375rem] xl:px-[4.6875rem] xl:pb-20"
        aria-labelledby="totals-title"
      >
        <h2 id="totals-title" className="mb-0 text-center text-[2rem] leading-[3rem] font-semibold text-black">
          Cart Totals
        </h2>
        <dl className="mt-12 mb-0 grid grid-cols-[auto_1fr] items-center gap-y-8 xl:mt-[3.8125rem]">
          <dt className="text-base font-medium text-black">Subtotal</dt>
          <dd className="mb-0 text-end text-base text-[#9f9f9f]">{formatPrice(subtotal)}</dd>
          <dt className="text-base font-medium text-black">Total</dt>
          <dd className="mb-0 text-end text-xl font-medium text-primary">{formatPrice(subtotal)}</dd>
        </dl>
        <div className="mt-10 text-center xl:mt-[2.625rem]">
          <Link
            href="/checkout"

            className="btn h-[3.6875rem] w-full max-w-[13.875rem] rounded-[0.9375rem] border-black bg-transparent text-xl font-normal text-black hover:bg-black hover:text-white"
          >
            Check Out
          </Link>
        </div>
      </aside>
    </section>
  );
}
