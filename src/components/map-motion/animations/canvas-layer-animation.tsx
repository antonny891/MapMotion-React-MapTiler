'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { IControl, Map } from 'maplibre-gl';
import { useControl } from 'react-map-gl';
import { useAssetAnimation } from '@/hooks/use-asset-animation';
import type { Asset, MapPath, AnimationProps } from '../types';
import { MarkerIcon } from '../marker-icon';
import { renderToString } from 'react-dom/server';

const createMarkerImage = () => {
  const svgString = renderToString(<MarkerIcon className="text-accent" />);
  const image = new Image(32, 32);
  image.src = `data:image/svg+xml;base64,${btoa(svgString)}`;
  return image;
};

class CanvasControl implements IControl {
  _map: Map | null = null;
  _container: HTMLCanvasElement | null = null;
  _ctx: CanvasRenderingContext2D | null = null;
  _assets: Asset[] = [];
  _markerImage: HTMLImageElement;
  _width: number = 0;
  _height: number = 0;

  constructor() {
    this._markerImage = createMarkerImage();
  }

  onAdd(map: Map) {
    this._map = map;
    this._container = document.createElement('canvas');
    this._ctx = this._container.getContext('2d');
    this._container.className = 'maplibregl-canvas';
    this._container.style.position = 'absolute';
    this._container.style.top = '0';
    this._container.style.left = '0';
    this._container.style.pointerEvents = 'none';

    this.resize();
    
    this._map.on('move', this.update);
    this._map.on('resize', this.resize);
    
    this.update();
    return this._container;
  }

  onRemove() {
    this._container?.remove();
    this._map?.off('move', this.update);
    this._map?.off('resize', this.resize);
    this._map = null;
  }

  getDefaultPosition() {
    return 'top-left' as const;
  }

  resize = () => {
    if (!this._container || !this._map) return;
    this._width = this._map.getCanvas().clientWidth;
    this._height = this._map.getCanvas().clientHeight;
    this._container.width = this._width;
    this._container.height = this._height;
  }

  update = () => {
    if (!this._ctx || !this._map) return;

    this._ctx.clearRect(0, 0, this._width, this._height);

    for (const asset of this._assets) {
      if (!asset.point) continue;
      const { coordinates } = asset.point.geometry;
      const { x, y } = this._map.project([coordinates[0], coordinates[1]]);

      if (x >= 0 && x <= this._width && y >= 0 && y <= this._height) {
        this._ctx.save();
        this._ctx.translate(x, y);
        this._ctx.rotate((asset.bearing * Math.PI) / 180);
        this._ctx.drawImage(this._markerImage, -16, -16, 32, 32);
        this._ctx.restore();
      }
    }
  };

  setAssets(assets: Asset[]) {
    this._assets = assets;
    this.update();
  }
}

export default function CanvasLayerAnimation({ mapPaths, isPlaying, speed, resetKey }: AnimationProps & { mapPaths: MapPath[] }) {
  const assets = useAssetAnimation({ mapPaths, isPlaying, speed, resetKey });
  
  const canvasControl = useMemo(() => new CanvasControl(), []);

  useEffect(() => {
    canvasControl.setAssets(assets);
  }, [assets, canvasControl]);

  useControl(() => canvasControl, { position: 'top-left' });
  
  return null;
}
