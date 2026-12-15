import React from 'react';
import { Clock3, PawPrint } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BudgetCalculatorSection } from './BudgetCalculatorSection';
import { CABA_D, MAP_H, MAP_W, REGIONS, WATER_D } from './coverageMapShapes';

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
  { name: 'Palermo', zone: 'zone2' }, { name: 'Villa Ortuzar', zone: 'zone2' }, { name: 'Recoleta', zone: 'zone2' }, { name: 'Villa Crespo', zone: 'zone2' }, { name: 'Chacarita', zone: 'zone2' }, { name: 'Paternal', zone: 'zone2' },
  { name: 'Parque Chas', zone: 'zone2' }, { name: 'Almagro', zone: 'zone2' }, { name: 'Caballito', zone: 'zone2' }, { name: 'Flores', zone: 'zone2' },
  { name: 'San Isidro', zone: 'zone2' }, { name: 'Acassuso', zone: 'zone2' }, { name: 'La Lucila', zone: 'zone2' }, { name: 'Olivos', zone: 'zone2' }, { name: 'Puerto Madero', zone: 'zone2' },
  { name: 'Munro', zone: 'zone2' }, { name: 'Florida', zone: 'zone2' }, { name: 'Martínez', zone: 'zone2' },
];

const zones = [
  { key: 'zone1' as const, name: 'Zona 1', prices: [['Lunes a viernes', '$20.000'], ['Sábados', '$25.000'], ['Domingos y feriados', '$30.000']], contactName: 'Bren', whatsappUrl: 'https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20la%20Zona%201.' },
  { key: 'zone2' as const, name: 'Zona 2', prices: [['Lunes a viernes', '$25.000'], ['Sábados', '$30.000'], ['Domingos y feriados', '$35.000']], contactName: 'Bren', whatsappUrl: 'https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20la%20Zona%202.' },
];

type Hover = { name: string | null; setName: (name: string | null) => void; selected: string | null; setSelected: (name: string | null) => void };

const Tile: React.FC<{ tile: NeighborhoodTile; state: Hover }> = ({ tile, state }) => {
  const active = (state.name ?? state.selected) === tile.name;
  return (
    <button
      type="button"
      onMouseEnter={() => state.setName(tile.name)}
      onMouseLeave={() => state.setName(null)}
      onFocus={() => state.setName(tile.name)}
      onBlur={() => state.setName(null)}
      onClick={() => state.setSelected(state.selected === tile.name ? null : tile.name)}
      aria-pressed={state.selected === tile.name}
      className={`inline-flex min-h-10 items-center justify-center rounded-2xl border px-3.5 py-2 text-center text-[11px] font-extrabold leading-tight transition duration-200 sm:text-xs ${zoneStyles[tile.zone].tile} ${active ? '-translate-y-0.5 shadow-md ring-2 ring-offset-1 ' + (tile.zone === 'zone1' ? 'ring-[#4a7ea0]' : 'ring-[#b0627f]') : 'hover:-translate-y-0.5'}`}
    >
      {tile.name}
    </button>
  );
};

const markerColors: Record<ZoneKey, { fill: string; stroke: string; soft: string }> = {
  zone1: { fill: '#a9d1ea', stroke: '#4a7ea0', soft: '#dcedf8' },
  zone2: { fill: '#eab9d1', stroke: '#b0627f', soft: '#f7dcea' },
};

const tileRegion = new Map(REGIONS.filter((r) => r.tile).map((r) => [r.tile as string, r]));
const BIG_LABEL = { x: MAP_W * 0.36, y: MAP_H * 0.82 };
// Ajustes a mano donde el barrio es muy chico para su nombre
const LABEL_OVERRIDE: Record<string, [number, number]> = { 'Santos Lugares': [30, 478] };

// Nombres largos en dos renglones para que entren dentro de cada barrio
const splitName = (name: string) => {
  if (name.length <= 10 || !name.includes(' ')) return [name];
  const words = name.split(' ');
  let best = [name];
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const diff = Math.abs(a.length - b.length);
    if (diff < bestDiff) { bestDiff = diff; best = [a, b]; }
  }
  return best;
};

