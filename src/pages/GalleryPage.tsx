import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { GALLERY_ITEMS } from '../data/clinicData';
import { GalleryCategory, GalleryItem, NavigateOptions, PageRoute } from '../types';

interface GalleryPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const FILTER_TABS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'technology', label: 'Technology' },
  { id: 'consultation', label: 'Consultation' },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const showPrev = () => {
    if (filteredItems.length <= 1 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  };

  const showNext = () => {
    if (filteredItems.length <= 1 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, currentIndex, filteredItems]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-20 md:pt-16 md:pb-28">
      {/* Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
        <div className="lg:col-span-7 space-y-3">
          <p className="font-label-eyebrow text-secondary uppercase">
            Sanctuary &amp; Clinical Excellence
          </p>
          <h1 className="font-display-hero text-on-surface">Inside Derma Glow.</h1>
        </div>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="text-lg leading-relaxed text-on-surface-variant">
            Explore our clinic, care, technology and skincare environment.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="mb-10 md:mb-14">
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap items-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-lg px-5 py-2.5 font-label-ui transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Masonry Grid */}
      <section aria-label="Clinic Photography Gallery">
        <div className="masonry-grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="masonry-item group relative overflow-hidden rounded-2xl bg-surface-container-lowest ambient-shadow border border-outline-variant/20"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View ${item.title}`}
                className="block w-full text-left relative overflow-hidden cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <ClinicImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className={`w-full ${item.heightClass} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/75 via-inverse-surface/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="self-end bg-surface/90 backdrop-blur-sm text-on-surface rounded-full p-2.5 shadow-sm">
                    <ZoomIn className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="bg-surface/95 backdrop-blur-md rounded-xl p-4">
                    <p className="text-xs font-semibold tracking-wider uppercase text-secondary mb-1">
                      {item.categoryLabel}
                    </p>
                    <h2 className="font-headline text-xl text-on-surface">{item.title}</h2>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/80 backdrop-blur-md p-4 md:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl bg-surface-container-lowest rounded-2xl overflow-hidden ambient-shadow-lg"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 bg-surface/95 hover:bg-surface text-on-surface rounded-full p-2.5 shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-surface-container relative">
                <ClinicImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  fallbackTitle={selectedItem.title}
                  priority
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="w-full max-h-[72vh] object-contain bg-surface-container"
                />
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-on-surface flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-on-surface flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
                    </button>
                  </>
                )}
              </div>

              <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="font-label-eyebrow text-secondary uppercase">
                    {selectedItem.categoryLabel}
                    {currentIndex >= 0 && (
                      <span className="tabular-nums text-outline ml-2">
                        · {currentIndex + 1} / {filteredItems.length}
                      </span>
                    )}
                  </p>
                  <h3 id="lightbox-title" className="font-headline text-2xl text-on-surface">
                    {selectedItem.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {selectedItem.subtitle}
                  </p>
                </div>

                <div className="pt-6 border-t border-secondary-fixed-dim/35 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItem(null);
                      onNavigate('contact', { sectionId: 'booking-form' });
                    }}
                    className="inline-flex w-full items-center justify-center bg-primary-container text-on-primary hover:bg-primary transition-colors rounded-xl px-5 py-3 font-label-ui cursor-pointer"
                  >
                    Book Appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex w-full items-center justify-center text-on-surface-variant hover:text-on-surface py-2 font-label-ui transition-colors cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
