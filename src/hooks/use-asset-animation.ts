'use client';

import { useState, useEffect, useRef } from 'react';
import { along, bearing as turfBearing, length as turfLength, point } from '@turf/turf';
import type { Feature, Point } from 'geojson';
import type { Asset, MapPath } from '@/components/map-motion/types';

type UseAssetAnimationProps = {
  mapPaths: MapPath[];
  isPlaying: boolean;
  speed: number; // in km/s (at 1x speed)
  resetKey: number;
};

const BASE_SPEED_KPS = 5; // Base speed in kilometers per second

export function useAssetAnimation({ mapPaths, isPlaying, speed, resetKey }: UseAssetAnimationProps): Asset[] {
  const [assets, setAssets] = useState<Asset[]>(() => mapPaths.map(() => ({ point: null, bearing: 0 })));
  const animationFrameId = useRef<number>();
  const startTime = useRef<number>();
  const lastProgresses = useRef<number[]>(mapPaths.map(() => 0));

  useEffect(() => {
    lastProgresses.current = mapPaths.map(() => 0);
    setAssets(mapPaths.map(mp => ({
        point: along(mp.route, 0),
        bearing: 0
    })));
  }, [resetKey, mapPaths]);

  useEffect(() => {
    if (!isPlaying) {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = undefined;
      }
      startTime.current = undefined;
      return;
    }

    const pathData = mapPaths.map(mp => ({
        route: mp.route,
        totalDistance: turfLength(mp.route, { units: 'kilometers' })
    }));

    const animate = (timestamp: number) => {
      if (startTime.current === undefined) {
        startTime.current = timestamp;
      }
      const elapsedTime = (timestamp - startTime.current) / 1000; // in seconds

      const newAssets = pathData.map((pd, index) => {
        const lastProgress = lastProgresses.current[index];
        const distanceCovered = lastProgress + (elapsedTime * BASE_SPEED_KPS * speed);
        
        if (pd.totalDistance === 0) return assets[index];
        
        const currentPoint = along(pd.route, distanceCovered);
        const nextPointDistance = Math.min(pd.totalDistance, distanceCovered + 0.1);
        const nextPoint = along(pd.route, nextPointDistance);
        
        let newBearing = assets[index]?.bearing || 0;
        if(currentPoint.geometry.coordinates.join(',') !== nextPoint.geometry.coordinates.join(',')){
            newBearing = turfBearing(currentPoint, nextPoint);
        }

        if (distanceCovered >= pd.totalDistance) {
          lastProgresses.current[index] = pd.totalDistance;
          // Stop this asset's animation or loop
          const endPoint = along(pd.route, pd.totalDistance);
          return { point: endPoint, bearing: newBearing };
        } else {
           lastProgresses.current[index] = distanceCovered;
        }

        return { point: currentPoint, bearing: newBearing };
      });
      
      setAssets(newAssets);
      startTime.current = timestamp; // Reset start time for next frame delta
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isPlaying, speed, mapPaths, assets]);

  return assets;
}
