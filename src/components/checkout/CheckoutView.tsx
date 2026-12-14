'use client';

import * as React from 'react';
import Link from 'next/link';
import { CircleCheck, ShoppingBag } from 'lucide-react';
import { Field, SelectField, TextareaField, email, required, validate } from '@/components/forms/Field';
import { useCartLines } from '@/components/cart/useCartLines';
import { countries } from '@/lib/regions';
import { formatPrice } from '@/lib/format';

const payments = [
  {
    id: 'bank',
    label: 'Direct Bank Transfer',
    text: 'Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.',
  },
  {
    id: 'cod',
    label: 'Cash On Delivery',
    text: 'Pay with cash when your order is delivered. Please have the exact amount ready for our delivery partner.',
  },
];

const rules = {
  firstName: required('first name'),
  lastName: required('last name'),
  country: (v: string) => (v ? undefined : 'Please choose your country.'),
  street: required('street address'),
  city: required('town or city'),
  province: required('province'),
  zip: (v: string) =>
    !v ? 'Please enter your ZIP code.' : /^[\w -]{3,10}$/.test(v) ? undefined : 'Please enter a valid ZIP code.',
  phone: (v: string) =>
    !v
      ? 'Please enter your phone number.'
      : /^[+\d][\d\s()-]{6,}$/.test(v)
        ? undefined
        : 'Please enter a valid phone number.',
  email,
};

