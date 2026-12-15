import React, { useEffect } from 'react';
import { BudgetCalculatorSection } from '../components/BudgetCalculatorSection';

type ZoneKey = 'zone1' | 'zone2';

type Neighborhood = {
  name: string;
  zone: ZoneKey;
};

const neighborhoods: Neighborhood[] = [
  { name: 'Santos Lugares', zone: 'zone1' },
  { name: 'Villa Devoto', zone: 'zone1' },
  { name: 'Agronomía', zone: 'zone1' },
  { name: 'Paternal', zone: 'zone2' },
  { name: 'Villa Real', zone: 'zone1' },
  { name: 'Vicente López', zone: 'zone1' },
  { name: 'Saavedra', zone: 'zone1' },
  { name: 'Núñez', zone: 'zone1' },
  { name: 'Belgrano', zone: 'zone1' },
  { name: 'Villa Pueyrredón', zone: 'zone1' },
  { name: 'Villa Urquiza', zone: 'zone1' },
  { name: 'Coghlan', zone: 'zone1' },
  { name: 'Colegiales', zone: 'zone1' },
  { name: 'Villa Martelli', zone: 'zone1' },
  { name: 'Sáenz Peña', zone: 'zone1' },
  { name: 'San Martín', zone: 'zone1' },
  { name: 'Villa del Parque', zone: 'zone1' },
  { name: 'Monte Castro', zone: 'zone1' },
  { name: 'Munro', zone: 'zone2' },
  { name: 'Florida', zone: 'zone2' },
  { name: 'Martínez', zone: 'zone2' },
  { name: 'Palermo', zone: 'zone2' },
  { name: 'Recoleta', zone: 'zone2' },
  { name: 'Villa Crespo', zone: 'zone2' },
  { name: 'Chacarita', zone: 'zone2' },
  { name: 'Parque Chas', zone: 'zone2' },
  { name: 'Almagro', zone: 'zone2' },
  { name: 'Caballito', zone: 'zone2' },
  { name: 'Flores', zone: 'zone2' },
  { name: 'San Isidro', zone: 'zone2' },
  { name: 'La Lucila', zone: 'zone2' },
  { name: 'Olivos', zone: 'zone2' },
  { name: 'Puerto Madero', zone: 'zone2' },
];

const zoneStyles: Record<ZoneKey, string> = {
  zone1: 'border-[#a8c9df] bg-[#dff1fb] text-[#3e6f8f]',
  zone2: 'border-[#dfb4c9] bg-[#f8ddea] text-[#935b77]',
};

export const BudgetPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#d7dfd2] text-zinc-900 font-sans">
      <main className="mx-auto grid min-h-screen max-w-6xl items-start gap-5 px-3 py-4 sm:px-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="[&_#presupuesto]:mt-0 [&_#presupuesto]:border-t-0 [&_#presupuesto]:pt-0 [&_p.capitalize]:normal-case [&_p.capitalize]:first-letter:uppercase">
          <a href="/" className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#275240] shadow-sm">
            <img src="/brenda-logo.jpg" alt="" className="h-7 w-7 rounded-full object-cover" />
            Volver al inicio
          </a>
          <BudgetCalculatorSection />
        </div>

        <aside className="mt-6 rounded-[1.75rem] border border-[#275240]/10 bg-[#f7f8f4] p-4 sm:p-5 lg:sticky lg:top-6">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#275240] sm:text-2xl">
            Zonas de cobertura
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#275240]/60 sm:text-sm">
            Revisá qué barrios corresponden a cada zona antes de elegir tu presupuesto.
          </p>

          <div className="mt-4 space-y-2">
            {[
              { zone: 'Zona 1', style: zoneStyles.zone1, prices: ['$20.000', '$25.000', '$30.000'] },
              { zone: 'Zona 2', style: zoneStyles.zone2, prices: ['$25.000', '$30.000', '$35.000'] },
            ].map((item) => (
              <div key={item.zone} className={`rounded-2xl border p-3 text-xs ${item.style}`}>
                <strong className="text-sm">{item.zone}, por visita</strong>
                {['Lunes a viernes', 'Sábados', 'Domingos y feriados'].map((day, index) => (
                  <div key={day} className="mt-1 flex justify-between gap-3">
                    <span>{day}</span>
                    <strong>{item.prices[index]}</strong>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-[#275240]/10 bg-white p-3">
            <div className="relative flex flex-wrap gap-2">
              {[...neighborhoods].sort((a, b) => a.zone.localeCompare(b.zone)).map((neighborhood) => (
                <span
                  key={neighborhood.name}
                  className={`inline-flex min-h-9 items-center justify-center rounded-2xl border px-3 py-1.5 text-center text-[10px] font-extrabold leading-tight sm:text-[11px] ${zoneStyles[neighborhood.zone]}`}
                >
                  {neighborhood.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-extrabold sm:text-sm">
            <span className="inline-flex items-center gap-2 text-[#4a7ea0]">
              <span className="h-3 w-3 rounded-full bg-[#8fc1df]" /> Zona 1
            </span>
            <span className="inline-flex items-center gap-2 text-[#a46a87]">
              <span className="h-3 w-3 rounded-full bg-[#e4a9c6]" /> Zona 2
            </span>
          </div>
        </aside>
      </main>
    </div>
  );
};
