'use client';

import 'maplibre-gl/dist/maplibre-gl.css';
import { useMemo, useState } from 'react';
import Map, { Layer, Source } from 'react-map-gl/maplibre';
import maplibregl from 'maplibre-gl';
import type { AnimationMethod } from './types';
import SymbolLayerAnimation from './animations/symbol-layer-animation';
import HtmlMarkerAnimation from './animations/html-marker-animation';
import CanvasLayerAnimation from './animations/canvas-layer-animation';
import { lineString } from '@turf/turf';
import type { MapPath } from './types';

const baseRoute = lineString([
  [-74.0060, 40.7128], // NYC City Hall
  [-73.985428, 40.748817], // Empire State Building
  [-73.9780, 40.7634], // Central Park South
  [-73.9654, 40.7829], // Metropolitan Museum of Art
]);

const baseMapPath = {
  route: baseRoute,
};

type MapViewProps = {
  animationMethod: AnimationMethod;
  isPlaying: boolean;
  speed: number;
  resetKey: number;
  isPerfTest: boolean;
};

export default function MapView({ animationMethod, isPlaying, speed, resetKey, isPerfTest }: MapViewProps) {
  const [viewState, setViewState] = useState({
    longitude: -73.98,
    latitude: 40.75,
    zoom: 12,
    pitch: 45,
    bearing: 0,
  });

  const mapPaths: MapPath[] = useMemo(() => {
    if (!isPerfTest) return [baseMapPath];
    
    return Array.from({ length: 100 }, (_, i) => {
      const newCoords = baseRoute.geometry.coordinates.map(([lng, lat]) => [
        lng + (Math.random() - 0.5) * 0.05,
        lat + (Math.random() - 0.5) * 0.05,
      ]);
      return { route: lineString(newCoords) };
    });
  }, [isPerfTest]);
  
  const AnimationComponent = {
    symbol: SymbolLayerAnimation,
    html: HtmlMarkerAnimation,
    canvas: CanvasLayerAnimation,
  }[animationMethod];

  return (
    <Map
      {...viewState}
      onMove={evt => setViewState(evt.viewState)}
      mapLib={maplibregl}
      mapStyle="https://api.maptiler.com/maps/dataviz/style.json?key=s13o3p4MMF3r4ySqug46"
      style={{ width: '100%', height: '100%' }}
      antialias
    >
      <Source id="route-source" type="geojson" data={{
        type: 'FeatureCollection',
        features: mapPaths.map(p => p.route)
      }}>
        <Layer
          id="route-layer"
          type="line"
          paint={{
            'line-color': 'hsl(var(--primary))',
            'line-width': isPerfTest ? 1 : 3,
            'line-opacity': isPerfTest ? 0.3 : 0.7
          }}
        />
      </Source>
      
      {AnimationComponent && (
        <AnimationComponent
          mapPaths={mapPaths}
          isPlaying={isPlaying}
          speed={speed}
          resetKey={resetKey}
        />
      )}
    </Map>
  );
}
