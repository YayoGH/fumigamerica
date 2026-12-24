# FumigAmérica: propuesta de sitio en Astro

> **Propuesta no oficial.** No es el sitio del negocio ni llegó a presentarse. El sitio oficial es [fumigamerica.com.mx](https://fumigamerica.com.mx/). El nombre, el logo y los textos pertenecen a FumigAmérica.

Migración a [Astro](https://astro.build) del sitio de un negocio de control de plagas de Guadalajara. Demo: [fumigamerica.vercel.app](https://fumigamerica.vercel.app).

## Qué cambió

- **Componentes:** el menú, el pie y la estructura común se escriben una sola vez.
- **Logo:** la versión en blanco y negro pasó de 372 KB a 7 KB y declara su tamaño.
- **Modo nocturno:** se aplica antes de pintar la página, sin destello blanco, y el azul se lee sobre fondo oscuro.
- **Cotización por WhatsApp:** el mensaje se codifica completo, así un «&» o un «#» no lo corta.
- **Contenido:** «Nosotros» tiene página propia y la portada muestra menos etiquetas.
- **Animaciones:** si la librería externa no carga, el contenido sigue visible.

## Créditos

- **Rebranding de la marca:** [Ariana](https://www.behance.net/michistuffmx), diseñadora gráfica de FumigAmérica. Las decisiones de diseño del sitio se tomaron con ella.
- **Desarrollo:** [Yael Ochoa](https://github.com/YayoGH), con ayuda de agentes de IA.

`public/css/style.css` es la hoja de estilos del sitio anterior. Los ajustes propios están en `public/css/custom.css`.

## Uso

Requiere Node.js 22.23.4 o posterior.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Pendiente

- Una versión del logo para fondos oscuros.
- Servir iconos, fuentes y animaciones desde el propio sitio.
- Reemplazar por partes la hoja de estilos heredada.
