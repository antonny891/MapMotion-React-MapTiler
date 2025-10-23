'use client';

import { useEffect } from 'react';
import { Layer, Source, useMap } from 'react-map-gl';
import { useAssetAnimation } from '@/hooks/use-asset-animation';
import { MarkerIcon } from '../marker-icon';
import { renderToString } from 'react-dom/server';
import type { AnimationProps } from '../types';
import type { FeatureCollection, Point } from 'geojson';

const ICON_ID = 'pulsing-dot';

function SymbolImageLoader() {
  const { current: map } = useMap();
  useEffect(() => {
    if (!map) return;
    
    const onMapLoad = () => {
      if (map.hasImage(ICON_ID)) return;
      
      const svgString = renderToString(<MarkerIcon className="text-primary" />);
      const image = new Image(32, 32);
      image.onload = () => {
        if (!map.hasImage(ICON_ID)) {
          map.addImage(ICON_ID, image);
        }
      };
      image.src = `data:image/svg+xml;base64,${btoa(svgString)}`;
    };

    if (map.isStyleLoaded()) {
      onMapLoad();
    } else {
      map.on('load', onMapLoad);
    }
    
    return () => {
      map.off('load', onMapLoad);
    };
  }, [map]);
  return null;
}

export default function SymbolLayerAnimation({ mapPaths, isPlaying, speed, resetKey }: AnimationProps) {
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });

  const geojson: FeatureCollection<Point> = {
    type: 'FeatureCollection',
    features: assets.filter(asset => asset.point).map(asset => ({
      ...asset.point!,
      properties: {
        ...asset.point!.properties,
        bearing: asset.bearing
      }
    })),
  };
  
  return (
    <>
      <SymbolImageLoader />
      <Source id="asset-source" type="geojson" data={geojson}>
        <Layer
          id="asset-layer"
          type="symbol"
          source="asset-source"
          layout={{
            'icon-image': ICON_ID,
            'icon-size': 1,
            'icon-rotate': ['get', 'bearing'],
            'icon-rotation-alignment': 'map',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
          }}
        />
      </Source>
    </>
  );
}
