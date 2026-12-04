'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function NewsletterSupportSection() {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatusMessage('Please enter a valid email address.');
      return;
    }
    setStatusMessage('Thanks for subscribing! Your £10 voucher code is WELCOME10.');
    setEmail('');
  };

  return (
    <section
      aria-label="Newsletter and customer support"
      className="w-full bg-black px-5 py-14 text-white antialiased sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Email Newsletter */}
          <div className="lg:col-span-7 lg:pl-16 xl:pl-24">
            <h2 className="max-w-md text-2xl font-bold leading-[1.2] tracking-tight text-white sm:text-[30px] sm:leading-[36px]">
              Get our emails for info on new items, sales and more.
            </h2>

            <p className="mt-3 text-[13px] text-neutral-300">
              We&apos;ll email you a voucher worth £10 off your first order over £50.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex max-w-[500px] flex-col sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Enter your email address"
                className="h-12 flex-1 rounded-none bg-white px-4 text-[13px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              />

              <button
                type="submit"
                className="h-12 shrink-0 rounded-none border border-neutral-800 bg-black px-7 text-[13px] font-semibold text-white transition-colors hover:bg-neutral-900"
              >
                Subscribe
              </button>
            </form>

            {statusMessage && (
              <p className="mt-2.5 text-xs font-medium text-neutral-200">
                {statusMessage}
              </p>
            )}

            <p className="mt-3 text-[11px] text-neutral-400">
              By subscribing you agree to our{' '}
              <Link
                href="/terms-and-conditions"
                className="font-semibold text-white underline underline-offset-2 hover:text-neutral-200"
              >
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-white underline underline-offset-2 hover:text-neutral-200"
              >
                Privacy &amp; Cookies Policy
              </Link>
              .
            </p>
          </div>

          {/* Right Column: Need Help & App Badges */}
          <div className="lg:col-span-5 lg:pl-6 xl:pl-12">
            <h2 className="text-[22px] font-bold leading-snug tracking-tight text-white sm:text-[26px]">
              Need help?
            </h2>

            <p className="mt-1 text-[22px] font-bold leading-snug tracking-tight text-white sm:text-[26px]">
              <a
                href="tel:+8001234567890"
                className="transition-colors hover:text-neutral-200"
              >
                (+800) 1234 5678 90
              </a>
            </p>

            <p className="mt-3 text-[13px] text-neutral-300">
              We are available 8:00am — 7:00pm
            </p>

            {/* App Store & Google Play Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {/* App Store Badge */}
              <a
                href="#app-store"
                aria-label="Download on the App Store"
                className="inline-flex h-[40px] items-center gap-2.5 rounded-[5px] border border-neutral-500/80 bg-[#0d0d0d] px-3 text-white transition-colors hover:border-neutral-300 hover:bg-neutral-900"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.35z" />
                </svg>
                <span className="flex flex-col text-left leading-none">
                  <span className="text-[7px] font-medium tracking-wide text-neutral-300">
                    DOWNLOAD ON THE
                  </span>
                  <span className="mt-0.5 text-[13px] font-semibold tracking-tight">
                    App Store
                  </span>
                </span>
              </a>

              {/* Google Play Badge */}
              <a
                href="#google-play"
                aria-label="Get it on Google Play"
                className="inline-flex h-[40px] items-center gap-2.5 rounded-[5px] border border-neutral-500/80 bg-[#0d0d0d] px-3 text-white transition-colors hover:border-neutral-300 hover:bg-neutral-900"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.61-1.43V3.244c0-.558.232-1.064.61-1.43z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.21 8.583L13.793 12l3.417 3.417 3.86-2.206c.734-.42.734-1.402 0-1.822l-3.86-2.206z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M3.61 22.186L13.793 12l3.417 3.417-12.567 7.181a1.94 1.94 0 0 1-1.033-.412z"
                  />
                  <path
                    fill="#EA4335"
                    d="M3.61 1.814a1.94 1.94 0 0 1 1.033-.412l12.567 7.181L13.793 12 3.61 1.814z"
                  />
                </svg>
                <span className="flex flex-col text-left leading-none">
                  <span className="text-[7px] font-semibold uppercase tracking-wider text-neutral-300">
                    GET IT ON
                  </span>
                  <span className="mt-0.5 text-[13px] font-semibold tracking-tight">
                    Google Play
                  </span>
                </span>
              </a>
            </div>

            {/* Shopping App Note */}
            <p className="mt-4 max-w-sm text-[11px] leading-relaxed text-neutral-400">
              <strong className="font-semibold text-neutral-200">
                Shopping App:
              </strong>{' '}
              Try our View in Your Room feature, manage registries and save
              payment info.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}