const RegionLabel: React.FC<{ x: number; y: number; name: string; size: number; weight: number; fill: string; opacity: number; halo?: string }> = ({ x, y, name, size, weight, fill, opacity, halo }) => {
  const lines = splitName(name);
  const lh = size * 1.1;
  const y0 = y + size * 0.35 - ((lines.length - 1) * lh) / 2;
  return (
    <text x={x} textAnchor="middle" fontSize={size} fontWeight={weight} fill={fill} fillOpacity={opacity}
      stroke={halo} strokeWidth={halo ? 2.6 : 0} strokeOpacity={halo ? 0.9 : 0} strokeLinejoin="round" paintOrder="stroke"
      style={{ transition: 'fill-opacity 200ms' }}>
      {lines.map((l, i) => <tspan key={l} x={x} y={y0 + i * lh}>{l}</tspan>)}
    </text>
  );
};

const CoverageMap: React.FC<{ state: Hover }> = ({ state }) => {
  const activeName = state.name ?? state.selected;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const activeTile = coverageTiles.find((t) => t.name === activeName) ?? null;
  const activeZone = activeTile ? zones.find((z) => z.key === activeTile.zone)! : null;
  const activeRegion = activeTile ? tileRegion.get(activeTile.name) ?? null : null;
  const covered = REGIONS.filter((r) => r.tile && coverageTiles.some((tile) => tile.name === r.tile));
  const ordered = activeRegion ? [...covered.filter((r) => r !== activeRegion), activeRegion] : covered;
  const left = activeRegion ? (activeRegion.lx / MAP_W) * 100 : 0;
  const top = activeRegion ? (activeRegion.ly / MAP_H) * 100 : 0;
  const shiftX = left < 22 ? '-12%' : left > 78 ? '-88%' : '-50%';
  const below = top < 22;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-[#275240]/10 bg-[#e9ece3]" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full select-none" role="img" aria-label="Mapa de barrios de Buenos Aires con zonas de cobertura" onClick={() => state.setSelected(null)}>
        <defs>
          <pattern id="cov-waves" width="44" height="18" patternUnits="userSpaceOnUse">
            <path d="M2 10c5-5 9-5 14 0s9 5 14 0" fill="none" stroke="#4a7ea0" strokeOpacity="0.16" strokeWidth="1.6" strokeLinecap="round" />
          </pattern>
          <linearGradient id="cov-water" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6f4fb" />
            <stop offset="1" stopColor="#cfe6f3" />
          </linearGradient>
        </defs>

        <path d={WATER_D} fill="url(#cov-water)" />
        <path d={WATER_D} fill="url(#cov-waves)" />

        {/* Barrios y localidades fuera de cobertura */}
        <g strokeLinejoin="round">
          {REGIONS.filter((r) => !r.tile || !coverageTiles.some((tile) => tile.name === r.tile)).map((r) => (
            <path key={r.kind + r.name} d={r.d} fill={r.kind === 'caba' ? '#f7f6f0' : '#e9ece3'} stroke="#ffffff" strokeWidth={r.kind === 'base' ? 2 : r.kind === 'caba' ? 1.2 : 0.9} />
          ))}
        </g>

        <path d={WATER_D} fill="none" stroke="#a8c9df" strokeWidth="1.6" strokeLinejoin="round" />
        <path d={CABA_D} fill="none" stroke="#275240" strokeOpacity="0.5" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Barrios con cobertura */}
        {ordered.map((r) => {
          const tile = coverageTiles.find((t) => t.name === r.tile)!;
          const c = markerColors[tile.zone];
          const isActive = r === activeRegion;
          const dimmed = activeRegion && !isActive;
          return (
            <path
              key={r.tile}
              d={r.d}
              role="button"
              tabIndex={0}
              aria-label={`${tile.name}, ${zones.find((z) => z.key === tile.zone)!.name}`}
              className="cursor-pointer outline-none"
              fill={isActive ? c.fill : c.soft}
              fillOpacity={dimmed ? 0.75 : 1}
              stroke={c.stroke}
              strokeOpacity={isActive ? 1 : 0.55}
              strokeWidth={isActive ? 2.6 : 1.2}
              strokeLinejoin="round"
              style={{ transition: 'fill 200ms, fill-opacity 200ms, stroke-width 200ms' }}
              onMouseEnter={() => state.setName(tile.name)}
              onMouseLeave={() => state.setName(null)}
              onFocus={() => state.setName(tile.name)}
              onBlur={() => state.setName(null)}
              onClick={(e) => { e.stopPropagation(); state.setSelected(state.selected === tile.name ? null : tile.name); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.setSelected(tile.name); } }}
            />
          );
        })}

        <g fontFamily="Montserrat, system-ui, sans-serif" pointerEvents="none">
          <g fontWeight="800" style={{ textTransform: 'uppercase' }}>
            <text x={MAP_W * 0.83} y={MAP_H * 0.36} textAnchor="middle" fontSize="13" letterSpacing="3" fill="#4a7ea0" fillOpacity="0.6">Río de la</text>
            <text x={MAP_W * 0.83} y={MAP_H * 0.36 + 18} textAnchor="middle" fontSize="13" letterSpacing="3" fill="#4a7ea0" fillOpacity="0.6">Plata</text>
            <text x={BIG_LABEL.x} y={BIG_LABEL.y} textAnchor="middle" fontSize="16" letterSpacing="3" fill="#275240" fillOpacity="0.5" stroke="#f7f6f0" strokeWidth="4" paintOrder="stroke">Ciudad de</text>
            <text x={BIG_LABEL.x} y={BIG_LABEL.y + 20} textAnchor="middle" fontSize="16" letterSpacing="3" fill="#275240" fillOpacity="0.5" stroke="#f7f6f0" strokeWidth="4" paintOrder="stroke">Buenos Aires</text>
            <text x="16" y={MAP_H - 46} textAnchor="start" fontSize="9.5" letterSpacing="2.5" fill="#275240" fillOpacity="0.4">Provincia de</text>
            <text x="16" y={MAP_H - 33} textAnchor="start" fontSize="9.5" letterSpacing="2.5" fill="#275240" fillOpacity="0.4">Buenos Aires</text>
          </g>

          {/* Nombres de barrios sin cobertura (solo CABA, como referencia) */}
          <g className="hidden sm:block">
            {REGIONS.filter((r) => (!r.tile || !coverageTiles.some((tile) => tile.name === r.tile)) && r.kind === 'caba' && !(Math.abs(r.lx - BIG_LABEL.x) < 95 && r.ly > BIG_LABEL.y - 22 && r.ly < BIG_LABEL.y + 30)).map((r) => (
              <RegionLabel key={r.name} x={r.lx} y={r.ly} name={r.name} size={7.5} weight={600} fill="#275240" opacity={0.42} />
            ))}
          </g>

          {/* Nombres de barrios con cobertura: visibles también en celular */}
          <g>
            {covered.map((r) => {
              const tile = coverageTiles.find((t) => t.name === r.tile)!;
              const isActive = r === activeRegion;
              return (
                <RegionLabel key={r.tile} x={LABEL_OVERRIDE[r.tile!]?.[0] ?? r.lx} y={LABEL_OVERRIDE[r.tile!]?.[1] ?? r.ly} name={tile.name} size={isActive ? (isMobile ? 10.5 : 12) : (isMobile ? 8.5 : 10.5)} weight={isActive ? 900 : 800}
                  fill={isActive ? '#1f4334' : '#275240'} opacity={activeRegion && !isActive ? 0.45 : 0.9} halo={markerColors[tile.zone].soft} />
              );
            })}
          </g>
        </g>

        <g transform={`translate(${MAP_W - 30} 32)`} opacity="0.55" pointerEvents="none">
          <circle r="15" fill="#ffffff" stroke="#275240" strokeOpacity="0.15" />
          <path d="M0 -10 L4 2 L0 0 L-4 2 Z" fill="#275240" />
          <text y="11" textAnchor="middle" fontSize="7" fontWeight="800" fill="#275240">N</text>
        </g>
      </svg>

      {activeTile && activeZone && activeRegion && (
        <div
          className="pointer-events-none absolute z-10"
          style={{ left: `${left}%`, top: `${top}%`, transform: `translate(${shiftX}, ${below ? '18px' : 'calc(-100% - 18px)'})` }}
        >
          <div className={`whitespace-nowrap rounded-2xl border bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur ${activeTile.zone === 'zone1' ? 'border-[#a8c9df]' : 'border-[#dfb4c9]'}`}>
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${zoneStyles[activeTile.zone].dot}`} />
              <span className="text-sm font-extrabold text-[#275240]">{activeTile.name}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${zoneStyles[activeTile.zone].tile}`}>{activeZone.name}</span>
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#275240]/70">
              Desde <strong className="font-black text-[#275240]">{activeZone.prices[0][1]}</strong> por visita
            </div>
          </div>
        </div>
      )}

      {!activeTile && (
        <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#275240]/10 bg-white/85 px-3 py-1.5 text-[11px] font-bold text-[#275240]/70 shadow-sm backdrop-blur">
          Tocá un barrio para ver su tarifa
        </div>
      )}
      <div className="pointer-events-none absolute bottom-1.5 left-3 text-[9px] font-medium text-[#275240]/45">© OpenStreetMap · GCBA</div>
    </div>
  );
};

