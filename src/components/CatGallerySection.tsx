import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CAT_CLIENTS } from '../data/catData';
import { useContent } from '../content/ContentContext';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export const CatGallerySection: React.FC = () => {
  const { cats: remoteCats } = useContent();
  const cats = [...(remoteCats?.length ? remoteCats : CAT_CLIENTS)].sort((a, b) =>
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }),
  );
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [galleryTab, setGalleryTab] = useState<'selection' | 'all'>('selection');
  const selectedCat = selectedPhotoIndex === null ? null : cats[selectedPhotoIndex];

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

  const imageRatios = ['aspect-[4/5]', 'aspect-[5/4]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[5/4]', 'aspect-[3/4]', 'aspect-square'];
  const displayedCats = galleryTab === 'selection' ? cats.slice(0, 8) : cats;

  return (
    <section id="fotos" className="bg-[#f7f8f4] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#789078] sm:text-xs">La familia BrendaCatSitter</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#275240] sm:text-4xl">Conocé a mis michis</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#526b59] sm:text-base">
              Algunas de las caritas que alegraron mis días y que sus familias me confiaron.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-full border border-[#275240]/10 bg-white px-4 py-2 sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#86a58a]" />
            <span className="text-xs font-semibold tabular-nums text-[#275240]">{cats.length} michis en la galería</span>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <div className="inline-flex rounded-full border border-[#275240]/10 bg-white p-1 shadow-sm" role="tablist" aria-label="Mostrar fotos">
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'selection'}
              onClick={() => setGalleryTab('selection')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:px-5 sm:text-sm ${galleryTab === 'selection' ? 'bg-[#275240] text-white shadow-sm' : 'text-[#526b59] hover:bg-[#f0f3ed]'}`}
            >
              Una selección
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'all'}
              onClick={() => setGalleryTab('all')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:px-5 sm:text-sm ${galleryTab === 'all' ? 'bg-[#275240] text-white shadow-sm' : 'text-[#526b59] hover:bg-[#f0f3ed]'}`}
            >
              Ver todos
            </button>
          </div>
          <span className="text-xs font-medium text-[#789078]">
            {galleryTab === 'selection' ? `Mostrando ${displayedCats.length} de ${cats.length}` : `Los ${cats.length} michis`}
          </span>
        </div>

        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {displayedCats.map((cat) => {
            const index = cats.indexOf(cat);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedPhotoIndex(index)}
                aria-label={`Ver foto de ${cat.name}`}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-[#e4e9e1] text-left shadow-[0_2px_10px_rgba(39,82,64,0.06)] outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(39,82,64,0.16)] focus-visible:ring-2 focus-visible:ring-[#66816d] focus-visible:ring-offset-4 sm:mb-4"
              >
                <div className={`relative overflow-hidden ${imageRatios[index % imageRatios.length]}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14231c]/75 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                    <span className="truncate font-display text-sm font-bold text-white drop-shadow-sm sm:text-base">{cat.name}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white opacity-100 backdrop-blur-sm transition duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100" aria-hidden="true">↗</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedCat && createPortal(
        <div
          className="fixed inset-0 z-[120] flex h-dvh w-screen items-center justify-center bg-[#101b16]/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto de ${selectedCat.name}`}
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhotoIndex(null)}
            aria-label="Cerrar imagen"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedPhotoIndex((index) => (index === null ? index : (index - 1 + cats.length) % cats.length));
            }}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedPhotoIndex((index) => (index === null ? index : (index + 1) % cats.length));
            }}
            aria-label="Foto siguiente"
            className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
          <figure className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3" onClick={(event) => event.stopPropagation()}>
            <img
              src={selectedCat.image}
              alt={selectedCat.name}
              referrerPolicy="no-referrer"
              className="max-h-[min(86dvh,920px)] max-w-[min(96vw,1100px)] rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="font-display text-lg font-bold text-white sm:text-2xl">{selectedCat.name}</figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </section>
  );
};
