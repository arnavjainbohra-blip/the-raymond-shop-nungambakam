import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { RaymondLogo } from './RaymondLogo';

interface HeaderProps {
  onOpenEnquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Tailoring', href: '#tailoring' },
  { label: 'Contact', href: '#visit' },
];

export function Header({ onOpenEnquiry }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 bg-[#FFFFFF]/96 backdrop-blur-md text-[#141414] border-b transition-shadow duration-300 ${
          scrolled ? 'border-[#E5E5E5] shadow-[0_1px_12px_rgba(0,0,0,0.04)]' : 'border-[#EAEAEA]'
        }`}
      >
        <div className="h-[3px] w-full bg-[#C81925]" aria-hidden="true" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Official Raymond Shop Logo */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
          >
            <RaymondLogo variant="standard" showShopText />
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium tracking-[0.04em] text-[#141414]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C81925] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.05em] whitespace-nowrap shrink-0 border border-[#C81925] transition-colors duration-200 hover:bg-[#A3141E] hover:border-[#A3141E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
            >
              Visit Store
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#141414] focus-visible:outline-2 focus-visible:outline-[#C81925]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#FFFFFF] text-[#141414] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col border-t border-[#EAEAEA]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-3xl py-4 border-b border-[#EAEAEA] flex items-center justify-between hover:text-[#C81925] active:opacity-70"
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs tracking-widest text-[#C81925]">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-10 pt-6 border-t border-[#EAEAEA] space-y-5">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#C81925]">
                {STORE_INFO.shortLocation}
              </p>
              <p className="text-sm mt-1 text-[#141414] leading-relaxed">
                {STORE_INFO.addressLines.join(', ')}
              </p>
              <p className="text-sm mt-2 tabular-nums text-[#525252]">
                {STORE_INFO.hoursLabel} · {STORE_INFO.hoursTime}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3.5 px-6 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] text-center"
              >
                Book Tailoring Enquiry
              </button>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 border border-[#C81925] text-[#C81925] text-xs font-medium tracking-[0.06em] text-center"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