export const CoveragePricingMap: React.FC = () => {
  const [name, setName] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<string | null>(null);
  const state: Hover = { name, setName, selected, setSelected };
  const activeZoneKey = coverageTiles.find((t) => t.name === (name ?? selected))?.zone ?? null;

  return (
    <div id="zonas-presupuesto" className="mt-6 scroll-mt-24 rounded-[2rem] border border-[#275240]/12 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="font-display text-2xl font-extrabold text-[#275240] sm:text-3xl">Zonas, tarifas y presupuesto</h3>
      <p className="mt-1.5 text-xs text-[#275240]/60 sm:text-sm">Buscá tu zona, revisá las tarifas por visita de 45 minutos y calculá un valor estimado para tu servicio.</p>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl border border-[#275240]/10 bg-[#f7f7f3] p-4 lg:col-start-2 lg:row-start-1">
          <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,#27524012_1px,transparent_1px),linear-gradient(to_bottom,#27524012_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="relative flex flex-wrap gap-2.5">{coverageTiles.map((tile) => <Tile key={tile.name} tile={tile} state={state} />)}</div>
        </div>
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <CoverageMap state={state} />
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-extrabold">
            <span className={`inline-flex items-center gap-2 ${zoneStyles.zone1.title}`}><span className={`h-3 w-3 rounded-full ${zoneStyles.zone1.dot}`} /> Zona 1</span>
            <span className={`inline-flex items-center gap-2 ${zoneStyles.zone2.title}`}><span className={`h-3 w-3 rounded-full ${zoneStyles.zone2.dot}`} /> Zona 2</span>
          </div>
        </div>
        <div className="space-y-3 lg:col-start-2 lg:row-start-2">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {zones.map((zone) => <div key={zone.key} className={`rounded-3xl border p-4 transition duration-200 ${zoneStyles[zone.key].card} ${activeZoneKey === zone.key ? 'shadow-md ring-2 ' + (zone.key === 'zone1' ? 'ring-[#8fc1df]' : 'ring-[#e4a9c6]') : ''}`}>
            <div className="mb-3 flex items-center gap-2.5"><PawPrint className={`h-5 w-5 ${zoneStyles[zone.key].title}`} aria-hidden="true" /><h4 className={`font-display text-xl font-black sm:text-2xl ${zoneStyles[zone.key].title}`}>{zone.name}</h4></div>
            <div className="space-y-2">{zone.prices.map(([label, price]) => <div key={label} className="flex items-center justify-between gap-3 text-xs sm:text-sm"><span className="font-semibold text-[#275240]/75">{label}</span><strong className="font-black text-[#275240]">{price}</strong></div>)}</div>
          </div>)}
          </div>
          <a href="https://wa.me/5491161386748?text=Hola%20Bren%2C%20quer%C3%ADa%20consultar%20disponibilidad%20para%20una%20visita." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#4a7ea0] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#3e6f8f]"><WhatsAppIcon className="h-5 w-5 fill-white text-white" />Hablar con Bren</a>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-1.5 border-t border-[#275240]/10 pt-4 text-xs text-[#275240]/70 sm:flex-row sm:items-center sm:justify-between"><span className="inline-flex items-center gap-2 font-bold text-[#275240]"><Clock3 className="h-4 w-4" aria-hidden="true" /> Mis tarifas son por visitas de 45 minutos</span><span>Si tu barrio no aparece, consultame de todas formas.</span><span className="font-semibold text-[#275240]">De 4 a 6 gatos: adicional fijo de $5.000 por visita.</span><span className="font-semibold text-[#275240]">Valores válidos hasta el 28 de febrero de 2027.</span></div>
      <BudgetCalculatorSection />
    </div>
  );
};