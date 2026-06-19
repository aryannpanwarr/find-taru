export type ObjectKind =
  | 'taru'
  | 'kite'
  | 'laddu'
  | 'rickshaw'
  | 'umbrella'
  | 'drum'
  | 'lotus'
  | 'tea';

export type HiddenObject = {
  id: string;
  label: string;
  kind: ObjectKind;
  iconSrc: string;
  x: number;
  y: number;
  radius: number;
};

export type LevelConfig = {
  id: string;
  title: string;
  sceneSrc: string;
  sceneWidth: number;
  sceneHeight: number;
  objects: HiddenObject[];
};

export const level: LevelConfig = {
  id: 'taru-city-festival',
  title: 'Find Taru',
  sceneSrc: '/assets/levels/taru-city/scene.webp',
  sceneWidth: 900,
  sceneHeight: 1600,
  objects: [
    { id: 'taru', label: 'Taru', kind: 'taru', iconSrc: '/assets/levels/taru-city/taru.webp', x: 656, y: 1090, radius: 34 },
    { id: 'kite', label: 'Kite', kind: 'kite', iconSrc: '/assets/levels/taru-city/kite.webp', x: 292, y: 374, radius: 30 },
    { id: 'laddu', label: 'Laddu', kind: 'laddu', iconSrc: '/assets/levels/taru-city/laddu.webp', x: 734, y: 806, radius: 30 },
    { id: 'rickshaw', label: 'Rickshaw', kind: 'rickshaw', iconSrc: '/assets/levels/taru-city/rickshaw.webp', x: 184, y: 1210, radius: 34 },
    { id: 'umbrella', label: 'Umbrella', kind: 'umbrella', iconSrc: '/assets/levels/taru-city/umbrella.webp', x: 522, y: 604, radius: 32 },
    { id: 'drum', label: 'Drum', kind: 'drum', iconSrc: '/assets/levels/taru-city/drum.webp', x: 356, y: 968, radius: 30 },
    { id: 'lotus', label: 'Lotus', kind: 'lotus', iconSrc: '/assets/levels/taru-city/lotus.webp', x: 708, y: 1390, radius: 30 },
    { id: 'tea', label: 'Tea', kind: 'tea', iconSrc: '/assets/levels/taru-city/tea.webp', x: 116, y: 708, radius: 28 },
  ],
};
