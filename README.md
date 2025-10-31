# MapMotion: Simulación Avanzada de Movimiento de Activos

![MapMotion Screenshot](https://placehold.co/800x450.png?text=MapMotion+UI)

**MapMotion** es una aplicación web de demostración construida con Next.js que simula y visualiza el movimiento de activos en un mapa interactivo. El proyecto explora y compara tres técnicas de renderizado distintas para la animación de marcadores, ofreciendo una visión clara de las ventajas y desventajas de cada método en términos de rendimiento y flexibilidad.

## 📜 Acerca del Proyecto

El objetivo principal de este proyecto es servir como un benchmark técnico y una guía visual para desarrolladores que necesiten implementar visualizaciones de seguimiento de activos en tiempo real. La aplicación permite al usuario cambiar dinámicamente entre diferentes métodos de animación para observar su impacto en el rendimiento, especialmente al escalar el número de activos.

### Métodos de Animación Implementados

1.  **Symbol Layer (`symbol`)**:
    *   **Descripción**: Utiliza una capa de símbolos nativa de MapLibre. Las actualizaciones de posición se gestionan actualizando eficientemente la fuente de datos GeoJSON.
    *   **Ideal para**: Un gran número de activos con actualizaciones de frecuencia moderada. Es muy performante ya que el renderizado es gestionado por la GPU a través de WebGL.

2.  **HTML Markers (`html`)**:
    *   **Descripción**: Renderiza cada activo como un elemento `<div>` de HTML superpuesto en el mapa. Permite un control total sobre el estilo y las animaciones a través de CSS y JavaScript.
    *   **Ideal para**: Un número bajo de activos que requieren personalización compleja o interactividad. El rendimiento puede degradarse rápidamente al aumentar el número de marcadores.

3.  **Canvas Layer (`canvas`)**:
    *   **Descripción**: Dibuja los activos en una capa `<canvas>` personalizada que se sincroniza con el viewport del mapa. Las animaciones se gestionan dibujando directamente en el canvas en cada frame.
    *   **Ideal para**: Cientos o miles de activos dinámicos. Ofrece el mejor rendimiento posible al delegar todo el trabajo de renderizado a un único canvas, minimizando la sobrecarga del DOM.

## 🚀 Construido Con

Este proyecto integra un stack de tecnologías modernas para ofrecer una experiencia de desarrollo y de usuario de alta calidad.

*   [Next.js](https://nextjs.org/) - Framework de React para producción.
*   [React](https://reactjs.org/) - Biblioteca para construir interfaces de usuario.
*   [MapLibre GL JS](https://maplibre.org/) - Biblioteca de renderizado de mapas de código abierto.
*   [React Map GL](https://visgl.github.io/react-map-gl/) - Enlaces de React para MapLibre GL JS.
*   [Turf.js](https://turfjs.org/) - Biblioteca para análisis geoespacial avanzado.
*   [Tailwind CSS](https://tailwindcss.com/) - Framework de CSS para diseño rápido de UI.
*   [ShadCN UI](https://ui.shadcn.com/) - Colección de componentes de UI reutilizables.
*   [TypeScript](https://www.typescriptlang.org/) - Superset de JavaScript con tipado estático.

## 🏁 Primeros Pasos

Para obtener una copia local y ponerla en funcionamiento, sigue estos sencillos pasos.

### Prerrequisitos

Asegúrate de tener instaladas las siguientes herramientas en tu entorno de desarrollo:

*   Node.js (versión 18.x o superior)
*   npm / yarn / pnpm

### Instalación

1.  **Clona el repositorio**
    ```sh
    git clone https://github.com/tu_usuario/mapmotion.git
    ```
2.  **Instala las dependencias del proyecto**
    ```sh
    npm install
    ```
3.  **Configura tu clave de API**
    Para que el mapa se muestre correctamente, necesitas una clave de API de [MapTiler](https://www.maptiler.com/cloud/).
    Abre el archivo `src/components/map-motion/map-view.tsx` y reemplaza el placeholder con tu clave:
    ```tsx
    const MAPTILER_API_KEY = 'TU_CLAVE_DE_API_DE_MAPTILER';
    ```
4.  **Inicia el servidor de desarrollo**
    ```sh
    npm run dev
    ```
5.  Abre [http://localhost:9002](http://localhost:9002) en tu navegador para ver la aplicación.

## 🕹️ Uso

La interfaz de la aplicación está diseñada para ser intuitiva y permitir una fácil experimentación.

*   **Controles de Animación**:
    *   **Reproducir/Pausa**: Inicia o detiene la simulación.
    *   **Velocidad**: Ajusta la velocidad de movimiento de los activos en el mapa.
    *   **Reset**: Reinicia la animación a su estado inicial.

*   **Método de Animación**:
    *   Selecciona entre **Symbol**, **HTML**, y **Canvas** para cambiar la técnica de renderizado en tiempo real.

*   **Test de Rendimiento**:
    *   Activa el interruptor "Performance Test" para aumentar el número de activos simulados de 1 a 100. Esto te permitirá observar el impacto en los FPS (frames por segundo) y la fluidez general de la UI.

### Atajo de Teclado

*   Usa `Ctrl/Cmd + B` para mostrar u ocultar el panel de controles.

## 📊 Rendimiento

La aplicación incluye un contador de FPS para medir objetivamente el rendimiento de cada método de animación.

*   **Canvas**: Mantiene un alto rendimiento (cerca de 60 FPS) incluso con 100 activos. Es la opción recomendada para aplicaciones a gran escala.
*   **Symbol Layer**: Ofrece un buen rendimiento, aunque puede experimentar una ligera caída de FPS con un gran número de actualizaciones rápidas.
*   **HTML Markers**: El rendimiento se degrada significativamente con 100 activos, resultando en una experiencia de usuario lenta y poco fluida. Es adecuado solo para un número muy limitado de marcadores.
