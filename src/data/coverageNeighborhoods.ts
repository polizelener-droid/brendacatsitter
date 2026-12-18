export type ZoneKey = 'zone1' | 'zone2';
export type NeighborhoodTile = { name: string; zone: ZoneKey };

export const COVERAGE_NEIGHBORHOODS: NeighborhoodTile[] = [
  // Zona 1 (azul)
  { name: 'Santos Lugares', zone: 'zone1' }, { name: 'Villa Devoto', zone: 'zone1' }, { name: 'Agronomía', zone: 'zone1' }, { name: 'Villa Real', zone: 'zone1' },
  { name: 'Vicente López', zone: 'zone1' }, { name: 'Saavedra', zone: 'zone1' }, { name: 'Núñez', zone: 'zone1' }, { name: 'Villa Pueyrredón', zone: 'zone1' },
  { name: 'Villa Urquiza', zone: 'zone1' }, { name: 'Coghlan', zone: 'zone1' }, { name: 'Villa Martelli', zone: 'zone1' }, { name: 'Sáenz Peña', zone: 'zone1' },
  { name: 'San Martín', zone: 'zone1' }, { name: 'Villa del Parque', zone: 'zone1' }, { name: 'Monte Castro', zone: 'zone1' },
  // Zona 2 (rosa)
  { name: 'Belgrano', zone: 'zone2' }, { name: 'Colegiales', zone: 'zone2' }, { name: 'Villa Ortuzar', zone: 'zone2' },
  { name: 'Villa Crespo', zone: 'zone2' }, { name: 'Chacarita', zone: 'zone2' }, { name: 'Paternal', zone: 'zone2' }, { name: 'Parque Chas', zone: 'zone2' },
];
