# CLAUDE.md

Diapositivas de la presentación final del microservicio de Notificaciones de FleetOps (G04, Desarrollo de Software 3). Sitio estático: Astro 7 + Tailwind CSS 4 (`@tailwindcss/vite`), TypeScript estricto, Instrument Sans por Fontsource, npm, Node 24. Se publica en Vercel sin adaptador.

## Fuente de verdad

- Guiones: `../notification-service/docs/presentacion-final/` (README, `01-guion-por-bloques.md`, `02-demo-paso-a-paso.md`, `05-sugerencias-y-decisiones.md`).
- Código y datos técnicos: `../notification-service` (producción = `origin/main`, hoy `cf6b786`; la rama local puede ir por delante, así que hay que comprobar contra `main`).
- El contenido se copia a `src/data/slides.ts`. Si cambia un guion, sincronizar ese archivo. No inventar cifras, nombres ni estados. No modificar nada en `../notification-service`.
- Estructura por tema (12 diapositivas): título, contexto, seis temas con `TopicSlide` (3–8), demo, «Quién hizo qué» (10, con el botón a Taiga, `TAIGA_URL`), cierre y preguntas. En las diapositivas no aparece ningún nombre fuera de la 10; el pie solo lleva el número (presentador y tiempo quedan en `/leer`). Las capturas de Grafana y Prometheus son respaldo en `/leer` (`backup`).
- Los componentes no llevan texto de contenido: todo sale de `src/data/slides.ts` (también las etiquetas de los diagramas).

## Diseño

- Tokens en `@theme` de `src/styles/global.css`: `bg` #F6F5F0, `surface` blanco, `ink`, `muted`, `line`, `sage`, `sage-deep`, `sage-soft`, `alert` (solo para DLQ o riesgo). Solo tema claro.
- Cada diapositiva es un escenario 16:9 (`.stage`, `container-type: size`). Los tamaños usan `clamp()` con `cqw`. Hay que verificar a 1280×720 y 1920×1080, sin scroll ni texto cortado.
- Una familia, títulos 500–600 con tracking negativo, etiquetas en mayúsculas, `tabular-nums`. Alineado a la izquierda, asimétrico, mucho aire, bordes de 1 px y radios de 12–20 px.
- Evitar: degradados, brillos, glassmorphism, emojis, íconos decorativos, tarjetas de tres columnas con ícono, violetas y neones, frases de marketing, animaciones por elemento y todo centrado. La única animación es la transición entre diapositivas (≤ 250 ms, respeta `prefers-reduced-motion`).
- Diagramas en SVG o HTML en línea (`src/components/diagrams/`), trazo de 1.5 px.

## Datos

La infraestructura sí se muestra (IP de la EC2, cuenta AWS, regiones, URL del API Gateway, dominio DuckDNS, colas y topics). Los secretos nunca: ni el valor de `X-Gateway-Secret`, tokens, contraseñas, llaves, `.env` ni correos personales.

## Comandos

```bash
npm run dev      # servidor local
npm run build    # astro check + build; debe terminar sin errores ni advertencias
npm run preview  # sirve dist/
```

Despliegue: Vercel importa el repositorio (preset Astro, salida `dist`). Ver `README.md`.
