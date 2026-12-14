'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Drawer } from '@hummingbirdui/react';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { Logo } from './Logo';
import { MiniCart } from '@/components/cart/MiniCart';
import { UserAlertIcon } from './HeaderIcons';
import { nav } from '@/lib/data';
import { useStore } from '@/lib/cart';

function Count({ value, label }: { value: number; label: string }) {
  if (!value) return null;
  return (
    <span className="absolute -top-1.5 -right-2 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-primary px-1 text-[0.6875rem] leading-none font-semibold text-white">
      {value > 99 ? '99+' : value}
      <span className="sr-only"> {label}</span>
    </span>
  );
}

const iconLink = 'relative grid place-items-center text-black transition-colors hover:text-primary';

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartOpen } = useStore();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center ps-5 pe-5 md:ps-10 md:pe-10 lg:h-[6.25rem] xl:ps-[3.375rem] xl:pe-[6.125rem]">
        <Logo className="[&_span]:text-[1.75rem] lg:[&_span]:text-[2.125rem]" />

        <nav className="ms-auto hidden lg:block" aria-label="Main">
          <ul className="mb-0 flex list-none items-center gap-10 ps-0 xl:gap-[4.6875rem]">
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className="relative font-medium text-black no-underline transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-5 sm:gap-7 lg:ms-16 xl:ms-40 xl:gap-[2.8125rem]">
          <a href="#" className={`${iconLink} hidden sm:grid`} aria-label="Account">
            <UserAlertIcon className="size-6 lg:size-7" />
          </a>
          <a href="#" className={iconLink} aria-label="Search">
            <Search className="size-6 lg:size-7" strokeWidth={2} />
          </a>
          <a href="#" className={iconLink} aria-label="Wishlist">
            <Heart className="size-6 lg:size-7" strokeWidth={2} />
            <Count value={wishlist.length} label="saved items" />
          </a>
          <button
            type="button"
            className={`${iconLink} cursor-pointer`}
            aria-label="Cart"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="size-6 lg:size-7" strokeWidth={2} />
            <Count value={cartCount} label="items in cart" />
          </button>

          <Drawer direction="right">
            <Drawer.Trigger className={`${iconLink} lg:hidden`} aria-label="Open menu">
              <Menu className="size-6" strokeWidth={2} />
            </Drawer.Trigger>
            <Drawer.Content className="w-[min(20rem,85vw)]">
              <Drawer.Header className="px-6 pt-6">
                <Drawer.Title asChild>
                  <span>
                    <Logo className="[&_span]:text-[1.75rem]" />
                  </span>
                </Drawer.Title>
                <Drawer.Description className="sr-only">Site navigation</Drawer.Description>
                <Drawer.Close
                  className="ms-auto grid size-10 place-items-center text-black hover:text-primary"
                  aria-label="Close menu"
                >
                  <X className="size-6" />
                </Drawer.Close>
              </Drawer.Header>
              <Drawer.Body className="px-6 pb-8">
                <ul className="mb-0 list-none ps-0">
                  {nav.map((item) => (
                    <li key={item.label} className="border-b border-subtle">
                      <Drawer.Close asChild>
                        <Link
                          href={item.href}
                          className="block py-4 text-lg font-medium text-black no-underline hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      </Drawer.Close>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className="mt-6 flex items-center gap-3 font-medium text-black no-underline hover:text-primary"
                >
                  <UserAlertIcon className="size-6" /> My account
                </a>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer>
        </div>
      </div>
      <MiniCart />
    </header>
  );
}
