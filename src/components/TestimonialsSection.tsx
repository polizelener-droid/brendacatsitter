import React, { useEffect, useState } from 'react';
import { useContent } from '../content/ContentContext';
import { CheckCircle, ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Pause, Play } from 'lucide-react';

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const TestimonialsSection: React.FC = () => {
  const { testimonials, cats } = useContent();
  const findCatPhoto = (catName?: string) => {
    if (!catName) return undefined;
    const names = catName.split(/,| y /).map(normalize).filter(Boolean);
    for (const name of names) {
      const cat = cats.find((item) => normalize(item.name) === name);
      if (cat?.image) return cat.image;
    }
    return undefined;
  };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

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

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((index) => index >= maxIndex ? 0 : index + 1);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const move = (direction: number) => {
    setCurrentIndex((index) => {
      if (maxIndex === 0) return 0;
      if (index + direction > maxIndex) return 0;
      if (index + direction < 0) return maxIndex;
      return index + direction;
    });
  };

  return (
    <section id="resenas" className="py-14 sm:py-16 bg-[#e2e8dc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-7">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8b6680] mb-2">Reseñas de Instagram</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#275240] tracking-tight font-display">
              Lo que dicen las familias que me confían sus gatos
            </h2>
            <p className="mt-2 text-sm text-[#52715d]">Mensajes de quienes ya confiaron en mí.</p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button onClick={() => setIsPaused((paused) => !paused)} aria-label={isPaused ? "Reanudar carrusel" : "Pausar carrusel"} title={isPaused ? "Reanudar" : "Pausar"} className="w-10 h-10 rounded-full bg-white border border-[#275240]/15 text-[#275240] flex items-center justify-center hover:bg-[#f7f9f5] transition-colors">
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button onClick={() => move(-1)} aria-label="Opiniones anteriores" className="w-10 h-10 rounded-full bg-white border border-[#275240]/15 text-[#275240] flex items-center justify-center hover:bg-[#f7f9f5] transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => move(1)} aria-label="Más opiniones" className="w-10 h-10 rounded-full bg-white border border-[#275240]/15 text-[#275240] flex items-center justify-center hover:bg-[#f7f9f5] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocusCapture={() => setIsPaused(true)} onBlurCapture={() => setIsPaused(false)}>
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentIndex * (100 / cardsPerPage)}%)` }}>
            {testimonials.map((item) => (
              <div key={item.id} className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2 py-2">
                <article className="h-full min-h-[205px] bg-white rounded-xl border border-[#275240]/10 shadow-[0_2px_8px_rgba(39,82,64,0.06)] flex flex-col overflow-hidden">
                  <div className="px-5 pt-5 pb-4 flex items-center gap-3">
                    {findCatPhoto(item.catName) ? (
                      <img src={findCatPhoto(item.catName)} alt={item.catName} loading="lazy" referrerPolicy="no-referrer" className="w-11 h-11 rounded-full border-2 border-[#dfb4c9] object-cover object-top shrink-0" />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-[#e2e8dc] border border-[#275240]/10 flex items-center justify-center text-[#275240] font-bold text-sm shrink-0">
                        {item.author.replace('@', '').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-[13px] text-[#275240] truncate">{item.author}</span>
                        {item.verified && <CheckCircle className="w-3.5 h-3.5 text-[#52715d] shrink-0" />}
                      </div>
                      <p className="text-[11px] text-[#829187] mt-0.5">{item.catName ? `Cuidé a ${item.catName}` : item.date || 'Instagram'}</p>
                    </div>
                    <span className="text-[#8b6680] text-lg leading-none tracking-tight">•••</span>
                  </div>

                  <div className="px-5 pb-5 flex-1">
                    <p className="text-[14px] leading-[1.65] text-[#344d3e]">{item.quote}</p>
                  </div>

                  <div className="px-5 py-3 border-t border-[#e9eee6] flex items-center gap-4 text-[#52715d]">
                    <Heart className="w-[19px] h-[19px]" strokeWidth={1.7} />
                    <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.7} />
                    <Send className="w-[17px] h-[17px]" strokeWidth={1.7} />
                    <span className="ml-auto text-[10px] font-medium text-[#91a092]">Instagram</span>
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
