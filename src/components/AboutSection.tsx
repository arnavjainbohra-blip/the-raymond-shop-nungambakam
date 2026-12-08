import { motion } from 'motion/react';
import { ABOUT_MEDIA, STORE_INFO } from '../data/storeData';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 lg:py-32 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Portrait Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center"
          >
            <EditorialImage
              src={ABOUT_MEDIA.image}
              alt={ABOUT_MEDIA.alt}
              className="aspect-[16/11] w-full border border-[#EAEAEA]"
              imgClassName="transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C81925]">
                About The Store
              </p>

              <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-[-0.01em] text-[#141414] text-balance">
                A distinguished sanctuary for refined menswear in Nungambakkam.
              </h2>

              <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#525252] max-w-xl">
                <p>
                  Situated at Kakani Tower on Khader Nawaz Khan Road, The Raymond Shop brings
                  Raymond’s iconic red-and-white legacy and nearly a century of textile authority
                  to Chennai’s premier fashion avenue. Our showroom pairs readymade formal apparel
                  with an in-house custom tailoring salon.
                </p>
                <p>
                  Whether commissioning a structured business suit, selecting fine cotton shirting
                  for warm coastal days, or preparing ceremonial attire for a family celebration,
                  every garment is guided by proportion, breathable fabric character, and enduring
                  craftsmanship.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium text-[#C81925]">Readymade Wardrobe</p>
                <p className="mt-1.5 font-editorial text-xl text-[#141414]">
                  Suits, Shirts &amp; Blazers
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#C81925]">Bespoke Craft</p>
                <p className="mt-1.5 font-editorial text-xl text-[#141414]">
                  In-House Tailoring
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#C81925]">Open Daily</p>
                <p className="mt-1.5 font-editorial text-xl text-[#141414] tabular-nums">
                  {STORE_INFO.hoursTime}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
