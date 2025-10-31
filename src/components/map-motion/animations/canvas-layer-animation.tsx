
import { useEffect } from 'react';
import { useMap } from 'react-map-gl/maplibre';
import { useAssetAnimation } from '../../../hooks/use-asset-animation';
import type { AnimationProps, Asset } from '../types';

// This component animates assets using a custom CanvasLayer.
// This is the most performant method, ideal for hundreds or thousands of moving objects.
export default function CanvasLayerAnimation({ mapPaths, isPlaying, speed, resetKey }: AnimationProps) {
  const { current: map } = useMap();
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });

  useEffect(() => {
    if (!map) return;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.width = map.getCanvas().width;
    canvas.height = map.getCanvas().height;

    map.getCanvasContainer().appendChild(canvas);
    const ctx = canvas.getContext('2d');

    function render() {
      // Add guards for map and context inside the async render loop
      if (!map || !ctx) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      assets.forEach((asset: Asset) => { // Added explicit type for asset
        if (!asset.point) return;

        const [lng, lat] = asset.point.geometry.coordinates;
        const { x, y } = map.project([lng, lat]);
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((asset.bearing * Math.PI) / 180);
        ctx.fillStyle = '#0000FF'; // Blue color for the triangle
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(5, 10);
        ctx.lineTo(-5, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(render);
    }

    const frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      canvas.remove();
    };
  }, [map, assets]);

  return null; // This component only manages the canvas, it doesn't render React elements
}
