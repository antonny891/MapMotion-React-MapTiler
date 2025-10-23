'use client';

import { useState } from 'react';
import type { AnimationMethod } from '@/components/map-motion/types';
import MapControls from '@/components/map-motion/map-controls';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const MapView = dynamic(() => import('@/components/map-motion/map-view'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted flex items-center justify-center">
      <Skeleton className="w-full h-full" />
    </div>
  ),
});

export default function Home() {
  const [animationMethod, setAnimationMethod] = useState<AnimationMethod>('symbol');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [resetKey, setResetKey] = useState(0);
  const [isPerfTest, setIsPerfTest] = useState(false);

  const handleReset = () => {
    setIsPlaying(false);
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body">
      <header className="p-4 border-b shadow-sm flex-shrink-0 z-10 bg-background/80 backdrop-blur-sm">
        <h1 className="text-2xl font-bold font-headline text-primary">MapMotion</h1>
        <p className="text-sm text-muted-foreground">Asset Movement Simulation on Maps</p>
      </header>
      <main className="flex-1 flex flex-col md:flex-row-reverse relative overflow-hidden">
        <div className="w-full md:w-[350px] md:max-w-[350px] flex-shrink-0 md:border-l border-border md:h-full overflow-y-auto">
          <MapControls
            animationMethod={animationMethod}
            setAnimationMethod={setAnimationMethod}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            speed={speed}
            setSpeed={setSpeed}
            onReset={handleReset}
            isPerfTest={isPerfTest}
            setIsPerfTest={setIsPerfTest}
          />
        </div>
        <div className="flex-1 h-full w-full relative">
           <MapView
            animationMethod={animationMethod}
            isPlaying={isPlaying}
            speed={speed}
            resetKey={resetKey}
            isPerfTest={isPerfTest}
          />
        </div>
      </main>
    </div>
  );
}
