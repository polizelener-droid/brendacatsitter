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

// Proyección simple (equirectangular corregida por latitud) a un lienzo SVG propio
const BOUNDS = { north: -34.460, south: -34.712, west: -58.560, east: -58.333 };
const MAP_W = 600;
const LAT_K = Math.cos((34.55 * Math.PI) / 180);
const SCALE = MAP_W / ((BOUNDS.east - BOUNDS.west) * LAT_K);
const MAP_H = Math.round((BOUNDS.north - BOUNDS.south) * SCALE);
const project = ([lat, lng]: [number, number]): [number, number] => [(lng - BOUNDS.west) * LAT_K * SCALE, (BOUNDS.north - lat) * SCALE];

// Curva suave (Catmull-Rom → Bézier) para que costa y avenida se vean orgánicas
const smoothPath = (pts: [number, number][]) => {
  const p = pts.map(project);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

const coastline: [number, number][] = [
  [-34.430, -58.540], [-34.462, -58.508], [-34.478, -58.494], [-34.495, -58.481], [-34.512, -58.471], [-34.527, -58.460],
  [-34.537, -58.449], [-34.541, -58.437], [-34.549, -58.424], [-34.557, -58.411], [-34.567, -58.401], [-34.578, -58.388],
  [-34.587, -58.373], [-34.598, -58.359], [-34.611, -58.349], [-34.626, -58.345], [-34.638, -58.348], [-34.660, -58.337],
  [-34.690, -58.318],
];
// Límite de la Ciudad: Av. General Paz → Riachuelo → costa
const generalPaz: [number, number][] = [
  [-34.535, -58.462], [-34.540, -58.474], [-34.546, -58.490], [-34.554, -58.502], [-34.567, -58.513], [-34.583, -58.523],
  [-34.598, -58.530], [-34.615, -58.531], [-34.632, -58.530], [-34.648, -58.527], [-34.665, -58.515], [-34.683, -58.497],
  [-34.697, -58.478], [-34.704, -58.462],
];
const riachuelo: [number, number][] = [
  [-34.704, -58.462], [-34.695, -58.451], [-34.683, -58.440], [-34.670, -58.427], [-34.661, -58.414], [-34.656, -58.398],
  [-34.650, -58.384], [-34.643, -58.370], [-34.638, -58.358], [-34.637, -58.348],
];
const cityCoast: [number, number][] = [
  [-34.626, -58.345], [-34.611, -58.349], [-34.598, -58.359], [-34.587, -58.373], [-34.578, -58.388], [-34.567, -58.401],
  [-34.557, -58.411], [-34.549, -58.424], [-34.541, -58.437], [-34.537, -58.449],
];

const COAST_D = smoothPath(coastline);
const WATER_D = `${COAST_D} L${MAP_W + 40},${MAP_H + 40} L${MAP_W + 40},-40 Z`;
const CITY_D = `${smoothPath([...generalPaz, ...riachuelo.slice(1), ...cityCoast])} Z`;
const GRAL_PAZ_D = smoothPath(generalPaz);
const RIACHUELO_D = smoothPath([[-34.712, -58.470], ...riachuelo]);
const P = (lat: number, lng: number) => project([lat, lng]);

// Dónde va el nombre de cada barrio respecto de su punto (r: derecha, l: izquierda, t: arriba, b: abajo)
type Side = 'r' | 'l' | 't' | 'b' | 'bs' | 'ts' | 'rt';
const labelSide: Record<string, Side> = {
  'San Isidro': 'r', 'Martínez': 'r', 'La Lucila': 'r', 'Olivos': 'l', 'Vicente López': 'r', 'Munro': 'l', 'Florida': 'b',
  'Núñez': 'r', 'Villa Martelli': 'l', 'Saavedra': 't', 'Coghlan': 'b', 'Belgrano': 'r', 'San Martín': 't', 'Villa Urquiza': 'r',
  'Colegiales': 'b', 'Palermo': 'r', 'Recoleta': 'r', 'Villa Pueyrredón': 'l', 'Parque Chas': 't', 'Agronomía': 'l', 'Chacarita': 'r',
  'Paternal': 'r', 'Villa Crespo': 'r', 'Almagro': 'r', 'Caballito': 'r', 'Flores': 'r', 'Puerto Madero': 'b', 'Villa Devoto': 'rt',
  'Sáenz Peña': 'b', 'Santos Lugares': 'ts', 'Villa del Parque': 'r', 'Villa Real': 'l', 'Monte Castro': 'r',
};
const labelPos = (side: Side) =>
  side === 'r' ? { dx: 13, dy: 3.6, anchor: 'start' as const } :
  side === 'l' ? { dx: -13, dy: 3.6, anchor: 'end' as const } :
  side === 't' ? { dx: 0, dy: -14, anchor: 'middle' as const } :
  side === 'bs' ? { dx: -12, dy: 21, anchor: 'start' as const } :
  side === 'rt' ? { dx: 12, dy: -6, anchor: 'start' as const } :
  side === 'ts' ? { dx: -8, dy: -14, anchor: 'start' as const } :
  { dx: 0, dy: 21, anchor: 'middle' as const };

const markerColors: Record<ZoneKey, { fill: string; stroke: string; soft: string }> = {
  zone1: { fill: '#8fc1df', stroke: '#4a7ea0', soft: '#dff1fb' },
  zone2: { fill: '#e4a9c6', stroke: '#b0627f', soft: '#f8ddea' },
};

const CoverageMap: React.FC<{ state: Hover }> = ({ state }) => {
  const activeName = state.name ?? state.selected;
  const activeTile = coverageTiles.find((t) => t.name === activeName) ?? null;
  const activeZone = activeTile ? zones.find((z) => z.key === activeTile.zone)! : null;
  const ordered = activeTile ? [...coverageTiles.filter((t) => t.name !== activeTile.name), activeTile] : coverageTiles;
  const [ax, ay] = activeTile ? project(coords[activeTile.name]) : [0, 0];
  const left = (ax / MAP_W) * 100;
  const top = (ay / MAP_H) * 100;
  const shiftX = left < 22 ? '-12%' : left > 78 ? '-88%' : '-50%';
  const below = top < 22;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-[#275240]/10 bg-[#f7f7f3]" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full select-none" role="img" aria-label="Mapa de zonas de cobertura" onClick={() => state.setSelected(null)}>
        <defs>
          <pattern id="cov-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="#275240" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
          <pattern id="cov-waves" width="44" height="18" patternUnits="userSpaceOnUse">
            <path d="M2 10c5-5 9-5 14 0s9 5 14 0" fill="none" stroke="#4a7ea0" strokeOpacity="0.16" strokeWidth="1.6" strokeLinecap="round" />
          </pattern>
          <linearGradient id="cov-water" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6f4fb" />
            <stop offset="1" stopColor="#cfe6f3" />
          </linearGradient>
          <filter id="cov-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
          <radialGradient id="cov-glow" cx="0.55" cy="0.62" r="0.55">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width={MAP_W} height={MAP_H} fill="#ebeee5" />
        <path d={CITY_D} fill="#fbfaf5" />
        <rect width={MAP_W} height={MAP_H} fill="url(#cov-grid)" />

        <g filter="url(#cov-blur)" opacity="0.8">
          {coverageTiles.map((tile) => {
            const [x, y] = project(coords[tile.name]);
            return <circle key={tile.name} cx={x} cy={y} r="30" fill={markerColors[tile.zone].soft} />;
          })}
        </g>

        <path d={WATER_D} fill="url(#cov-water)" />
        <path d={WATER_D} fill="url(#cov-waves)" />
        <path d={COAST_D} fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        <path d={COAST_D} fill="none" stroke="#a8c9df" strokeWidth="2" strokeLinecap="round" />
        <path d={RIACHUELO_D} fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d={RIACHUELO_D} fill="none" stroke="#a8c9df" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        <path d={GRAL_PAZ_D} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
        <path d={GRAL_PAZ_D} fill="none" stroke="#275240" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="7 5" strokeLinecap="round" />

        <g fontFamily="Montserrat, system-ui, sans-serif" fontWeight="800" style={{ textTransform: 'uppercase' }} pointerEvents="none">
          <text x={P(-34.560, -58.368)[0]} y={P(-34.560, -58.368)[1]} textAnchor="middle" fontSize="13" letterSpacing="3" fill="#4a7ea0" fillOpacity="0.6">Río de la</text>
          <text x={P(-34.560, -58.368)[0]} y={P(-34.560, -58.368)[1] + 18} textAnchor="middle" fontSize="13" letterSpacing="3" fill="#4a7ea0" fillOpacity="0.6">Plata</text>
          <text x={P(-34.668, -58.470)[0]} y={P(-34.668, -58.470)[1]} textAnchor="middle" fontSize="17" letterSpacing="3" fill="#275240" fillOpacity="0.55">Ciudad de</text>
          <text x={P(-34.668, -58.470)[0]} y={P(-34.668, -58.470)[1] + 22} textAnchor="middle" fontSize="17" letterSpacing="3" fill="#275240" fillOpacity="0.55">Buenos Aires</text>
          <text x={P(-34.668, -58.470)[0]} y={P(-34.668, -58.470)[1] + 42} textAnchor="middle" fontSize="9" letterSpacing="3" fill="#275240" fillOpacity="0.4">CABA</text>
          <text x="18" y={P(-34.690, 0)[1]} textAnchor="start" fontSize="10" letterSpacing="2.5" fill="#275240" fillOpacity="0.35">Provincia de</text>
          <text x="18" y={P(-34.690, 0)[1] + 14} textAnchor="start" fontSize="10" letterSpacing="2.5" fill="#275240" fillOpacity="0.35">Buenos Aires</text>
          <text x="18" y={P(-34.488, 0)[1]} textAnchor="start" fontSize="11" letterSpacing="3" fill="#275240" fillOpacity="0.35">Zona Norte</text>
          <text transform={`translate(${P(-34.652, -58.381)[0]} ${P(-34.652, -58.381)[1] + 16}) rotate(30)`} textAnchor="middle" fontSize="8" letterSpacing="2" fill="#4a7ea0" fillOpacity="0.8">Riachuelo</text>
          <text transform={`translate(${P(-34.676, -58.515)[0] - 10} ${P(-34.676, -58.515)[1]}) rotate(-48)`} textAnchor="middle" fontSize="8" letterSpacing="2" fill="#275240" fillOpacity="0.5">Av. Gral. Paz</text>
        </g>

        <g className="hidden sm:block" fontFamily="Montserrat, system-ui, sans-serif" pointerEvents="none">
          {coverageTiles.map((tile) => {
            const [x, y] = project(coords[tile.name]);
            const { dx, dy, anchor } = labelPos(labelSide[tile.name] ?? 'r');
            const isActive = tile.name === activeName;
            return (
              <text key={tile.name} x={x + dx} y={y + dy} textAnchor={anchor} fontSize="10.5" fontWeight={isActive ? 900 : 700}
                fill={isActive ? markerColors[tile.zone].stroke : '#275240'} fillOpacity={activeTile && !isActive ? 0.45 : 0.85}
                stroke="#fbfaf5" strokeWidth="3.2" strokeLinejoin="round" paintOrder="stroke" style={{ transition: 'fill-opacity 200ms' }}>
                {tile.name}
              </text>
            );
          })}
        </g>

        <g transform={`translate(${MAP_W - 30} 32)`} opacity="0.5">
          <circle r="15" fill="#ffffff" stroke="#275240" strokeOpacity="0.15" />
          <path d="M0 -10 L4 2 L0 0 L-4 2 Z" fill="#275240" />
          <text y="11" textAnchor="middle" fontSize="7" fontWeight="800" fill="#275240">N</text>
        </g>

        {ordered.map((tile) => {
          const [x, y] = project(coords[tile.name]);
          const c = markerColors[tile.zone];
          const isActive = tile.name === activeName;
          const dimmed = activeTile && !isActive;
          return (
            <g
              key={tile.name}
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
              role="button"
              tabIndex={0}
              aria-label={`${tile.name}, ${zones.find((z) => z.key === tile.zone)!.name}`}
              className="cursor-pointer outline-none"
              style={{ opacity: dimmed ? 0.55 : 1, transition: 'opacity 200ms' }}
              onMouseEnter={() => state.setName(tile.name)}
              onMouseLeave={() => state.setName(null)}
              onFocus={() => state.setName(tile.name)}
              onBlur={() => state.setName(null)}
              onClick={(e) => { e.stopPropagation(); state.setSelected(state.selected === tile.name ? null : tile.name); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.setSelected(tile.name); } }}
            >
              <circle r="24" fill="transparent" />
              {isActive && (
                <circle r="12" fill={c.fill} fillOpacity="0.45" className="cov-pulse" />
              )}
              <circle r={isActive ? 12.5 : 9.5} fill={c.soft} stroke="#ffffff" strokeWidth="3.5" style={{ transition: 'r 200ms' }} />
              <circle r={isActive ? 10 : 7} fill={c.fill} stroke={c.stroke} strokeWidth="2" style={{ transition: 'r 200ms' }} />
              {isActive && (
                <g fill="#ffffff" transform="scale(0.42)">
                  <ellipse cx="0" cy="4" rx="6" ry="5" />
                  <circle cx="-7" cy="-3" r="2.6" />
                  <circle cx="-2.5" cy="-7.5" r="2.6" />
                  <circle cx="2.5" cy="-7.5" r="2.6" />
                  <circle cx="7" cy="-3" r="2.6" />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {activeTile && activeZone && (
        <div
          className="pointer-events-none absolute z-10"
          style={{ left: `${left}%`, top: `${top}%`, transform: `translate(${shiftX}, ${below ? '22px' : 'calc(-100% - 22px)'})` }}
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