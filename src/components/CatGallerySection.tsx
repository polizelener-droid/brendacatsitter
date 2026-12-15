import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAT_CLIENTS } from '../data/catData';
import { useContent } from '../content/ContentContext';

const SHOWCASES = [
  {
    number: '01',
    title: 'Cuidado en casa',
    description: 'Cada visita respeta sus espacios y su rutina, para que puedan estar tranquilos en su propio hogar.',
    tag: 'SU CASA, SU LUGAR',
  },
  {
    number: '02',
    title: 'Compañía y juegos',
    description: 'Un rato de atención, compañía y mimos, siempre respetando la personalidad de cada gato.',
    tag: 'TIEMPO DE CALIDAD',
  },
  {
    number: '03',
    title: 'Atención a los detalles',
    description: 'Alimento, agua fresca y arenero limpio: esas pequeñas cosas que hacen la diferencia.',
    tag: 'CUIDADO COTIDIANO',
  },
];

export const CatGallerySection: React.FC = () => {
  const { cats: remoteCats } = useContent();
  const cats = (remoteCats?.length ? remoteCats : CAT_CLIENTS).filter((cat) => Boolean(cat.image));
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const selectedCat = selectedPhotoIndex === null ? null : cats[selectedPhotoIndex];

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhotoIndex(null);
      if (event.key === 'ArrowLeft') {
        setSelectedPhotoIndex((index) => index === null ? index : (index - 1 + cats.length) % cats.length);
      }
      if (event.key === 'ArrowRight') {
        setSelectedPhotoIndex((index) => index === null ? index : (index + 1) % cats.length);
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

  const photoButton = (cat: typeof cats[number], className: string, index: number, alt: string) => (
    <button
      type="button"
      key={cat.id}
      onClick={() => setSelectedPhotoIndex(index)}
      aria-label="Ver foto ampliada"
      className={`group/photo block h-full w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#66816d] ${className}`}
    >
      <img
        src={cat.image}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition duration-500 group-hover/photo:scale-105"
      />
    </button>
  );

  return (
    <section id="fotos" className="overflow-hidden bg-[#f7f8f4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#789078] sm:text-xs">
              Un vistazo a mi trabajo
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#275240] sm:text-5xl">
              Así se ven mis visitas
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#526b59] sm:text-base">
              Cada gato tiene sus tiempos y cada casa su propia rutina. Estas fotos muestran un poquito del cariño y la dedicación que pongo en cada visita.
            </p>
          </div>
          <span className="hidden pb-1 text-xs font-semibold tracking-wide text-[#789078] md:block">
            BRENDA CATSITTER&nbsp; / &nbsp;EN CASA
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {SHOWCASES.map((item, cardIndex) => {
            const photos = cats
              .map((cat, index) => ({ cat, index }))
              .filter(({ index }) => index % SHOWCASES.length === cardIndex);
            const cover = photos[0];

            return (
              <article
                key={item.number}
                className="group overflow-hidden rounded-[1.6rem] border border-[#275240]/10 bg-white shadow-[0_12px_40px_rgba(39,82,64,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(39,82,64,0.12)]"
              >
                {cover && (
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#e2e8dc]">
                    {photoButton(cover.cat, 'absolute inset-0', cover.index, 'Foto de un gato cuidado por Brenda')}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14231c]/45 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute left-5 top-5 rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-[#275240] backdrop-blur-sm">
                      {item.tag}
                    </span>
                    <span className="pointer-events-none absolute bottom-4 right-5 font-display text-5xl font-black text-white/80">
                      {item.number}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-1.5 bg-white p-1.5 sm:grid-cols-4">
                  {photos.slice(1).map(({ cat, index }) => (
                    <div key={cat.id} className="aspect-square overflow-hidden rounded-lg bg-[#e2e8dc]">
                      {photoButton(cat, '', index, 'Foto de otro gato cuidado por Brenda')}
                    </div>
                  ))}
                </div>

                <div className="p-5 pb-6 sm:p-6">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#91a18e]">
                    {item.number} / BRENDACATSITTER
                  </p>
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-[#275240] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526b59]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex items-center justify-center gap-3 text-center">
          <span className="h-px w-10 bg-[#cbd8c9]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#789078]">
            Tocá cualquier foto para verla en grande.
          </p>
          <span className="h-px w-10 bg-[#cbd8c9]" />
        </div>
      </div>

      {selectedCat && createPortal(
        <div
          className="fixed inset-0 z-[120] flex h-dvh w-screen items-center justify-center bg-[#101b16]/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <button type="button" onClick={() => setSelectedPhotoIndex(null)} aria-label="Cerrar imagen" className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25">
            <X className="h-6 w-6" />
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedPhotoIndex((index) => index === null ? index : (index - 1 + cats.length) % cats.length); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedPhotoIndex((index) => index === null ? index : (index + 1) % cats.length); }} aria-label="Foto siguiente" className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:flex">
            <ChevronRight className="h-6 w-6" />
          </button>
          <figure className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3" onClick={(event) => event.stopPropagation()}>
            <img src={selectedCat.image} alt="Foto ampliada de un gato cuidado por Brenda" referrerPolicy="no-referrer" className="max-h-[min(86dvh,920px)] max-w-[min(96vw,1100px)] rounded-2xl object-contain shadow-2xl" />
            <figcaption className="text-sm font-semibold text-white/80">{selectedPhotoIndex + 1} de {cats.length}</figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </section>
  );
};
