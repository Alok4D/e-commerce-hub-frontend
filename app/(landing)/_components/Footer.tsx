'use client';

import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    title: 'Information',
    links: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Returns Policy', href: '/returns-policy' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
      { label: 'Dropshipping', href: '/dropshipping' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'My Orders', href: '/orders' },
      { label: 'My Wishlist', href: '/wishlist' },
      { label: 'Account details', href: '/account' },
      { label: 'Track My Orders', href: '/track-order' },
    ],
  },
  {
    title: 'Shop',
    links: [
      { label: 'Affiliate', href: '/affiliate' },
      { label: 'Bestsellers', href: '/bestsellers' },
      { label: 'Discount', href: '/discount' },
      { label: 'Latest Products', href: '/latest' },
      { label: 'Sale Products', href: '/sale' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { label: 'Women', href: '/category/women' },
      { label: 'Men', href: '/category/men' },
      { label: 'Bags', href: '/category/bags' },
      { label: 'Outerwear', href: '/category/outerwear' },
      { label: 'Shoes', href: '/category/shoes' },
    ],
  },
];

const BOTTOM_POLICIES = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions' },
  { label: 'Returns Policy', href: '/returns-policy' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white text-neutral-800 antialiased">
      <div className="mx-auto max-w-[1360px] px-5 pt-14 pb-8 sm:px-8 lg:px-10 border-2 border-gray-200">
        {/* Top Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Info Column */}
          <div className="space-y-4 lg:col-span-4 lg:pr-12">
            <Link
              href="/"
              className="inline-flex items-start text-3xl font-extrabold tracking-tight text-black sm:text-[34px]"
            >
              <span>Clotya</span>
              <span className="ml-0.5 mt-0.5 text-[11px] font-bold leading-none">
                ®
              </span>
            </Link>

            <p className="max-w-xs text-[13px] leading-[1.65] text-neutral-700">
              Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
              maecenas accumsan lacus vel facilisis in termapol.
            </p>

            <div className="pt-1 text-[13px] text-neutral-800">
              <a
                href="tel:+8001234567890"
                className="transition-colors hover:text-black"
              >
                (+800) 1234 5678 90
              </a>
              <span className="mx-1.5 text-neutral-500">—</span>
              <a
                href="mailto:info@example.com"
                className="transition-colors hover:text-black"
              >
                info@example.com
              </a>
            </div>
          </div>

          {/* 4 Navigation Link Columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[14px] font-bold text-neutral-950">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-neutral-700 transition-colors hover:text-black"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="mt-14 border-t border-neutral-200" />

        {/* Bottom Copyright, Payment Badges & Legal Links */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-[12px] text-neutral-700 xl:flex-row xl:items-center">
          {/* Left: Copyright */}
          <p className="leading-relaxed">
            Copyright 2026 © Clotya WordPress Theme. All right reserved. Powered
            by KLBTheme.
          </p>

          {/* Center: Payment Badges */}
          <div
            aria-label="Accepted payment methods"
            className="flex flex-wrap items-center gap-3.5"
          >
            {/* VISA */}
            <span className="text-[12px] font-black italic tracking-tighter text-[#1A1F71]">
              VISA
            </span>

            {/* Mastercard */}
            <span className="inline-flex items-center" title="Mastercard">
              <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
              <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#F79E1B]/90" />
            </span>

            {/* Maestro */}
            <span className="inline-flex items-center" title="Maestro">
              <span className="h-4 w-4 rounded-full bg-[#CC0000]" />
              <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#0066CC]/85" />
            </span>

            {/* PayPal */}
            <span className="inline-flex items-center gap-1 text-[11px] font-bold italic text-[#003087]">
              <span className="inline-flex h-3.5 w-3 items-center justify-center rounded-[2px] bg-[#0079C1] text-[9px] font-black not-italic text-white">
                P
              </span>
              <span>PayPal</span>
            </span>

            {/* Skrill */}
            <span className="text-[12px] font-extrabold tracking-tight text-[#862165]">
              Skrill
            </span>

            {/* wePAY */}
            <span className="inline-flex items-center text-[11px] font-bold tracking-tight text-[#00A8E8]">
              <span>we</span>
              <span className="text-[#0077C8]">PAY</span>
            </span>
          </div>

          {/* Right: Policy Links */}
          <nav
            aria-label="Legal policies"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
          >
            {BOTTOM_POLICIES.map((policy) => (
              <Link
                key={policy.label}
                href={policy.href}
                className="text-[12px] text-neutral-700 transition-colors hover:text-black"
              >
                {policy.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export { Footer as StoreFooter };