export function CheckoutView() {
  const { lines, subtotal, ready, clearCart } = useCartLines();
  const [country, setCountry] = React.useState('Sri Lanka');
  const [province, setProvince] = React.useState('Western Province');
  const [payment, setPayment] = React.useState(payments[0].id);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [order, setOrder] = React.useState<{ id: string; name: string; total: number; email: string } | null>(null);
  const regions = countries.find((c) => c.name === country)?.regions;

  if (!ready) return <section className="min-h-[50rem]" aria-busy="true" />;

  if (order) {
    return (
      <section className="container-page py-20 text-center lg:py-28" aria-live="polite">
        <CircleCheck className="mx-auto size-16 text-info" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-5 mb-0 text-[2rem] font-semibold text-black">Thank you, {order.name}!</h2>
        <p className="mx-auto mt-3 mb-0 max-w-lg text-[#9f9f9f]">
          Your order <strong className="text-black">#{order.id}</strong> for {formatPrice(order.total)} has been placed.
          A confirmation has been sent to {order.email}.
        </p>
        <Link href="/shop" className="btn mt-8 font-semibold btn-primary">
          Continue shopping
        </Link>
      </section>
    );
  }

  if (!lines.length) {
    return (
      <section className="container-page py-20 text-center lg:py-28">
        <ShoppingBag className="mx-auto size-16 text-[#d9d9d9]" strokeWidth={1.25} aria-hidden="true" />
        <h2 className="mt-5 mb-0 text-[2rem] font-semibold text-black">Your cart is empty</h2>
        <p className="mt-2 mb-0 text-[#9f9f9f]">Add a few products before checking out.</p>
        <Link href="/shop" className="btn mt-8 font-semibold btn-primary">
          Go to shop
        </Link>
      </section>
    );
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data, errors } = validate(event.currentTarget, rules);
    setErrors(errors);
    if (Object.keys(errors).length) return;
    // demo: a real store would send `data`, `lines` and `payment` to its order API here
    setOrder({ id: String(Date.now()).slice(-6), name: data.firstName, total: subtotal, email: data.email });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const err = (name: string) => errors[name];

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="container-page grid gap-12 pt-14 pb-16 lg:grid-cols-[minmax(0,28.3125rem)_minmax(0,33.1875rem)] lg:justify-center lg:gap-x-[5.125rem] lg:pt-[6.125rem] lg:pb-[3.9375rem] xl:grid-cols-[minmax(0,32.9375rem)_minmax(0,33.1875rem)] xl:justify-start xl:gap-x-[9.0625rem]"
      aria-label="Checkout"
    >
      {/* billing */}
      <fieldset className="min-w-0 xl:ms-[4.625rem]">
        <legend className="float-none mb-9 text-4xl leading-[1.5] font-semibold text-black">Billing details</legend>
        <div className="grid gap-x-[1.9375rem] gap-y-9 sm:grid-cols-2">
          <Field label="First Name" name="firstName" autoComplete="given-name" error={err('firstName')} />
          <Field label="Last Name" name="lastName" autoComplete="family-name" error={err('lastName')} />
          <Field label="Company Name (Optional)" name="company" autoComplete="organization" className="sm:col-span-2" />
          <SelectField
            label="Country / Region"
            name="country"
            autoComplete="country-name"
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setProvince(countries.find((c) => c.name === e.target.value)?.regions?.[0] ?? '');
            }}
            error={err('country')}
            className="sm:col-span-2"
          >
            {countries.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </SelectField>
          <Field
            label="Street address"
            name="street"
            autoComplete="street-address"
            error={err('street')}
            className="sm:col-span-2"
          />
          <Field
            label="Town / City"
            name="city"
            autoComplete="address-level2"
            error={err('city')}
            className="sm:col-span-2"
          />
          {regions ? (
            <SelectField
              label="Province"
              name="province"
              autoComplete="address-level1"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              error={err('province')}
              className="sm:col-span-2"
            >
              {regions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </SelectField>
          ) : (
            <Field
              label="Province / State"
              name="province"
              autoComplete="address-level1"
              error={err('province')}
              className="sm:col-span-2"
            />
          )}
          <Field
            label="ZIP code"
            name="zip"
            autoComplete="postal-code"
            inputMode="numeric"
            error={err('zip')}
            className="sm:col-span-2"
          />
          <Field
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            error={err('phone')}
            className="sm:col-span-2"
          />
          <Field
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            error={err('email')}
            className="sm:col-span-2"
          />
          <TextareaField
            name="notes"
            aria-label="Additional information"
            placeholder="Additional information"
            rows={1}
            className="mt-6 sm:col-span-2 [&_textarea]:min-h-[4.6875rem] [&_textarea]:py-[1.5rem]"
          />
        </div>
      </fieldset>

      {/* order summary */}
      <div className="min-w-0 lg:pt-[3.875rem]">
        <section aria-labelledby="order-title">
          <h2 id="order-title" className="sr-only">
            Your order
          </h2>
          <table className="w-full text-base">
            <thead>
              <tr className="text-2xl font-medium text-black">
                <th scope="col" className="pb-3.5 text-start font-medium">
                  Product
                </th>
                <th scope="col" className="pb-3.5 text-end font-medium">
                  Subtotal
                </th>
              </tr>
            </thead>
            <tbody>
              {lines.map(({ product, qty, total }) => (
                <tr key={product.id}>
                  <td className="py-1.5 pe-4 text-[#9f9f9f]">
                    {product.name}
                    <span className="ms-3 text-xs font-medium text-black">X {qty}</span>
                  </td>
                  <td className="py-1.5 text-end font-light text-black">{formatPrice(total)}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="pt-5 text-start font-normal text-black">
                  Subtotal
                </th>
                <td className="pt-5 text-end font-light text-black">{formatPrice(subtotal)}</td>
              </tr>
              <tr>
                <th scope="row" className="pt-5 text-start font-normal text-black">
                  Total
                </th>
                <td className="pt-5 text-end text-2xl font-bold text-primary">{formatPrice(subtotal)}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <fieldset className="mt-8 border-t border-[#d9d9d9] pt-5">
          <legend className="sr-only">Payment method</legend>
          <div className="flex flex-col gap-3">
            {payments.map((p) => (
              <div key={p.id}>
                <label className="flex cursor-pointer items-center gap-4 text-base">
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                    className="peer size-3.5 shrink-0 cursor-pointer appearance-none rounded-full border border-[#9f9f9f] checked:border-black checked:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />
                  <span className="font-medium text-[#9f9f9f] peer-checked:font-normal peer-checked:text-black">
                    {p.label}
                  </span>
                </label>
                {payment === p.id && (
                  <p className="mt-2.5 mb-2 text-justify text-base leading-[1.5] font-light text-[#9f9f9f]">{p.text}</p>
                )}
              </div>
            ))}
          </div>
        </fieldset>

        <p className="mt-5 mb-0 text-justify text-base leading-[1.5] font-light text-black">
          Your personal data will be used to support your experience throughout this website, to manage access to your
          account, and for other purposes described in our{' '}
          <a href="#" className="font-semibold text-black no-underline hover:text-primary">
            privacy policy
          </a>
          .
        </p>

        <div className="mt-10 text-center">
          <button
            type="submit"
            className="btn h-16 w-full max-w-[19.875rem] rounded-[0.9375rem] border-black bg-transparent text-xl font-normal text-black hover:bg-black hover:text-white"
          >
            Place order
          </button>
        </div>
      </div>
    </form>
  );
}
