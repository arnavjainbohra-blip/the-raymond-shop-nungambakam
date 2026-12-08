import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EDITORIAL_GALLERY } from '../data/storeData';
import { EditorialImage } from './EditorialImage';

export function EditorialGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % EDITORIAL_GALLERY.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EDITORIAL_GALLERY.length) % EDITORIAL_GALLERY.length
        );
      }
    };
    if (lightboxIndex !== null) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? EDITORIAL_GALLERY[lightboxIndex] : null;

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF] border-b border-[#EAEAEA]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#EAEAEA]">
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C81925]">
              Editorial Lookbook
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.01em] text-[#141414] text-balance">
              Studies in <em className="italic font-normal">Silhouette &amp; Cloth</em>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#525252] max-w-md leading-relaxed">
            Selected frames celebrating natural drape, restrained tailoring, and quiet presence.
            Select any photograph to inspect detail.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {EDITORIAL_GALLERY.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: (idx % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group ${item.spanClass}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
              >
                <div className="relative overflow-hidden border border-[#EAEAEA] bg-[#FAFAFA] transition-colors duration-200 group-hover:border-[#C81925]">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className={`${item.aspectClass} md:h-[420px] lg:h-[480px] md:aspect-auto w-full`}
                    imgClassName={`${item.objectPosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                </div>
                <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-editorial text-xl text-[#141414] group-hover:text-[#C81925] transition-colors block">
                      {item.title}
                    </span>
                    <span className="text-xs text-[#525252] mt-0.5 block">{item.caption}</span>
                  </div>
                  <span className="text-xs font-medium text-[#C81925] tabular-nums">
                    {item.seasonLabel}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#141414]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-[#FFFFFF] mb-4">
              <div className="text-xs tracking-[0.06em] text-[#E5E5E5] tabular-nums">
                {activeItem.seasonLabel} · {lightboxIndex + 1} / {EDITORIAL_GALLERY.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery view"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 text-[#FFFFFF] hover:bg-[#C81925] hover:border-[#C81925] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full max-h-[72vh] overflow-hidden bg-[#141414]">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="w-full mt-4 flex items-center justify-between gap-4 text-[#FFFFFF]">
              <div>
                <h3 className="font-editorial text-2xl">{activeItem.title}</h3>
                <p className="text-xs sm:text-sm text-[#D4D4D4] mt-0.5">{activeItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + EDITORIAL_GALLERY.length) % EDITORIAL_GALLERY.length
                    )
                  }
                  aria-label="Previous lookbook image"
                  className="w-10 h-10 inline-flex items-center justify-center border border-white/25 hover:bg-[#C81925] hover:border-[#C81925] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % EDITORIAL_GALLERY.length)
                  }
                  aria-label="Next lookbook image"
                  className="w-10 h-10 inline-flex items-center justify-center border border-white/25 hover:bg-[#C81925] hover:border-[#C81925] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
