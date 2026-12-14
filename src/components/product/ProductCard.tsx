'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@hummingbirdui/react';
import { ArrowRightLeft, Heart, Share2, ShoppingCart } from 'lucide-react';
import { categoryList, type Product } from '@/lib/data';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/lib/cart';

const badgeTone = { danger: 'bg-danger', info: 'bg-info' } as const;

/** Cart / wishlist / compare / share actions for one product, with toasts. */
function useProductActions(product: Product) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare, setCartOpen } = useStore();
  return {
    liked: wishlist.includes(product.id),
    compared: compare.includes(product.id),
    add() {
      addToCart(product.id);
      toast.success(`${product.name} added to cart`, {
        description: formatPrice(product.price),
        action: { label: 'View cart', onClick: () => setCartOpen(true) },
      });
    },
    like() {
      const added = toggleWishlist(product.id);
      toast(added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`);
    },
    compare() {
      const added = toggleCompare(product.id);
      toast(added ? `${product.name} added to compare` : `${product.name} removed from compare`);
    },
    async share() {
      const url = window.location.href.split('#')[0];
      const data = { title: product.name, text: `${product.name} – ${product.description}`, url };
      try {
        if (navigator.share) {
          await navigator.share(data);
          return;
        }
        await navigator.clipboard.writeText(url);
        toast('Link copied', { description: `Share ${product.name} with a friend.` });
      } catch {
        /* share sheet dismissed */
      }
    },
  };
}

function Badge({ product }: { product: Product }) {
  if (!product.badge) return null;
  return (
    <span
      className={`absolute top-3 right-3 grid size-10 place-items-center rounded-full text-sm font-medium text-white sm:top-6 sm:right-6 sm:size-12 sm:text-base ${badgeTone[product.badge.tone]}`}
    >
      {product.badge.label}
      <span className="sr-only">{product.badge.tone === 'danger' ? ' off' : ' arrival'}</span>
    </span>
  );
}

function Prices({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <p className={`mb-0 flex flex-wrap items-baseline justify-between gap-x-3 whitespace-nowrap ${className}`}>
      <span className="text-base leading-[1.875rem] font-semibold text-highlight sm:text-xl">
        <span className="sr-only">Price: </span>
        {formatPrice(product.price)}
      </span>
      {product.oldPrice && (
        <del className="text-sm text-faint sm:text-base">
          <span className="sr-only">Was </span>
          {formatPrice(product.oldPrice)}
        </del>
      )}
    </p>
  );
}

export function ProductCard({ product, layout = 'grid' }: { product: Product; layout?: 'grid' | 'list' }) {
  const actions = useProductActions(product);
  const [open, setOpen] = React.useState(false);

  if (layout === 'list') return <ProductRow product={product} actions={actions} />;

  // touch screens have no hover: a tap on the card shows the actions instead
  function onCardClick(event: React.MouseEvent) {
    if (window.matchMedia('(hover: hover)').matches) return;
    if ((event.target as HTMLElement).closest('button')) return;
    setOpen((o) => !o);
  }

  return (
    <article
      className="product-card relative h-full overflow-hidden bg-muted"
      data-open={open || undefined}
      onClick={onCardClick}
      onMouseLeave={() => setOpen(false)}
      aria-labelledby={`product-${product.id}`}
    >
      <div className="relative">
        <Image
          src={product.image}
          alt=""
          sizes="(min-width: 1280px) 285px, (min-width: 1024px) 25vw, (min-width: 400px) 50vw, 100vw"
          placeholder="blur"
          className="aspect-[285/301] w-full object-cover"
        />
        <Badge product={product} />
      </div>

      <div className="px-3 pt-3 pb-5 sm:px-4 sm:pt-4 sm:pb-[1.875rem]">
        <h3
          id={`product-${product.id}`}
          className="mb-0 text-lg leading-[1.2] font-semibold text-highlight sm:text-2xl"
        >
          <Link href={`/product/${product.id}`} className="text-highlight no-underline hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 mb-0 text-sm font-medium text-muted sm:mt-2 sm:text-base">{product.description}</p>
        <Prices product={product} className="mt-1 sm:mt-2" />
      </div>

      {/* hover / focus / tap overlay */}
      <div className="product-overlay absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#3a3a3a]/72 px-3 sm:gap-6 sm:px-4">
        {/* the scrim itself opens the product page (mouse / touch); keyboard users have the title link */}
        <Link href={`/product/${product.id}`} className="absolute inset-0" tabIndex={-1} aria-hidden="true" />
        <button
          type="button"
          className="btn-light btn relative w-[12.625rem] max-w-full font-semibold"
          onClick={actions.add}
        >
          Add to cart
        </button>
        <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold text-white sm:gap-x-5 sm:text-base">
          <button
            type="button"
            className="flex cursor-pointer items-center gap-0.5 hover:text-primary-light"
            onClick={actions.share}
          >
            <Share2 className="size-4" strokeWidth={2.5} aria-hidden="true" /> Share
          </button>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-0.5 hover:text-primary-light aria-pressed:text-primary-light"
            aria-pressed={actions.compared}
            onClick={actions.compare}
          >
            <ArrowRightLeft className="size-4" strokeWidth={2.5} aria-hidden="true" /> Compare
          </button>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-0.5 hover:text-primary-light aria-pressed:text-primary-light"
            aria-pressed={actions.liked}
            onClick={actions.like}
          >
            <Heart className={`size-4 ${actions.liked ? 'fill-current' : ''}`} strokeWidth={2.5} aria-hidden="true" />{' '}
            Like
          </button>
        </div>
      </div>
    </article>
  );
}

/** List view: photo on the left, details and always-visible actions on the right. */
function ProductRow({ product, actions }: { product: Product; actions: ReturnType<typeof useProductActions> }) {
  const category = categoryList.find((c) => c.id === product.category)?.label;
  const iconBtn =
    'grid size-12 cursor-pointer place-items-center border border-muted bg-white text-highlight transition-colors hover:border-primary hover:text-primary aria-pressed:border-primary aria-pressed:text-primary';

  return (
    <article
      className="grid overflow-hidden bg-muted sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[17.8125rem_minmax(0,1fr)]"
      aria-labelledby={`product-${product.id}`}
    >
      <div className="relative">
        <Image
          src={product.image}
          alt=""
          sizes="(min-width: 640px) 285px, 100vw"
          placeholder="blur"
          className="aspect-[285/301] size-full object-cover sm:aspect-auto sm:min-h-60"
        />
        <Badge product={product} />
      </div>
      <div className="flex flex-col gap-6 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="mb-0 text-sm font-medium tracking-wide text-muted uppercase">{category}</p>
          <h3 id={`product-${product.id}`} className="mt-1 mb-0 text-2xl leading-[1.2] font-semibold text-highlight">
            <Link href={`/product/${product.id}`} className="text-highlight no-underline hover:text-primary">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 mb-0 font-medium text-muted">{product.description}</p>
          <Prices product={product} className="mt-3 justify-start" />
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
          <button type="button" className="btn px-6 font-semibold btn-primary" onClick={actions.add}>
            <ShoppingCart className="size-5" aria-hidden="true" /> Add to cart
          </button>
          <button type="button" className={iconBtn} onClick={actions.share} aria-label={`Share ${product.name}`}>
            <Share2 className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={iconBtn}
            onClick={actions.compare}
            aria-pressed={actions.compared}
            aria-label={`Compare ${product.name}`}
          >
            <ArrowRightLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={iconBtn}
            onClick={actions.like}
            aria-pressed={actions.liked}
            aria-label={`Like ${product.name}`}
          >
            <Heart className={`size-5 ${actions.liked ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
