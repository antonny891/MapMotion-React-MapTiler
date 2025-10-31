
import { Marker } from 'react-map-gl/maplibre';
import { useAssetAnimation } from '../../../hooks/use-asset-animation';
import type { AnimationProps, Asset } from '../types';
import { IconPlane } from '@tabler/icons-react';

// This component animates assets using HTML Markers.
// It offers great flexibility for styling with CSS, but performance degrades with many markers.
export default function HtmlMarkerAnimation({ mapPaths, isPlaying, speed, resetKey }: AnimationProps) {
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });

  return (
    <>
      {assets.map((asset: Asset, i: number) => { // Added explicit types for asset and i
        if (!asset.point) return null;

        const [longitude, latitude] = asset.point.geometry.coordinates;

        return (
          <Marker
            key={i}
            longitude={longitude}
            latitude={latitude}
            anchor="center"
            rotation={asset.bearing - 45} // Adjust for icon orientation
            rotationAlignment="map"
          >
            <IconPlane
              size={32}
              className="text-primary-foreground fill-primary"
              stroke={1.5}
            />
          </Marker>
        );
      })}
    </>
  );
}
