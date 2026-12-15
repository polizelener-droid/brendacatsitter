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

  const rotations = ['-rotate-[1.2deg]', 'rotate-[1deg]', 'rotate-[-0.5deg]', 'rotate-[1.5deg]', 'rotate-0', 'rotate-[-1deg]'];
  const sizes = ['aspect-[4/5]', 'aspect-[5/4]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[5/4]'];

  return (
    <section id="fotos" className="overflow-hidden bg-[#e2e8dc] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#275240]/10 bg-white/60 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#66816d] sm:text-xs">
            <span aria-hidden="true">✳</span> Un álbum lleno de bigotes
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#275240] sm:text-3xl">Michis que ya cuidé</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#275240]/65 sm:text-base">
            Cada uno tiene su historia. Estas son algunas de las caritas que sus familias me confiaron.
          </p>
        </div>

        <div className="relative rounded-[2rem] border border-[#275240]/10 bg-[#f5f4ec] p-3 shadow-[0_18px_55px_rgba(39,82,64,0.08)] sm:p-7 lg:p-9">
          <span aria-hidden="true" className="pointer-events-none absolute left-5 top-5 hidden -rotate-12 text-2xl text-[#c58d9b]/70 sm:block">✳</span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-7 right-7 hidden rotate-12 text-3xl text-[#9aaf91]/70 sm:block">♡</span>

          <div className="columns-2 gap-4 sm:columns-3 sm:gap-5 lg:columns-4 lg:gap-6">
            {cats.map((cat, index) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedPhotoIndex(index)}
                aria-label={`Ver foto de ${cat.name}`}
                className={`group mb-4 block w-full break-inside-avoid text-left sm:mb-5 ${rotations[index % rotations.length]} transition duration-300 ease-out hover:z-10 hover:rotate-0 hover:scale-[1.035] hover:drop-shadow-xl focus-visible:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66816d] focus-visible:ring-offset-4`}
              >
                <span className="block rounded-[5px] bg-white p-2 pb-3 shadow-[0_3px_12px_rgba(39,82,64,0.12)] sm:p-2.5 sm:pb-4">
                  <span className={`block overflow-hidden bg-[#e5e8df] ${sizes[index % sizes.length]}`}>
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </span>
                  <span className="mt-2 block truncate px-1 text-center font-display text-xs font-bold tracking-wide text-[#275240] sm:mt-3 sm:text-sm">
                    {cat.name}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <p className="mt-5 text-center text-[10px] font-medium tracking-wide text-[#275240]/45 sm:mt-7 sm:text-xs">
            Hechos de momentos reales, ronroneos y mucho cariño.
          </p>
        </div>
      </div>

      {selectedCat && createPortal(
        <div
          className="fixed inset-0 z-[120] flex h-dvh w-screen items-center justify-center bg-[#14231c]/95 p-3 backdrop-blur-sm sm:p-6"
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
              className="max-h-[min(86dvh,920px)] max-w-[min(96vw,1100px)] rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="font-display text-lg font-bold text-white sm:text-2xl">{selectedCat.name}</figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </section>
  );
};
