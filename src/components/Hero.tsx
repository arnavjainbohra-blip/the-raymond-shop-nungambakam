import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES, STORE_INFO } from '../data/storeData';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, shouldReduceMotion ? 0 : 72]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex items-end overflow-hidden bg-[#141414] pt-[67px]"
    >
      {/* Parallax Crossfade Editorial Photography */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-[112%] -top-[6%]"
        aria-hidden="true"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <EditorialImage
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-full"
              imgClassName={`${slide.objectPosition} transition-transform duration-[6500ms] ease-out ${
                idx === activeSlide ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}
      </motion.div>

      {/* Measured contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/45 to-[#141414]/20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 text-[#FFFFFF]"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#DA2439]" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.08em] text-[#FFFFFF]">
                {STORE_INFO.shortLocation} · Chennai
              </p>
            </div>

            <h1 className="font-editorial font-normal text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.03] tracking-[-0.015em] text-balance max-w-3xl text-[#FFFFFF]">
              Timeless Menswear &amp; <em className="italic font-normal">Tailored Precision.</em>
            </h1>

            <p className="mt-5 text-[15px] sm:text-base text-[#F2F2F2] leading-relaxed max-w-xl">
              Discover curated readymade formal apparel and dedicated custom tailoring at The
              Raymond Shop on Khader Nawaz Khan Road, Nungambakkam.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#collections"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#C81925] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#tailoring"
                className="editorial-link text-xs font-medium tracking-[0.06em] text-[#FFFFFF] py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
              >
                Custom Tailoring Service
              </a>
            </div>
          </motion.div>

          {/* Editorial Lookbook Switcher */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-3 text-[#FFFFFF]">
            <p className="text-xs tracking-[0.04em] text-[#E5E5E5]">{currentSlide.caption}</p>
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero lookbook slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`View look ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                    idx === activeSlide
                      ? 'w-10 bg-[#DA2439]'
                      : 'w-5 bg-[#FFFFFF]/40 hover:bg-[#FFFFFF]/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
