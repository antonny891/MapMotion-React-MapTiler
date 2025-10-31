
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
import FpsCounter from './fps-counter';

// PLEASE REPLACE THIS WITH YOUR OWN MAPTILER API KEY
const MAPTILER_API_KEY = 'Dehrzv0pxREDIadvtfGE';

const airplaneSVG = `<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="%230000FF"><path d="m22 2-7 20-4-9-9-4Z"/></svg>`;
const airplaneDataURL = `data:image/svg+xml,${airplaneSVG}`;

const baseRoute = lineString([
  [-74.0060, 40.7128],
  [-73.985428, 40.748817],
  [-73.9780, 40.7634],
  [-73.9654, 40.7829],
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

  const [airplaneLoaded, setAirplaneLoaded] = useState(false);

  const onMapLoad = (evt: maplibregl.MapLibreEvent) => {
    const map = evt.target;
    // @ts-ignore - This is a workaround for a type definition issue
    map.loadImage(airplaneDataURL, function(error, image) {
      if (error) {
        console.error('Error loading image:', error);
        return;
      }
      if (image) {
        if (!map.hasImage('airplane')) {
            map.addImage('airplane', image, { sdf: false });
        }
        setAirplaneLoaded(true);
      }
    });
  };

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

  if (!MAPTILER_API_KEY) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-200">
        <p className="text-red-600 font-semibold">Error: Please add your MapTiler API key in src/components/map-motion/map-view.tsx</p>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <FpsCounter />
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        onLoad={onMapLoad}
        mapLib={maplibregl}
        mapStyle={`https://api.maptiler.com/maps/dataviz/style.json?key=${MAPTILER_API_KEY}`}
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
              'line-color': '#000000',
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
            airplaneLoaded={airplaneLoaded}
          />
        )}
      </Map>
    </div>
  );
}
