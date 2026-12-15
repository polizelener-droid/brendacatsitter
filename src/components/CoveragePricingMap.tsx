import React from 'react';
import { Clock3, PawPrint } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BudgetCalculatorSection } from './BudgetCalculatorSection';

type ZoneKey = 'zone1' | 'zone2';

type NeighborhoodTile = { name: string; zone: ZoneKey; };

const zoneStyles: Record<ZoneKey, { tile: string; dot: string; card: string; title: string; button: string }> = {
  zone1: {
    tile: 'border-[#a8c9df] bg-[#dff1fb] text-[#3e6f8f]', dot: 'bg-[#8fc1df]', card: 'border-[#a8c9df] bg-[#f4fbff]', title: 'text-[#4a7ea0]', button: 'bg-[#4a7ea0] hover:bg-[#3e6f8f]',
  },
  zone2: {
    tile: 'border-[#dfb4c9] bg-[#f8ddea] text-[#935b77]', dot: 'bg-[#e4a9c6]', card: 'border-[#dfb4c9] bg-[#fff6fa]', title: 'text-[#a46a87]', button: 'bg-[#935b77] hover:bg-[#7e4c65]',
  },
};

const coverageTiles: NeighborhoodTile[] = [
  { name: 'Santos Lugares', zone: 'zone1' }, { name: 'Villa Devoto', zone: 'zone1' }, { name: 'Agronomía', zone: 'zone1' }, { name: 'Villa Real', zone: 'zone1' },
  { name: 'Vicente López', zone: 'zone1' }, { name: 'Saavedra', zone: 'zone1' }, { name: 'Núñez', zone: 'zone1' }, { name: 'Belgrano', zone: 'zone1' }, { name: 'Villa Pueyrredón', zone: 'zone1' },
  { name: 'Villa Urquiza', zone: 'zone1' }, { name: 'Coghlan', zone: 'zone1' }, { name: 'Colegiales', zone: 'zone1' }, { name: 'Villa Martelli', zone: 'zone1' },
  { name: 'Sáenz Peña', zone: 'zone1' }, { name: 'San Martín', zone: 'zone1' }, { name: 'Villa del Parque', zone: 'zone1' }, { name: 'Monte Castro', zone: 'zone1' },
  { name: 'Palermo', zone: 'zone2' }, { name: 'Recoleta', zone: 'zone2' }, { name: 'Villa Crespo', zone: 'zone2' }, { name: 'Chacarita', zone: 'zone2' }, { name: 'Paternal', zone: 'zone2' },
  { name: 'Parque Chas', zone: 'zone2' }, { name: 'Almagro', zone: 'zone2' }, { name: 'Caballito', zone: 'zone2' }, { name: 'Flores', zone: 'zone2' },
  { name: 'San Isidro', zone: 'zone2' }, { name: 'La Lucila', zone: 'zone2' }, { name: 'Olivos', zone: 'zone2' }, { name: 'Puerto Madero', zone: 'zone2' },
  { name: 'Munro', zone: 'zone2' }, { name: 'Florida', zone: 'zone2' }, { name: 'Martínez', zone: 'zone2' },
];

const zones = [
  { key: 'zone1' as const, name: 'Zona 1', prices: [['Lunes a viernes', '$20.000'], ['Sábados', '$25.000'], ['Domingos y feriados', '$30.000']], contactName: 'Bren', whatsappUrl: 'https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20la%20Zona%201.' },
  { key: 'zone2' as const, name: 'Zona 2', prices: [['Lunes a viernes', '$25.000'], ['Sábados', '$30.000'], ['Domingos y feriados', '$35.000']], contactName: 'Bren', whatsappUrl: 'https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20la%20Zona%202.' },
];

const Tile: React.FC<{ tile: NeighborhoodTile }> = ({ tile }) => <div className={`inline-flex min-h-10 items-center justify-center rounded-2xl border px-3.5 py-2 text-center text-[11px] font-extrabold leading-tight sm:text-xs ${zoneStyles[tile.zone].tile}`}>{tile.name}</div>;

// Ubicación aproximada del centro de cada barrio
const coords: Record<string, [number, number]> = {
  'Santos Lugares': [-34.601, -58.546], 'Villa Devoto': [-34.601, -58.515], 'Agronomía': [-34.592, -58.489], 'Paternal': [-34.598, -58.469], 'Villa Real': [-34.619, -58.524],
  'Vicente López': [-34.526, -58.480], 'Saavedra': [-34.553, -58.488], 'Núñez': [-34.545, -58.463], 'Belgrano': [-34.562, -58.456], 'Villa Pueyrredón': [-34.582, -58.503],
  'Villa Urquiza': [-34.573, -58.488], 'Coghlan': [-34.561, -58.475], 'Colegiales': [-34.575, -58.449], 'Villa Martelli': [-34.552, -58.509],
  'Palermo': [-34.580, -58.424], 'Recoleta': [-34.588, -58.397], 'Villa Crespo': [-34.599, -58.442], 'Chacarita': [-34.588, -58.454],
  'Parque Chas': [-34.585, -58.479], 'Almagro': [-34.609, -58.421], 'Caballito': [-34.619, -58.442], 'Flores': [-34.633, -58.462],
  'Sáenz Peña': [-34.601, -58.532], 'San Martín': [-34.575, -58.537], 'Villa del Parque': [-34.605, -58.492], 'Monte Castro': [-34.619, -58.506],
  'Munro': [-34.530, -58.522], 'Florida': [-34.533, -58.492], 'Martínez': [-34.492, -58.507],
  'San Isidro': [-34.472, -58.527], 'La Lucila': [-34.500, -58.490], 'Olivos': [-34.509, -58.496], 'Puerto Madero': [-34.612, -58.362],
};

