import React from 'react';
import { Camera, Clock, Heart, PawPrint, ArrowRight } from 'lucide-react';
import { handleHashLinkClick } from '../utils/smoothScroll';
import brendaHeroPhoto from '../assets/images/brenda_hero_cat_sitter_1785293436439.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-[#275240]/10 bg-[#d7dfd2] pb-12 pt-24 sm:pb-16 md:pt-28">
      <div className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-[#edf1e9]/80 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#c4d0be]/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-7 md:grid-cols-[1.02fr_0.98fr] md:gap-10 lg:gap-16 lg:px-9">
        <div className="relative z-10 text-center md:text-left">
          <div className="hero-intro-item hero-intro-1 mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-[#275240]/10 bg-[#eef2eb] px-3.5 py-2 text-[11px] font-extrabold tracking-wide text-[#275240] shadow-sm sm:text-xs md:mx-0">
            <Heart className="h-3.5 w-3.5 fill-[#275240]" />
            CAT SITTER A DOMICILIO
          </div>

          <h1 className="hero-intro-item hero-intro-3 mx-auto max-w-2xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[#275240] sm:text-5xl lg:mx-0 lg:text-[3.6rem]">
            ¿Te vas de viaje?
            <span className="mt-2 block">Tus gatos se quedan en las mejores manos.</span>
          </h1>

          <p className="hero-intro-item hero-intro-4 mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#275240]/80 sm:text-lg md:mx-0">
            Soy Brenda y voy a tu casa para cuidar a tus michis con cariño, respetar sus rutinas y mandarte fotos y novedades de cada visita. Así vos podés disfrutar de tu viaje con tranquilidad.
          </p>

          <div className="hero-intro-item hero-intro-5 mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row md:justify-start">
            <a
              href="#zonas-presupuesto"
              onClick={(e) => handleHashLinkClick(e, '#zonas-presupuesto')}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#275240] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#275240]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1f4435] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#275240] focus-visible:ring-offset-2"
            >
              Calculá tu presupuesto
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#sobre-mi"
              onClick={(e) => handleHashLinkClick(e, '#sobre-mi')}
              className="inline-flex items-center justify-center rounded-2xl border border-[#275240]/20 bg-[#f1f4ed]/90 px-6 py-4 text-sm font-extrabold text-[#275240] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#275240] focus-visible:ring-offset-2"
            >
              Conocé a Brenda
            </a>
          </div>

          <div className="hero-intro-item hero-intro-6 mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-semibold text-[#275240]/80 md:justify-start">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" /> Visitas de 45 minutos</span>
            <span className="inline-flex items-center gap-2"><Camera className="h-4 w-4" /> Fotos y videos</span>
            <span className="inline-flex items-center gap-2"><Heart className="h-4 w-4" /> Atención personalizada</span>
          </div>
        </div>

        <div className="hero-intro-item hero-intro-4 relative mx-auto w-full max-w-[560px] md:ml-auto">
          <div className="absolute -inset-3 rotate-2 rounded-[2.2rem] bg-[#eef2eb] shadow-sm" />
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-[#f1f4ed] bg-[#c4d0be] shadow-xl shadow-[#275240]/15">
            <img
              src={brendaHeroPhoto}
              alt="Brenda compartiendo un momento con un gato"
              className="aspect-[5/4] w-full object-cover object-center sm:aspect-[4/3] md:aspect-[5/6]"
              fetchPriority="high"
            />
          </div>
          <div className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-2xl border border-[#275240]/10 bg-[#f7f8f4] px-4 py-3 shadow-lg sm:bottom-5 sm:-left-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e2e8dc] text-[#275240]"><PawPrint className="h-5 w-5" /></span>
            <span className="text-left text-xs font-bold leading-tight text-[#275240]">Cuidado en su propio hogar</span>
          </div>
        </div>
      </div>
    </section>
  );
};
