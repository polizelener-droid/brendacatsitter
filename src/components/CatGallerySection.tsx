import React from 'react';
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

  if (!cats.length) return null;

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
            const photos = cats.filter((_, index) => index % SHOWCASES.length === cardIndex);
            const selectedPhotos = photos.length ? photos : cats.slice(cardIndex, cardIndex + 1);
            const cover = selectedPhotos[0];
            const supporting = selectedPhotos.slice(1, 3);

            return (
              <article
                key={item.number}
                className="group overflow-hidden rounded-[1.6rem] border border-[#275240]/10 bg-white shadow-[0_12px_40px_rgba(39,82,64,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(39,82,64,0.12)]"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-[#e2e8dc]">
                  <img
                    src={cover.image}
                    alt="Gato cuidado en su hogar"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14231c]/45 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-[#275240] backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <span className="absolute bottom-4 right-5 font-display text-5xl font-black text-white/80">
                    {item.number}
                  </span>
                </div>

                {supporting.length > 0 && (
                  <div className="grid h-24 grid-cols-2 gap-1.5 bg-white p-1.5">
                    {supporting.map((cat) => (
                      <div key={cat.id} className="overflow-hidden rounded-lg bg-[#e2e8dc]">
                        <img
                          src={cat.image}
                          alt="Otra visita de BrendaCatSitter"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    ))}
                    {supporting.length === 1 && <div className="rounded-lg bg-[#e2e8dc]" />}
                  </div>
                )}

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
            Cada visita es diferente. El cuidado, siempre con amor.
          </p>
          <span className="h-px w-10 bg-[#cbd8c9]" />
        </div>
      </div>
    </section>
  );
};
