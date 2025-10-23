'use client';

import { Play, Pause, RotateCw, TestTube2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AnimationMethod } from './types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type MapControlsProps = {
  animationMethod: AnimationMethod;
  setAnimationMethod: (method: AnimationMethod) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  onReset: () => void;
  isPerfTest: boolean;
  setIsPerfTest: (isPerfTest: boolean) => void;
};

const methodDescriptions: Record<AnimationMethod, string> = {
  symbol: 'Uses a MapLibre SymbolLayer. Efficient for many static icons, updates via GeoJSON source.',
  html: 'Uses standard HTML elements as markers. Easy to style and animate with CSS/JS.',
  canvas: 'Uses a custom canvas layer for drawing. Highest performance for large numbers of dynamic objects.',
};

export default function MapControls({
  animationMethod,
  setAnimationMethod,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed,
  onReset,
  isPerfTest,
  setIsPerfTest,
}: MapControlsProps) {

  return (
    <Card className="border-0 md:border-none shadow-none rounded-none h-full bg-background/50">
      <CardHeader>
        <CardTitle className="font-headline">Controls</CardTitle>
        <CardDescription>
          Manage the asset animation on the map.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="anim-method">Animation Method</Label>
          <Tabs
            id="anim-method"
            value={animationMethod}
            onValueChange={(value) => setAnimationMethod(value as AnimationMethod)}
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="symbol">Symbol</TabsTrigger>
              <TabsTrigger value="html">HTML</TabsTrigger>
              <TabsTrigger value="canvas">Canvas</TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-sm text-muted-foreground pt-2">{methodDescriptions[animationMethod]}</p>
        </div>

        <div className="space-y-4">
          <Label>Playback</Label>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" onClick={() => setIsPlaying(!isPlaying)} className="w-16">
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button variant="outline" className="flex-1" onClick={onReset}>
              <RotateCw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="speed-slider">Speed: {speed.toFixed(1)}x</Label>
          <Slider
            id="speed-slider"
            min={0.5}
            max={4}
            step={0.1}
            value={[speed]}
            onValueChange={(value) => setSpeed(value[0])}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <TestTube2 className="h-5 w-5 text-primary" />
            <Label htmlFor="perf-test" className="flex-1">Performance Test (100 assets)</Label>
            <Switch
              id="perf-test"
              checked={isPerfTest}
              onCheckedChange={setIsPerfTest}
            />
          </div>
          {isPerfTest && animationMethod !== 'canvas' && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Warning</AlertTitle>
              <AlertDescription>
                Performance test is only recommended for the 'Canvas' method. Other methods may be very slow.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">Tip: Use Ctrl/Cmd + B to toggle this sidebar.</p>
      </CardFooter>
    </Card>
  );
}
