import React from 'react';
import brendaPhoto from '../assets/images/WhatsApp Image 2026-12-18 at 12.20.42.jpeg';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-mi" className="bg-[#e2e8dc] py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 rounded-[2rem] border border-[#275240]/10 bg-white p-4 pb-16 shadow-sm sm:p-6 sm:pb-6 md:grid-cols-[280px_1fr] md:gap-8">
          <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl">
            <img
              src={brendaPhoto}
              alt="Brenda sonriendo junto a un gato"
              referrerPolicy="no-referrer"
              className="aspect-[4/5] w-full scale-[1.1] object-cover object-[58%_30%] shadow-sm"
            />
          </div>

          <div className="text-center md:text-left">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#275240]/55">
              Sobre mí
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#275240] sm:text-3xl">
              Hola, soy Brenda
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-[1.8] text-[#275240]/80 sm:text-base md:mx-0">
              Los gatos son mi debilidad y disfruto mucho compartir tiempo con ellos. Por eso los cuido en sus propias casas, respetando sus costumbres, sus espacios y su personalidad. Quiero que estén tranquilos y que vos puedas irte sabiendo que están acompañados y bien cuidados. Antes de empezar, coordinamos una entrevista gratuita para conocernos y charlar sobre todo lo que necesita tu michi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
