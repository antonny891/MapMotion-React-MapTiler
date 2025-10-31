import type { Feature, LineString, Point } from 'geojson';

export type AnimationMethod = 'symbol' | 'html' | 'canvas';

export type MapPath = {
  route: Feature<LineString>;
};

export type Asset = {
  point: Feature<Point> | null;
  bearing: number;
};

export type AnimationProps = {
  mapPaths: MapPath[];
  isPlaying: boolean;
  speed: number;
  resetKey: number;
  airplaneLoaded?: boolean; // Make it optional as other components might not need it
};
