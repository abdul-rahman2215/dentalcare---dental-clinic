import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import { GalleryVisual } from '../components/ui/GalleryVisual';
import { PageTransitionWrapper, RevealSection } from '../components/ui/MotionPrimitives';

export function ClinicGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const goPrev = () => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const goNext = () => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <PageTransitionWrapper>
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Spaces & Technology
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Architectural calm across every room.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Explore our travertine reception, oak consultation suites, sunlit treatment rooms, and digital diagnostic equipment. Select any frame to inspect full-screen.
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="border-b border-[#183D35]/12 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter gallery by space category"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-[40px] border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                    active
                      ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                      : 'border-[#183D35]/15 bg-[#FAF8F3] text-[#183D35]/80 hover:border-[#183D35]/45'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="tabular-nums text-xs text-[#183D35]/65">
            {filteredItems.length} {filteredItems.length === 1 ? 'frame' : 'frames'}
          </span>
        </div>
      </section>

      {/* Masonry / Editorial Grid */}
      <section className="bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
            {filteredItems.map((item, idx) => (
              <RevealSection key={item.id} delay={Math.min(idx * 0.04, 0.25)}>
                <figure className="break-inside-avoid border border-[#183D35]/14 bg-white">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                    aria-label={`Open full-screen view of ${item.title}`}
                  >
                    <div className={`${item.aspectClass} w-full overflow-hidden bg-[#F0E7DB]`}>
                      <GalleryVisual
                        item={item}
                        className="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center bg-[#FAF8F3]/90 text-[#183D35] opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </button>
                  <figcaption className="p-5">
                    <div className="text-xs text-[#C2A478] font-medium">
                      {item.category} · {item.architecturalNote}
                    </div>
                    <h2 className="mt-1 font-serif text-xl font-medium text-[#183D35]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#183D35]/75">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#102B25]/95 p-4 text-[#FAF8F3] sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery viewer: ${activeItem.title}`}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              if (startX !== null && endX !== null) {
                const delta = endX - startX;
                if (delta > 45) goPrev();
                else if (delta < -45) goNext();
              }
              touchStartXRef.current = null;
            }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs text-[#F0E7DB]/80 tabular-nums">
                <span>
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeItem.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Central Media */}
            <div className="relative my-4 flex flex-1 items-center justify-center gap-4 overflow-hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 sm:flex"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[68vh] w-full max-w-4xl overflow-hidden border border-[#FAF8F3]/20 bg-[#F0E7DB]"
              >
                <div className="aspect-[16/10] w-full">
                  <GalleryVisual item={activeItem} className="object-contain sm:object-cover" />
                </div>
              </motion.div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 sm:flex"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Caption & Mobile Controls */}
            <div className="mx-auto flex w-full max-w-4xl flex-col justify-between gap-4 border-t border-[#FAF8F3]/15 pt-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#FAF8F3]">
                  {activeItem.title}
                </h2>
                <p className="mt-1 text-sm text-[#F0E7DB]/80">{activeItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 border border-[#FAF8F3]/25 px-4 text-xs font-medium"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 border border-[#FAF8F3]/25 px-4 text-xs font-medium"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionWrapper>
  );
}
