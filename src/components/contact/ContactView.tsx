'use client';

import * as React from 'react';
import { CircleCheck, Clock3, MapPin, Phone } from 'lucide-react';
import { Field, TextareaField, email, required, validate } from '@/components/forms/Field';
import { contact } from '@/lib/data';

const icons = { address: MapPin, phone: Phone, hours: Clock3 } as const;

const rules = {
  name: required('name'),
  email,
  message: (v: string) => (v.length >= 10 ? undefined : 'Please write a message of at least 10 characters.'),
};

export function ContactView() {
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [sent, setSent] = React.useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data, errors } = validate(event.currentTarget, rules);
    setErrors(errors);
    if (Object.keys(errors).length) return;
    // demo: connect this to your email service or form backend
    setSent(data.name);
    event.currentTarget.reset();
  }

  return (
    <section className="container-page pt-14 pb-16 lg:pt-[6.125rem] lg:pb-[3.9375rem]" aria-labelledby="contact-title">
      <div className="text-center">
        <h2 id="contact-title" className="mb-0 text-[1.75rem] leading-[1.5] font-semibold text-black sm:text-4xl">
          Get In Touch With Us
        </h2>
        <p className="mx-auto mt-1.5 mb-0 max-w-[40.25rem] text-base leading-[1.5] text-[#9f9f9f]">
          For More Information About Our Product &amp; Services. Please Feel Free To Drop Us An Email. Our Staff Always
          Be There To Help You Out. Do Not Hesitate!
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[59.5rem] gap-12 md:grid-cols-[minmax(0,18.5rem)_minmax(0,1fr)] md:gap-10 lg:mt-[5.625rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,33.125rem)] lg:justify-between">
        <ul className="mb-0 flex list-none flex-col gap-8 ps-0 sm:gap-[2.625rem]">
          {contact.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="flex gap-6">
                <Icon
                  className="-mt-0.5 size-7 shrink-0 text-black"
                  fill="currentColor"
                  stroke="white"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="mb-0 text-2xl leading-[1.5] font-medium text-black">{item.title}</h3>
                  <div className="max-w-[13.25rem] text-base leading-[1.5] text-black">
                    {item.lines.map((line) => (
                      <p key={line} className="mb-0">
                        {item.href ? (
                          <a href={item.href(line)} className="text-black no-underline hover:text-primary">
                            {line}
                          </a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-9" aria-label="Contact form">
          <Field label="Your name" name="name" placeholder="Abc" autoComplete="name" error={errors.name} />
          <Field
            label="Email address"
            name="email"
            type="email"
            placeholder="Abc@def.com"
            autoComplete="email"
            error={errors.email}
          />
          <Field label="Subject" name="subject" placeholder="This is an optional" />
          <TextareaField
            label="Message"
            name="message"
            placeholder="Hi! i’d like to ask about"
            rows={3}
            error={errors.message}
          />
          <div className="pt-3">
            <button
              type="submit"
              className="btn h-[3.4375rem] w-full rounded-[0.3125rem] text-base font-normal btn-primary sm:w-[14.8125rem]"
            >
              Submit
            </button>
            <p role="status" aria-live="polite" className="mt-4 mb-0 min-h-6">
              {sent && (
                <span className="flex items-center gap-2 text-info">
                  <CircleCheck className="size-5" aria-hidden="true" /> Thanks, {sent}! We&apos;ll get back to you
                  within one business day.
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
