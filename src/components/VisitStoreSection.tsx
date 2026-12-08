import { motion } from 'motion/react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface VisitStoreSectionProps {
  onOpenEnquiry: () => void;
}

export function VisitStoreSection({ onOpenEnquiry }: VisitStoreSectionProps) {
  return (
    <section id="visit" className="py-20 sm:py-28 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Store Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C81925]">
                Visit Our Store
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-[-0.01em] text-[#141414] text-balance">
                Khader Nawaz Khan Road, Nungambakkam
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                Experience our full readymade menswear collection and in-house custom tailoring
                salon at Kakani Tower in Chennai.
              </p>

              <div className="mt-10 border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
                <div className="py-5 flex items-start gap-4">
                  <MapPin
                    className="w-4 h-4 text-[#C81925] mt-1 shrink-0 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#525252]">
                      Store Address
                    </p>
                    <address className="not-italic mt-1.5 text-[15px] leading-relaxed text-[#141414]">
                      {STORE_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone
                    className="w-4 h-4 text-[#C81925] mt-1 shrink-0 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#525252]">
                      Telephone
                    </p>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="editorial-link mt-1.5 text-[15px] text-[#141414] hover:text-[#C81925] tabular-nums"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock
                    className="w-4 h-4 text-[#C81925] mt-1 shrink-0 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#525252]">
                      Opening Hours
                    </p>
                    <p className="mt-1.5 text-[15px] text-[#141414] tabular-nums">
                      {STORE_INFO.hoursLabel}: {STORE_INFO.hoursTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] whitespace-nowrap hover:bg-[#A3141E] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="px-6 py-3.5 bg-[#FFFFFF] border border-[#C81925] text-[#C81925] text-xs font-medium tracking-[0.06em] whitespace-nowrap cursor-pointer hover:bg-[#C81925] hover:text-[#FFFFFF] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
              >
                Schedule a Fitting
              </button>
            </div>
          </motion.div>

          {/* Right Map Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] bg-[#FFFFFF] border border-[#E5E5E5] overflow-hidden">
              <iframe
                title="Map showing The Raymond Shop at Kakani Tower, Khader Nawaz Khan Road, Nungambakkam, Chennai"
                src={STORE_INFO.osmEmbedUrl}
                loading="lazy"
                className="w-full h-full min-h-[380px] sm:min-h-[440px] border-0 grayscale contrast-[0.95] opacity-95"
              />

              {/* Architectural Location Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-[#FFFFFF]/96 backdrop-blur-sm border border-[#E5E5E5] border-t-2 border-t-[#C81925] p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#C81925]">
                  Kakani Tower · Nungambakkam
                </p>
                <p className="mt-1 font-editorial text-lg text-[#141414]">
                  {STORE_INFO.brandName}
                </p>
                <p className="mt-1 text-xs text-[#525252] leading-relaxed">
                  Opposite Louis Philippe, Khader Nawaz Khan Rd, Chennai 600034
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
