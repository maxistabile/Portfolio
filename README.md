# Portfolio de Maximiliano Stabile

Sitio estático (HTML, CSS y un poco de JavaScript, sin dependencias ni build) con mis proyectos: Remitto, App de viajes, Educar para Transformar y Redis e Idempotencia. Cada proyecto se puede ver por fuera (la pantalla) y por dentro (arquitectura, modelo de datos o automatizaciones).

## Verlo en tu compu

Abrí una terminal en esta carpeta y corré:

```bash
npx serve .
```

Después entrá a la dirección que muestra la terminal (por ejemplo http://localhost:3000). Abrir `index.html` con doble clic también anda, pero algunas fuentes pueden no cargar.

## Publicarlo en Vercel

1. Subí esta carpeta a un repositorio de GitHub llamado `portfolio`.
2. Entrá a vercel.com, **Add New → Project**, elegí el repositorio `portfolio` y tocá **Deploy**. No hace falta configurar nada.
3. En **Settings → Domains** podés cambiar la dirección, por ejemplo a `maxistabile.vercel.app`.

## Qué actualizar

- **LinkedIn:** cuando tengas la cuenta, agregá el link en la sección de contacto de `index.html` (hay un comentario que marca el lugar).
- **CV:** reemplazá `cv/CV-Maximiliano-Stabile.pdf` cada vez que actualices el CV.
- **Proyectos nuevos:** copiá un bloque `<section class="project">` de `index.html` y cambiá textos e imágenes.

## De dónde salen las imágenes

- `remitto-tablero.webp`, `remitto-lectura-ia.webp` y `remitto-der.webp`: manual de usuario y diagrama del repositorio de Remitto.
- `redis-panel.webp` y `redis-arquitectura.webp`: carpeta `docs` del repositorio Redis e Idempotencia.
- `educar-inicio.webp` y `viajes-login.webp`: capturas de los sitios publicados, tomadas el 21/12/2026.
- Los diagramas de la App de viajes y de Educar para Transformar están dibujados en SVG dentro de `index.html`.

## Fuentes

Bricolage Grotesque, Zen Kaku Gothic New y JetBrains Mono, alojadas en `assets/fonts` con su licencia OFL.
