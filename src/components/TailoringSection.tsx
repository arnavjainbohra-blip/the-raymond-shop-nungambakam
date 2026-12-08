import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TAILORING_MEDIA, TAILORING_PILLARS } from '../data/storeData';
import { EditorialImage } from './EditorialImage';

interface TailoringSectionProps {
  onEnquireNow: () => void;
}

export function TailoringSection({ onEnquireNow }: TailoringSectionProps) {
  return (
    <section id="tailoring" className="py-20 sm:py-28 lg:py-32 bg-[#C81925] text-[#FFFFFF]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro + Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#FFE8EA]">
              Bespoke &amp; Made-to-Measure
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] tracking-[-0.01em] text-[#FFFFFF] text-balance">
              Custom Tailoring Built Around Individual Posture.
            </h2>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-[#FFF5F5] max-w-xl">
              Great tailoring is never hurried. Inside our Khader Nawaz Khan Road salon, experienced
              master cutters translate fine cloth into garments calibrated to your shoulder line,
              stance, and movement.
            </p>

            <div className="mt-8 border border-white/25 bg-[#FFFFFF] p-2">
              <EditorialImage
                src={TAILORING_MEDIA.image}
                alt={TAILORING_MEDIA.alt}
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Right Tailoring Pillars + CTA */}
          <div className="lg:col-span-6 lg:pt-6">
            <div className="divide-y divide-white/25 border-t border-b border-white/25">
              {TAILORING_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 text-xs font-semibold tracking-[0.08em] text-[#FFE8EA] tabular-nums">
                    {pillar.index}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-editorial text-2xl sm:text-[28px] font-normal text-[#FFFFFF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#FFF5F5]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onEnquireNow}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#FFFFFF] text-[#C81925] text-xs font-semibold tracking-[0.06em] whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-[#141414] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="tel:+918044939677"
                className="editorial-link text-xs font-medium tracking-[0.06em] text-[#FFFFFF] py-2 tabular-nums whitespace-nowrap hover:opacity-85"
              >
                Call 080 4493 9677
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
