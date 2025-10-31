
import { Layer, Source } from 'react-map-gl/maplibre';
import { useAssetAnimation } from '../../../hooks/use-asset-animation';
import type { AnimationProps, Asset } from '../types';
import type { Feature, Point } from 'geojson';

// This component animates an asset using a SymbolLayer.
// It now receives the airplaneLoaded status from its parent.
export default function SymbolLayerAnimation({ mapPaths, isPlaying, speed, resetKey, airplaneLoaded }: AnimationProps) {
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });

  const geojsonData: GeoJSON.FeatureCollection<GeoJSON.Point> = {
    type: 'FeatureCollection',
    features: assets
      .map((asset: Asset) => asset.point)
      .filter((point): point is Feature<Point> => point !== null),
  };

  geojsonData.features.forEach((feature, i) => {
    if (assets[i]) {
      feature.properties = { ...feature.properties, bearing: assets[i].bearing };
    }
  });

  // Render the layer only if the airplane icon has been loaded by the parent map component.
  if (!airplaneLoaded) return null;

  return (
    <Source id="symbol-layer-animation" type="geojson" data={geojsonData}>
      <Layer
        id="symbol-layer"
        type="symbol"
        source="symbol-layer-animation"
        layout={{
          'icon-image': 'airplane',
          'icon-size': 0.5,
          'icon-rotate': ['get', 'bearing'],
          'icon-rotation-alignment': 'map',
          'icon-allow-overlap': true,
        }}
        paint={{}}
      />
    </Source>
  );
}
