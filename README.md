# MapMotion: Simulación de Movimiento de Activos en Mapas

Este es un proyecto de Next.js que demuestra la simulación y visualización del movimiento de activos en un mapa interactivo. La aplicación utiliza MapLibre GL JS para renderizar el mapa y ofrece diferentes métodos para animar los activos, permitiendo una comparación de rendimiento y flexibilidad visual.

## Características

- **Mapa Interactivo**: Visualiza rutas y activos en movimiento en un mapa de MapTiler.
- **Múltiples Métodos de Animación**:
    - **Symbol Layer**: Utiliza una capa de símbolos de MapLibre. Es eficiente para una gran cantidad de íconos estáticos o con actualizaciones moderadas.
    - **HTML Markers**: Usa elementos HTML como marcadores. Ofrece gran flexibilidad para estilos con CSS y animaciones con JavaScript.
    - **Canvas Layer**: Renderiza los activos en una capa de `canvas` personalizada. Es el método más performante, ideal para cientos o miles de objetos dinámicos.
- **Controles de Simulación**:
    - **Reproducción/Pausa**: Inicia y detiene la animación.
    - **Velocidad**: Ajusta la velocidad de la simulación.
    - **Reinicio**: Vuelve al estado inicial de la animación.
- **Test de Rendimiento**: Permite cambiar entre la simulación de un solo activo a 100 activos para probar el rendimiento de cada método de animación.

## Tecnologías Utilizadas

- **Next.js**: Framework de React para aplicaciones web.
- **React**: Biblioteca para construir interfaces de usuario.
- **MapLibre GL JS**: Biblioteca de renderizado de mapas de código abierto.
- **React Map GL**: Componentes de React para MapLibre GL JS.
- **Turf.js**: Biblioteca para análisis geoespacial.
- **Tailwind CSS**: Framework de CSS para diseño rápido.
- **ShadCN UI**: Colección de componentes de UI.
- **TypeScript**: Superset de JavaScript con tipado estático.

## Cómo empezar

1.  Asegúrate de tener Node.js y npm instalados.
2.  Instala las dependencias del proyecto: `npm install`
3.  Inicia el servidor de desarrollo: `npm run dev`
4.  Abre [http://localhost:9002](http://localhost:9002) en tu navegador para ver la aplicación.
