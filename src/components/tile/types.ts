export interface IPosition {
  x: number;
  y: number;
}

export interface ISize {
  w: number;
  h: number;
}

export interface TileData {
  id: number;
  data: {
    title: string;
    position: [number, number];
    size: [number, number];
  };
}
