import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { COLLECTIONS, CollectionCategory } from '../data/storeData';
import { EditorialImage } from './EditorialImage';

interface CollectionsSectionProps {
  onEnquireCategory: (categoryTitle: string) => void;
}

export function CollectionsSection({ onEnquireCategory }: CollectionsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCategory(null);
      }
    };
    if (selectedCategory) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCategory]);

  return (
    <section id="collections" className="py-20 sm:py-28 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E5E5E5]">
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C81925]">
              Curated Wardrobe Categories
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.01em] text-[#141414] text-balance">
              The Collections
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#525252] max-w-md leading-relaxed">
            Explore six core pillars of formal and occasion menswear, thoughtfully curated for
            readymade comfort and custom-fitted precision at our Nungambakkam showroom.
          </p>
        </div>

        {/* 6 Visual Collection Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {COLLECTIONS.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81925]"
              >
                <div className="relative bg-[#FFFFFF] border border-[#E5E5E5] overflow-hidden transition-colors duration-200 group-hover:border-[#C81925]">
                  <EditorialImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.title}
                    className="aspect-[4/5] w-full"
                    imgClassName={`${category.objectPosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-2xl font-normal text-[#141414] group-hover:text-[#C81925] transition-colors duration-200">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#525252] leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                  <span
                    className="mt-1.5 inline-flex items-center justify-center w-8 h-8 border border-[#E5E5E5] bg-[#FFFFFF] text-[#141414] transition-all duration-200 group-hover:bg-[#C81925] group-hover:text-[#FFFFFF] group-hover:border-[#C81925] shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Category Editorial Detail Modal */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141414]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-modal-title"
          onClick={() => setSelectedCategory(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E5E5E5] grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="md:col-span-5 bg-[#FAFAFA]">
              <EditorialImage
                src={selectedCategory.image}
                alt={selectedCategory.imageAlt}
                className="aspect-[4/3] md:aspect-auto md:h-full w-full"
                imgClassName={selectedCategory.objectPosition ?? 'object-center'}
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#C81925]">
                      Collection Notes
                    </p>
                    <h3
                      id="collection-modal-title"
                      className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-[#141414]"
                    >
                      {selectedCategory.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    aria-label="Close collection details"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#E5E5E5] text-[#141414] hover:bg-[#C81925] hover:border-[#C81925] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-[#141414]">
                  {selectedCategory.overview}
                </p>

                <div className="mt-6 pt-6 border-t border-[#EAEAEA] space-y-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#C81925]">
                      Fabric Focus
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                      {selectedCategory.fabricNotes}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#C81925]">
                      In-Store Consultation
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                      {selectedCategory.stylingGuidance}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAEAEA] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedCategory.title;
                    setSelectedCategory(null);
                    window.requestAnimationFrame(() => {
                      onEnquireCategory(title);
                    });
                  }}
                  className="px-6 py-3 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] hover:bg-[#A3141E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire in Store
                </button>
                <a
                  href="#visit"
                  onClick={() => setSelectedCategory(null)}
                  className="px-6 py-3 border border-[#E5E5E5] text-[#141414] text-xs font-medium tracking-[0.06em] hover:border-[#C81925] hover:text-[#C81925] transition-colors whitespace-nowrap"
                >
                  Store Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
