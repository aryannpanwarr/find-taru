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
  x: number;
  y: number;
  radius: number;
};

export type LevelConfig = {
  id: string;
  title: string;
  sceneWidth: number;
  sceneHeight: number;
  objects: HiddenObject[];
};

export const level: LevelConfig = {
  id: 'taru-city-festival',
  title: 'Find Taru',
  sceneWidth: 900,
  sceneHeight: 1600,
  objects: [
    { id: 'taru', label: 'Taru', kind: 'taru', x: 656, y: 1090, radius: 34 },
    { id: 'kite', label: 'Kite', kind: 'kite', x: 292, y: 374, radius: 30 },
    { id: 'laddu', label: 'Laddu', kind: 'laddu', x: 734, y: 806, radius: 30 },
    { id: 'rickshaw', label: 'Rickshaw', kind: 'rickshaw', x: 184, y: 1210, radius: 34 },
    { id: 'umbrella', label: 'Umbrella', kind: 'umbrella', x: 522, y: 604, radius: 32 },
    { id: 'drum', label: 'Drum', kind: 'drum', x: 356, y: 968, radius: 30 },
    { id: 'lotus', label: 'Lotus', kind: 'lotus', x: 708, y: 1390, radius: 30 },
    { id: 'tea', label: 'Tea', kind: 'tea', x: 116, y: 708, radius: 28 },
  ],
};
