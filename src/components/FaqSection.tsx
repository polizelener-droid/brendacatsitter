import React from 'react';
import {
  Calculator,
  Camera,
  CreditCard,
  ChevronDown,
  Clock3,
  Coffee,
  MapPin,
  MessageCircle,
  KeyRound,
  CalendarX2,
  PawPrint,
} from 'lucide-react';

const faqs = [
  {
    question: '¿Cómo se realiza la entrega y devolución de las llaves?',
    answer: 'La entrega y devolución de las llaves quedan a cargo del cliente. Coordinamos previamente cómo y cuándo realizarlas.',
    icon: KeyRound,
    number: '07',
  },
  {
    question: '¿Qué formas de pago aceptás y cuándo se abona?',
    answer: 'Acepto efectivo y transferencia. Para confirmar la reserva, se abona el 50% del total por adelantado y el 50% restante al finalizar el servicio.',
    icon: CreditCard,
    number: '08',
  },
  {
    question: '¿Qué pasa si cancelo o vuelvo antes de lo previsto?',
    answer: 'Las reservas no tienen reintegro, incluso si volvés antes de la fecha prevista y ya no necesitás todas las visitas contratadas. Si necesitás cambiar las fechas, podemos reprogramar el servicio, sujeto a disponibilidad.',
    icon: CalendarX2,
    number: '09',
  },
  {
    question: '¿Cuánto dura cada visita?',
    answer: 'Cada visita dura 45 minutos. Durante ese tiempo me ocupo del cuidado, la rutina, la higiene, el juego y la compañía de tu gato.',
    icon: Clock3,
    number: '01',
  },
  {
    question: '¿Mandás fotos y videos?',
    answer: 'Sí. Durante cada visita te mando fotos, videos y novedades por WhatsApp para que sepas cómo está tu gato.',
    icon: Camera,
    number: '02',
  },
  {
    question: '¿Con quién hablo para reservar?',
    answer: 'Hablás directamente conmigo, Brenda, sin importar si estás en Zona 1 o Zona 2.',
    icon: MessageCircle,
    number: '03',
  },
  {
    question: '¿Qué pasa si mi barrio no aparece?',
    answer: 'Si tu barrio queda cerca de mi zona de cobertura, escribime igual. Reviso la ubicación y mi disponibilidad antes de confirmarte.',
    icon: MapPin,
    number: '04',
  },
  {
    question: '¿Puedo saber el precio antes de escribir?',
    answer: 'Sí. En “Zonas, tarifas y presupuesto” podés elegir tu zona, cantidad de gatos y días para obtener un presupuesto estimado antes de escribirme.',
    icon: Calculator,
    number: '05',
  },
  {
    question: '¿Hay una instancia para conocernos antes?',
    answer: 'Sí. Podemos coordinar una entrevista presencial o una charla virtual gratuita antes de que reserves el servicio.',
    icon: Coffee,
    number: '06',
  },
] as const;

export const FaqSection: React.FC = () => (
  <section id="preguntas" className="relative overflow-hidden bg-[#e2e8dc] py-14 sm:py-16 scroll-mt-24">
    <div className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-white/35 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#c9d8c8]/45 blur-3xl" />

    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl sm:mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#275240]/10 bg-white/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#52745f]">
          <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
          Antes de reservar
        </div>
        <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#275240] sm:text-4xl">
          Algunas dudas, <span className="text-[#8b6680]">resueltas.</span>
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#275240]/65 sm:text-base">
          Todo lo que necesitás saber antes de reservar el cuidado de tu gato.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {faqs.map((faq) => {
          const Icon = faq.icon;
          return (
            <details
              key={faq.question}
              className="group rounded-2xl border border-[#275240]/10 bg-[#fffefa]/90 shadow-[0_3px_12px_rgba(39,82,64,0.045)] transition duration-200 hover:-translate-y-0.5 hover:border-[#275240]/20 hover:shadow-md open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3.5 p-4 text-left sm:p-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf0e6] text-[#275240] transition-colors group-open:bg-[#f8ddea] group-open:text-[#935b77]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mb-1 block text-[10px] font-extrabold tracking-[0.14em] text-[#9aab98]">{faq.number} / FAQ</span>
                  <span className="block text-sm font-extrabold leading-snug text-[#275240] sm:text-[15px]">{faq.question}</span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#275240]/10 bg-white text-[#52745f] transition duration-200 group-open:rotate-180 group-open:bg-[#275240] group-open:text-white">
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="ml-[4.65rem] mr-4 border-t border-[#275240]/10 pb-5 pt-3 sm:ml-[5.25rem] sm:mr-5">
                <p className="text-sm leading-relaxed text-[#275240]/70">{faq.answer}</p>
              </div>
            </details>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#275240] px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-base font-extrabold">¿Te quedó alguna duda?</p>
          <p className="mt-0.5 text-xs text-white/70">Escribime y lo charlamos. Estoy para ayudarte.</p>
        </div>
        <a
          href="https://wa.me/5491161386748?text=Hola%20Bren%2C%20tengo%20una%20consulta%20sobre%20el%20servicio."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#275240] transition hover:bg-[#f8ddea]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Consultar por WhatsApp
        </a>
      </div>
    </div>
  </section>
);
