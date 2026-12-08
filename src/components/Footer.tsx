import { ArrowUpRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { RaymondLogo } from './RaymondLogo';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Tailoring', href: '#tailoring' },
  { label: 'Contact', href: '#visit' },
];

export function Footer() {
  return (
    <footer className="bg-[#C81925] text-[#FFFFFF] border-t border-[#A3141E]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Address */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
            >
              <RaymondLogo variant="inverted" showShopText />
            </a>
            <p className="mt-3 text-xs tracking-[0.06em] text-[#FFE8EA]">
              {STORE_INFO.shortLocation}
            </p>
            <address className="not-italic mt-6 text-sm leading-relaxed text-[#FFF5F5] max-w-sm">
              {STORE_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-[#FFFFFF] tabular-nums">
              <a href={STORE_INFO.phoneHref} className="editorial-link">
                {STORE_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#FFE8EA]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF5F5]">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="editorial-link hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Hours */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#FFE8EA]">
              Store Hours
            </p>
            <div className="mt-4 space-y-2 text-sm text-[#FFF5F5]">
              <p>{STORE_INFO.hoursLabel}</p>
              <p className="tabular-nums font-medium text-[#FFFFFF]">{STORE_INFO.hoursTime}</p>
              <p className="pt-2">
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.05em] text-[#FFFFFF] editorial-link"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          {/* Verified Official Raymond Channels */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#FFE8EA]">
              Official Channels
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF5F5]">
              {STORE_INFO.verifiedLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                  >
                    <span className="editorial-link">{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FFE8EA]">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.branchTitle}. All rights reserved.
          </p>
          <p>{STORE_INFO.category}</p>
        </div>
      </div>
    </footer>
  );
}
