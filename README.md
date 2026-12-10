# FleetOps · Microservicio de Notificaciones — diapositivas (G04)

Diapositivas de la presentación final del microservicio de Notificaciones de FleetOps (grupo G04, Desarrollo de Software 3): 15 minutos, virtual, 6 presentadores.

Sitio estático hecho con Astro 7, Tailwind CSS 4 y la fuente Instrument Sans (Fontsource, autoalojada).

## Uso

Requiere Node 24 (`.nvmrc`) y npm.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build estático en dist/
npm run preview   # sirve dist/ en local
```

| Ruta | Qué es |
| --- | --- |
| `/` | Redirige a `/1` |
| `/1` … `/12` | Una diapositiva por URL: título, contexto, seis temas (3–8), demo, quién hizo qué, cierre y preguntas |
| `/leer` | Modo lectura: todas las diapositivas con sus notas del orador y las capturas de respaldo (Grafana, Prometheus y demo) |

Teclado: `→`, `Espacio` o `PageDown` avanzan; `←` o `PageUp` retroceden; `Inicio`/`Fin`; `F` pantalla completa. Clic en la mitad derecha avanza y en la izquierda retrocede.

## Contenido

Todo el texto está en [`src/data/slides.ts`](src/data/slides.ts). Viene de `../notification-service/docs/presentacion-final/` y del código de `../notification-service` (producción = `cf6b786`).

Capturas: se copian a `public/capturas/` con estos nombres. Mientras falten, se muestra un marco punteado con el nombre esperado. Después de agregarlas hay que volver a ejecutar el build.

| Archivo | Dónde |
| --- | --- |
| `firebase-modelo.png` | Diapositiva 3 (datos) |
| `aws-consola.png` | Diapositiva 4 (AWS) |
| `github-actions.png` | Diapositiva 5 (arquitectura) |
| `github-cloudevents.png` | Diapositiva 6 (CloudEvents) |
| `monitoreo-verify.png` | Diapositiva 7 (monitoreo) |
| `seguridad-hallazgos.png` | Diapositiva 8 (seguridad) |
| `grafana-servicio.png`, `grafana-notificaciones.png`, `grafana-cola-outbox.png`, `grafana-m2m.png`, `grafana-alertas.png`, `prometheus-targets.png` | `/leer` (respaldo del monitoreo) |
| `correo-incidente.png` | `/leer` (respaldo de la demo) |
| `firestore-notifications.png` | `/leer` (respaldo de la demo) |

Antes de subir una captura, revisarla: no debe mostrar tokens, el `X-Gateway-Secret`, contraseñas, el `.env` ni correos de terceros.

## Despliegue en Vercel

Es un sitio estático: no necesita adaptador. `vercel.json` fija el comando de build, la carpeta `dist` y la redirección de `/` a `/1`.

1. Subir este repositorio a GitHub.
2. En Vercel: **Add New → Project**, importar el repositorio.
3. Framework Preset: **Astro** (se detecta solo). Build Command: `npm run build`. Output Directory: `dist`.
4. **Deploy**. Cada push a la rama principal publica de nuevo; los PR reciben una URL de vista previa.

Con la CLI: `npx vercel` (vista previa) y `npx vercel --prod` (producción).
