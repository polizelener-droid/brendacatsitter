import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CAT_CLIENTS } from '../data/catData';
import { useContent } from '../content/ContentContext';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';

export const CatGallerySection: React.FC = () => {
  const { cats: remoteCats } = useContent();
  const cats = [...(remoteCats?.length ? remoteCats : CAT_CLIENTS)].sort((a, b) =>
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }),
  );
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(true);
  const selectedCat = selectedPhotoIndex === null ? null : cats[selectedPhotoIndex];
  const firstRow = cats.filter((_, index) => index % 2 === 0);
  const secondRow = cats.filter((_, index) => index % 2 !== 0);
  const rowTwo = secondRow.length ? secondRow : cats;

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhotoIndex(null);
      if (event.key === 'ArrowLeft') {
        setSelectedPhotoIndex((index) => (index === null ? index : (index - 1 + cats.length) % cats.length));
      }
      if (event.key === 'ArrowRight') {
        setSelectedPhotoIndex((index) => (index === null ? index : (index + 1) % cats.length));
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPhotoIndex, cats.length]);

  if (!cats.length) return null;

  const photoStrip = (rowCats: typeof cats, reverse = false) => {
    const loopCats = [...rowCats, ...rowCats];
    return (
      <div className="group/strip overflow-hidden">
        <div className={`cats-motion-track flex w-max gap-3 pr-3 sm:gap-4 sm:pr-4 ${reverse ? 'animate-[cats-drift-reverse_150s_linear_infinite]' : 'animate-[cats-drift_150s_linear_infinite]'} ${isPaused ? '[animation-play-state:paused]' : 'group-hover/strip:[animation-play-state:paused]'}`}>
          {loopCats.map((cat, index) => {
            const originalIndex = cats.indexOf(cat);
            return (
              <button
                key={`${cat.id}-${index}`}
                type="button"
                onClick={() => setSelectedPhotoIndex(originalIndex)}
                aria-label={`Ver foto de ${cat.name}`}
                className="group relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#e4e9e1] text-left shadow-sm transition duration-300 hover:scale-[1.04] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66816d] sm:h-48 sm:w-40 lg:h-52 lg:w-44"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14231c]/75 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 truncate px-3 pb-3 font-display text-xs font-bold text-white sm:text-sm">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="fotos" className="overflow-hidden bg-[#f7f8f4] py-12 sm:py-16">
      <style>{`
        @keyframes cats-drift { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes cats-drift-reverse { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) {
          .cats-motion-track { animation: none !important; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">
        <div className="mb-7 px-4 text-center sm:mb-9">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#789078] sm:text-xs">La familia BrendaCatSitter</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#275240] sm:text-4xl">Conocé a los michis que cuido</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#526b59] sm:text-base">Algunos de los gatitos que acompaño en sus casas, con mucho cariño y cuidado.</p>
        </div>

        <div className="relative space-y-3 sm:space-y-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f7f8f4] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#f7f8f4] to-transparent sm:w-20" />
          {photoStrip(firstRow)}
          {photoStrip(rowTwo, true)}
        </div>

        <div className="mt-5 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-pressed={isPaused}
            className="inline-flex items-center gap-2 rounded-full border border-[#cbd8c9] bg-white px-4 py-2 text-xs font-semibold text-[#275240] shadow-sm transition hover:bg-[#eaf0e7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66816d]"
          >
            {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {isPaused ? 'Activar movimiento' : 'Pausar movimiento'}
          </button>
          <p className="text-center text-[10px] font-medium tracking-wide text-[#789078] sm:text-xs">Tocá cualquier foto para verla más de cerca</p>
        </div>
      </div>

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
