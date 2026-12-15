import React, { useState } from 'react';
import { useContent } from '../content/ContentContext';
import { CheckCircle, Pause, Play, Heart, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useContent();
  const [isPlaying, setIsPlaying] = useState(true);

  const firstLane = testimonials.filter((_, index) => index % 2 === 0);
  const secondLane = testimonials.filter((_, index) => index % 2 !== 0);

  const Review = ({ item }: { item: (typeof testimonials)[number] }) => (
    <article className="w-[280px] sm:w-[340px] shrink-0 bg-white rounded-2xl p-5 sm:p-6 border border-[#275240]/10 shadow-sm">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <p className="font-bold text-sm text-[#275240] truncate">{item.author}</p>
          <p className="text-[11px] text-[#64806d] mt-0.5">{item.date || 'Instagram'}</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-[#e2e8dc] flex items-center justify-center shrink-0">
          <span className="text-sm font-bold text-[#275240]">{item.author.charAt(1).toUpperCase()}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Quote className="w-5 h-5 text-[#8b6680] shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed text-[#275240]">{item.quote}</p>
      </div>
      <div className="mt-5 pt-3 border-t border-[#e2e8dc] flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#52715d] truncate">
          {item.catName ? `🐾 ${item.catName}` : 'Cuidado a domicilio'}
        </span>
        <Heart className="w-4 h-4 text-[#8b6680] shrink-0" />
      </div>
    </article>
  );

  const renderLane = (items: typeof testimonials, reverse = false) => (
    <div className="overflow-hidden py-2">
      <div
        className={`flex w-max gap-4 ${reverse ? 'reviews-marquee-reverse' : 'reviews-marquee'}`}
        style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
      >
        {[...items, ...items].map((item, index) => (
          <Review key={`${item.id}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );

  return (
    <section id="resenas" className="py-14 sm:py-16 bg-[#e2e8dc] border-t border-white/60">
      <style>{`
        @keyframes reviews-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .reviews-marquee { animation: reviews-marquee 58s linear infinite; }
        .reviews-marquee-reverse { animation: reviews-marquee 64s linear infinite reverse; }
        @media (prefers-reduced-motion: reduce) {
          .reviews-marquee, .reviews-marquee-reverse { animation: none; }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b6680] mb-2">Experiencias reales</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#275240] tracking-tight font-display">
              Lo que dicen las familias que me confían sus gatos
            </h2>
            <p className="mt-2 text-sm text-[#52715d]">Opiniones reales de tutores publicadas en Instagram.</p>
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pausar opiniones' : 'Reproducir opiniones'}
            title={isPlaying ? 'Pausar movimiento' : 'Reanudar movimiento'}
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-full border border-[#275240]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#275240] hover:bg-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {renderLane(firstLane)}
        {renderLane(secondLane, true)}
      </div>
    </section>
  );
};
