import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import brendaPhoto1 from '../assets/images/brenda-michis.jpg';
import brendaPhoto2 from '../assets/images/brenda_cat_selfie_1785359588288.jpg';
import brendaPhoto3 from '../assets/images/brenda_con_gato.png';
import brendaPhoto4 from '../assets/images/brenda_photo_1785342893823.jpg';

const photos = [
  { src: brendaPhoto1, alt: 'Brenda con uno de los michis que cuida' },
  { src: brendaPhoto2, alt: 'Brenda disfrutando un momento con un gato' },
  { src: brendaPhoto3, alt: 'Brenda acompañada de un michi' },
  { src: brendaPhoto4, alt: 'Brenda junto a uno de sus gatos' },
];

export const AboutSection: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <section id="sobre-mi" className="bg-[#e2e8dc] py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 rounded-[2rem] border border-[#275240]/10 bg-white p-4 shadow-sm sm:p-6 md:grid-cols-[300px_1fr] md:gap-8">
          <div className="relative mx-auto w-full max-w-[300px]">
            <div className="overflow-hidden rounded-2xl bg-[#f5f3ed] shadow-sm">
              {photos.map((photo, index) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className={`aspect-[4/5] w-full object-cover transition-opacity duration-500 ${index === active ? 'relative opacity-100' : 'absolute inset-0 opacity-0'}`}
                  aria-hidden={index !== active}
                />
              ))}
            </div>
            <button type="button" onClick={previous} aria-label="Foto anterior" className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#275240] shadow-md transition hover:bg-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={next} aria-label="Foto siguiente" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#275240] shadow-md transition hover:bg-white">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="mt-3 flex items-center justify-center gap-2">
              {photos.map((photo, index) => (
                <button key={photo.src} type="button" onClick={() => setActive(index)} aria-label={`Ver foto ${index + 1}`} aria-current={index === active} className={`h-2 rounded-full transition-all ${index === active ? 'w-6 bg-[#275240]' : 'w-2 bg-[#275240]/25 hover:bg-[#275240]/50'}`} />
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#275240]/55">Sobre mí</p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#275240] sm:text-3xl">Hola, soy Brenda</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#275240]/80 sm:text-base md:mx-0">
              Los gatos son mi debilidad, y por amor a ellos empecé de a poco. Hoy los cuido en sus casas, donde se sienten seguros, con sus mimos, sus juegos y sus horarios de siempre, para que vos puedas irte tranquilo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
