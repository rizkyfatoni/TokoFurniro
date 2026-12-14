'use client';

import * as React from 'react';

/** Demo subscribe form: validates the address and shows a message. Connect it to your mailing list service. */
export function NewsletterForm() {
  const [status, setStatus] = React.useState<{ ok: boolean; text: string } | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('email') as HTMLInputElement;
    if (!input.value.trim() || !input.checkValidity()) {
      setStatus({ ok: false, text: 'Please enter a valid email address.' });
      input.focus();
      return;
    }
    setStatus({ ok: true, text: "Thanks! You're on the list." });
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex items-end gap-3">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter Your Email Address"
          aria-describedby="newsletter-status"
          className="w-full max-w-[12.5rem] min-w-0 border-0 border-b border-black bg-transparent px-0 pb-1 text-sm text-black placeholder:text-gray focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 cursor-pointer border-0 border-b border-black bg-transparent px-0 pb-1 text-sm font-medium text-black uppercase transition-colors hover:border-primary hover:text-primary"
        >
          Subscribe
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={`mt-2 mb-0 min-h-5 text-sm ${status?.ok ? 'text-primary' : 'text-danger'}`}
      >
        {status?.text}
      </p>
    </form>
  );
}
