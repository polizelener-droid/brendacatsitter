import React, { useEffect, useState } from 'react';
import { useContent } from '../content/ContentContext';
import { CheckCircle, ChevronLeft, ChevronRight, Heart, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const updateCards = () => setCardsPerPage(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    updateCards();
    window.addEventListener('resize', updateCards);
    return () => window.removeEventListener('resize', updateCards);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - cardsPerPage);
  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [currentIndex, maxIndex]);

  const move = (direction: number) => {
    setCurrentIndex((index) => {
      if (maxIndex === 0) return 0;
      if (index + direction > maxIndex) return 0;
      if (index + direction < 0) return maxIndex;
      return index + direction;
    });
  };

  return (
    <section id="resenas" className="py-14 sm:py-16 bg-[#e2e8dc] border-t border-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8b6680] mb-2">Experiencias reales</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#275240] tracking-tight font-display">
              Lo que dicen las familias que me confían sus gatos
            </h2>
            <p className="mt-2 text-sm text-[#52715d]">Opiniones reales de tutores publicadas en Instagram.</p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button onClick={() => move(-1)} aria-label="Opiniones anteriores" className="w-10 h-10 rounded-full bg-white border border-[#275240]/15 text-[#275240] flex items-center justify-center hover:bg-[#f7f9f5] transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => move(1)} aria-label="Más opiniones" className="w-10 h-10 rounded-full bg-white border border-[#275240]/15 text-[#275240] flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#f7f9f5] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentIndex * (100 / cardsPerPage)}%)` }}>
            {testimonials.map((item) => (
              <div key={item.id} className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2 py-2">
                <article className="h-full min-h-[230px] bg-white rounded-2xl p-5 sm:p-6 border border-[#275240]/10 shadow-sm flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-[#275240] truncate">{item.author}</span>
                        <CheckCircle className="w-3.5 h-3.5 text-[#52715d] shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#64806d] mt-0.5">{item.date || 'Instagram'}</p>
                    </div>
                    <Quote className="w-6 h-6 text-[#b6c8b0] shrink-0" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#275240] flex-1">{item.quote}</p>
                  <div className="mt-5 pt-3 border-t border-[#e2e8dc] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#52715d] truncate">{item.catName && !['mis amores', 'mis michis'].includes(item.catName.trim().toLowerCase()) ? `🐾 ${item.catName}` : ''}</span>
                    <Heart className="w-4 h-4 text-[#8b6680] shrink-0" />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mt-5" aria-label="Elegir grupo de opiniones">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button key={index} onClick={() => setCurrentIndex(index)} aria-label={'Ir a opiniones ' + (index + 1)} aria-current={currentIndex === index ? 'true' : undefined} className={'h-2 rounded-full transition-all duration-300 ' + (currentIndex === index ? 'w-7 bg-[#275240]' : 'w-2 bg-[#275240]/25 hover:bg-[#275240]/50')} />
          ))}
        </div>
      </div>
    </section>
  );
};