const LEAFLET = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';

const InteractiveMap: React.FC = () => {
  const box = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let map: any;
    let cancelled = false;

    const draw = () => {
      const L = (window as any).L;
      if (cancelled || map || !L || !box.current) return;
      map = L.map(box.current, { scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap', maxZoom: 18 }).addTo(map);
      const points: [number, number][] = [];
      coverageTiles.forEach((tile) => {
        const point = coords[tile.name];
        const zone = zones.find((z) => z.key === tile.zone);
        if (!point || !zone) return;
        points.push(point);
        const color = tile.zone === 'zone1' ? '#4a7ea0' : '#b0627f';
        const prices = zone.prices.map(([label, price]) => `${label}: <b>${price}</b>`).join('<br>');
        L.circleMarker(point, { radius: 9, color, weight: 2, fillColor: color, fillOpacity: 0.55 })
          .addTo(map)
          .bindTooltip(tile.name)
          .bindPopup(`<b>${tile.name}</b> · ${zone.name}<br>${prices}`);
      });
      map.fitBounds(points, { padding: [20, 20] });
    };

    if (!document.getElementById('leaflet-css')) {
      const css = document.createElement('link');
      css.id = 'leaflet-css';
      css.rel = 'stylesheet';
      css.href = `${LEAFLET}leaflet.min.css`;
      document.head.appendChild(css);
    }
    let script = document.getElementById('leaflet-js') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = `${LEAFLET}leaflet.min.js`;
      document.body.appendChild(script);
    }
    script.addEventListener('load', draw);
    draw();

    return () => {
      cancelled = true;
      script?.removeEventListener('load', draw);
      map?.remove();
    };
  }, []);

  return <div ref={box} className="relative z-0 mt-4 h-80 w-full overflow-hidden rounded-3xl border border-[#275240]/10 sm:h-96" aria-label="Mapa de zonas de cobertura" />;
};

export const CoveragePricingMap: React.FC = () => {
  return (
    <div id="zonas-presupuesto" className="mt-6 scroll-mt-24 rounded-[2rem] border border-[#275240]/12 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="font-display text-2xl font-extrabold text-[#275240] sm:text-3xl">Zonas, tarifas y presupuesto</h3>
      <p className="mt-1.5 text-xs text-[#275240]/60 sm:text-sm">Buscá tu zona, revisá las tarifas por visita de 45 minutos y calculá un valor estimado para tu servicio.</p>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="relative overflow-hidden rounded-3xl border border-[#275240]/10 bg-[#f7f7f3] p-4">
            <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,#27524012_1px,transparent_1px),linear-gradient(to_bottom,#27524012_1px,transparent_1px)] [background-size:28px_28px]" />
            <div className="relative flex flex-wrap gap-2.5">{coverageTiles.map((tile) => <Tile key={tile.name} tile={tile} />)}</div>
          </div>
          <InteractiveMap />
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-extrabold">
            <span className={`inline-flex items-center gap-2 ${zoneStyles.zone1.title}`}><span className={`h-3 w-3 rounded-full ${zoneStyles.zone1.dot}`} /> Zona 1</span>
            <span className={`inline-flex items-center gap-2 ${zoneStyles.zone2.title}`}><span className={`h-3 w-3 rounded-full ${zoneStyles.zone2.dot}`} /> Zona 2</span>
          </div>
        </div>
        <div className="space-y-3">
          {zones.map((zone) => <div key={zone.key} className={`rounded-3xl border p-4 ${zoneStyles[zone.key].card}`}>
            <div className="mb-3 flex items-center gap-2.5"><PawPrint className={`h-5 w-5 ${zoneStyles[zone.key].title}`} aria-hidden="true" /><h4 className={`font-display text-xl font-black sm:text-2xl ${zoneStyles[zone.key].title}`}>{zone.name}</h4></div>
            <div className="space-y-2">{zone.prices.map(([label, price]) => <div key={label} className="flex items-center justify-between gap-3 text-xs sm:text-sm"><span className="font-semibold text-[#275240]/75">{label}</span><strong className="font-black text-[#275240]">{price}</strong></div>)}</div>
          </div>)}
          <a href="https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20una%20visita." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#4a7ea0] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#3e6f8f]"><WhatsAppIcon className="h-5 w-5 fill-white text-white" />Hablar con Bren</a>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-1.5 border-t border-[#275240]/10 pt-4 text-xs text-[#275240]/70 sm:flex-row sm:items-center sm:justify-between"><span className="inline-flex items-center gap-2 font-bold text-[#275240]"><Clock3 className="h-4 w-4" aria-hidden="true" /> Mis tarifas son por visitas de 45 minutos</span><span>Si tu barrio no aparece, consultame de todas formas.</span><span className="font-semibold text-[#275240]">De 4 a 6 gatos: adicional fijo de $5.000 por visita.</span><span className="font-semibold text-[#275240]">Valores válidos hasta el 28 de febrero de 2027.</span></div>
      <BudgetCalculatorSection />
    </div>
  );
};