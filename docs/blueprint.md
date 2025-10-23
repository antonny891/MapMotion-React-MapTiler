# **App Name**: MapMotion

## Core Features:

- SvelteKit Project Setup: Initialize a SvelteKit project and integrate MapLibre GL JS.
- Base Map Loading: Load a base map style (e.g., OSM) and center the view on a test location.
- SymbolLayer Animation: Implement animated markers using SymbolLayer with map.addImage() and GeoJSON source, animating via setData() and requestAnimationFrame.
- HTML Marker Animation: Implement animated markers using HTMLMarker (new maplibregl.Marker) with animation via DOM/CSS/JS.
- Canvas Layer for Multiple Objects: Implement a custom CanvasLayer for rendering multiple moving objects and conduct performance tests.
- Asset Movement along Polyline: Move assets along a LineString path (polyline) using distance/time-based interpolation and synchronize icon rotation with the heading (bearing between points).
- Playback Controls: Implement play/pause, speed control (0.5x–4x), and reset functionalities for animations.

## Style Guidelines:

- Primary color: Deep turquoise (#45B8AC), suggestive of maps and water, while being distinct from the standard 'teal'.
- Background color: Light grayish-blue (#E8F0FE), which provides a subtle contrast.
- Accent color: Warm coral (#FF7F50), analogous to the primary, for interactive elements.
- Headline font: 'Space Grotesk', sans-serif, for a computerized look. Body font: 'Inter', sans-serif, for longer text.
- Simple, clean icons representing map features and playback controls.
- Clean, intuitive layout with map occupying the majority of the screen, playback controls accessible at the bottom.
- Smooth transitions and animations for marker movements and map interactions.