import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CAT_CLIENTS } from '../data/catData';
import { useContent } from '../content/ContentContext';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';

export const CatGallerySection: React.FC = () => {
  const { cats: remoteCats } = useContent();
  const cats = [...(remoteCats?.length ? remoteCats : CAT_CLIENTS)].sort((a, b) =>
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }),
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const selectedCat = selectedPhotoIndex === null ? null : cats[selectedPhotoIndex];
  const cardWidth = () => (trackRef.current?.querySelector<HTMLElement>('[data-gallery-card]')?.offsetWidth ?? 250) + 16;

  useEffect(() => {
    if (selectedPhotoIndex === null && !showAll) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (selectedPhotoIndex !== null) setSelectedPhotoIndex(null);
        else setShowAll(false);
      }
      if (selectedPhotoIndex !== null && event.key === 'ArrowLeft') {
        setSelectedPhotoIndex((index) => (index === null ? index : (index - 1 + cats.length) % cats.length));
      }
      if (selectedPhotoIndex !== null && event.key === 'ArrowRight') {
        setSelectedPhotoIndex((index) => (index === null ? index : (index + 1) % cats.length));
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPhotoIndex, showAll, cats.length]);

  if (!cats.length) return null;

  const scroll = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * cardWidth() * 2, behavior: 'smooth' });
  };

  const updatePage = () => {
    const track = trackRef.current;
    if (!track) return;
    const page = Math.round(track.scrollLeft / Math.max(1, cardWidth() * 2));
    setActivePage(page);
  };

  const openPhoto = (cat: typeof cats[number]) => {
    setShowAll(false);
    setSelectedPhotoIndex(cats.indexOf(cat));
  };

  const photoCard = (cat: typeof cats[number], index: number, compact = false) => (
    <button
      key={cat.id}
      data-gallery-card
      type="button"
      onClick={() => openPhoto(cat)}
      aria-label={`Ver foto de ${cat.name}`}
      className={`group relative block shrink-0 snap-start overflow-hidden rounded-2xl bg-[#e4e9e1] text-left shadow-[0_3px_12px_rgba(39,82,64,0.08)] outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(39,82,64,0.17)] focus-visible:ring-2 focus-visible:ring-[#66816d] focus-visible:ring-offset-4 ${compact ? 'w-[68vw] max-w-[270px] sm:w-[34%] sm:max-w-none lg:w-[23.5%]' : 'w-full'}`}
    >
      <div className={`relative overflow-hidden ${index % 3 === 1 ? 'aspect-[5/4]' : 'aspect-[4/5]'}`}>
        <img src={cat.image} alt={cat.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.08]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14231c]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
          <span className="truncate font-display text-sm font-bold text-white sm:text-base">{cat.name}</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white opacity-100 backdrop-blur-sm transition sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </div>
    </button>
  );

  return (
    <section id="fotos" className="overflow-hidden bg-[#f7f8f4] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#789078] sm:text-xs">La familia BrendaCatSitter</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#275240] sm:text-4xl">Conocé a mis michis</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#526b59] sm:text-base">Un vistazo a algunas de las caritas que sus familias me confiaron.</p>
          </div>
          <span className="flex w-fit items-center gap-2 rounded-full border border-[#275240]/10 bg-white px-4 py-2 text-xs font-semibold text-[#275240]">
            <span className="h-2 w-2 rounded-full bg-[#86a58a]" /> {cats.length} michis
          </span>
        </div>

        <div className="relative">
          <div className="mb-3 flex items-center justify-end gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Fotos anteriores" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#275240]/15 bg-white text-[#275240] shadow-sm transition hover:bg-[#e8eee6]">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Más fotos" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#275240]/15 bg-white text-[#275240] shadow-sm transition hover:bg-[#e8eee6]">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div ref={trackRef} onScroll={updatePage} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {cats.map((cat, index) => photoCard(cat, index, true))}
          </div>

          <div className="mt-1 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-1.5" aria-label="Progreso de la galería">
              {Array.from({ length: Math.max(1, Math.ceil(cats.length / 2)) }).slice(0, 8).map((_, index) => (
                <span key={index} className={`h-1.5 rounded-full transition-all duration-300 ${activePage === index ? 'w-6 bg-[#275240]' : 'w-1.5 bg-[#275240]/20'}`} />
              ))}
            </div>
            <button type="button" onClick={() => setShowAll(true)} className="inline-flex items-center gap-2 rounded-full bg-[#275240] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1f4333] hover:shadow-md sm:text-sm">
              Ver toda la galería <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#789078] sm:hidden">Deslizá para conocerlos a todos</p>
        </div>
      </div>

      {showAll && createPortal(
        <div className="fixed inset-0 z-[115] overflow-y-auto bg-[#f7f8f4] p-4 sm:p-8" role="dialog" aria-modal="true" aria-label="Toda la galería">
          <div className="mx-auto max-w-7xl">
            <div className="sticky top-0 z-10 -mx-4 mb-5 flex items-center justify-between border-b border-[#275240]/10 bg-[#f7f8f4]/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#789078]">BrendaCatSitter</p>
                <h3 className="font-display text-xl font-extrabold text-[#275240] sm:text-2xl">Todos mis michis</h3>
              </div>
              <button type="button" onClick={() => setShowAll(false)} aria-label="Cerrar galería" className="rounded-full bg-[#275240]/8 p-2.5 text-[#275240] transition hover:bg-[#275240]/15"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {cats.map((cat, index) => photoCard(cat, index))}
            </div>
          </div>
        </div>,
        document.body,
      )}

      {selectedCat && createPortal(
        <div className="fixed inset-0 z-[120] flex h-dvh w-screen items-center justify-center bg-[#101b16]/95 p-3 backdrop-blur-md sm:p-6" role="dialog" aria-modal="true" aria-label={`Foto de ${selectedCat.name}`} onClick={() => setSelectedPhotoIndex(null)}>
          <button type="button" onClick={() => setSelectedPhotoIndex(null)} aria-label="Cerrar imagen" className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"><X className="h-6 w-6" /></button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedPhotoIndex((index) => (index === null ? index : (index - 1 + cats.length) % cats.length)); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex"><ChevronLeft className="h-6 w-6" /></button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedPhotoIndex((index) => (index === null ? index : (index + 1) % cats.length)); }} aria-label="Foto siguiente" className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex"><ChevronRight className="h-6 w-6" /></button>
          <figure className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3" onClick={(event) => event.stopPropagation()}>
            <img src={selectedCat.image} alt={selectedCat.name} referrerPolicy="no-referrer" className="max-h-[min(86dvh,920px)] max-w-[min(96vw,1100px)] rounded-2xl object-contain shadow-2xl" />
            <figcaption className="font-display text-lg font-bold text-white sm:text-2xl">{selectedCat.name}</figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </section>
  );
};
