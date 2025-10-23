'use client';

import { Marker } from 'react-map-gl';
import { useAssetAnimation } from '@/hooks/use-asset-animation';
import { MarkerIcon } from '../marker-icon';
import type { AnimationProps } from '../types';

export default function HtmlMarkerAnimation({ mapPaths, isPlaying, speed, resetKey }: AnimationProps) {
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });
  const asset = assets[0];

  if (!asset || !asset.point) {
    return null;
  }

  return (
    <Marker
      longitude={asset.point.geometry.coordinates[0]}
      latitude={asset.point.geometry.coordinates[1]}
      anchor="center"
      rotation={asset.bearing}
      rotationAlignment="map"
    >
      <MarkerIcon className="w-6 h-6 text-accent drop-shadow-lg" />
    </Marker>
  );
}
