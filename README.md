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
| `/1` … `/10` | Una diapositiva por URL; cada presentador abre la suya y comparte pantalla |
| `/leer` | Modo lectura: todas las diapositivas con sus notas del orador y las capturas de respaldo de la demo |

Teclado: `→`, `Espacio` o `PageDown` avanzan; `←` o `PageUp` retroceden; `Inicio`/`Fin`; `F` pantalla completa. Clic en la mitad derecha avanza y en la izquierda retrocede.

## Contenido

Todo el texto está en [`src/data/slides.ts`](src/data/slides.ts). Viene de `../notification-service/docs/presentacion-final/` y del código de `../notification-service` (producción = `cba45a7`).

Capturas: se copian a `public/capturas/` con estos nombres. Mientras falten, se muestra un marco punteado con el nombre esperado. Después de agregarlas hay que volver a ejecutar el build.

| Archivo | Dónde |
| --- | --- |
| `grafana-servicio.png` | Diapositiva 6 |
| `grafana-notificaciones.png` | Diapositiva 6 |
| `grafana-cola-outbox.png` | Diapositiva 6 |
| `grafana-m2m.png` | Diapositiva 6 (requiere los paneles M2M desplegados en la EC2) |
| `grafana-alertas.png` | Diapositiva 6 |
| `prometheus-targets.png` | Diapositiva 6 |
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
