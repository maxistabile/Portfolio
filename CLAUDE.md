# Portfolio de Maximiliano Stabile

Sitio estático (HTML, CSS y JavaScript sin dependencias ni build) publicado en Vercel: https://maxistabile.vercel.app Cada push a `main` se publica solo.

## Quién soy (fuente de verdad del contenido)

- Maximiliano Stabile, desarrollador backend junior, Resistencia, Chaco, Argentina. maxistabile@hotmail.com, github.com/maxistabile.
- Técnico Universitario en Programación, UTN Facultad Regional Resistencia (03/2025 a 12/2026, título en trámite).
- Konecta (contact center), atención al cliente y ventas, 11/2019 a 06/2023: cumplí todas las metas y tuve la mejor calificación de clientes de mi equipo.
- Japón, 06/2023 a 06/2024: cocina, hotelería y reparto. Japonés básico (N5), inglés B2.
- Fuera del código: videojuegos, anime, cultura general, análisis de datos.

Proyectos (en todos participé en todo el ciclo: requerimientos, base de datos, arquitectura, backend, frontend, pruebas y deploy):

| Proyecto | Repo | Demo | Datos reales que se pueden mostrar |
| --- | --- | --- | --- |
| Remitto (idea mía, trabajo final, equipo de 3) | github.com/UTN-FRRE-2026/remitto | remitto.blackandred.com.ar | 31 historias de usuario en 2 sprints, 13 tablas en PostgreSQL con CHECK, lectura de remitos con Gemini o Claude, API OpenAPI idempotente, PWA, Docker y Coolify |
| App de viajes (equipo de 3) | github.com/UTN-FRRE-2026/app-de-viajes | viajes.blackandred.com.ar | 3 microservicios, 12 ADR, PostgreSQL + PostGIS, Redis, SSE, JWT con refresh, GitHub Actions, k6, Grafana. Búsqueda de choferes p95: 4,6 s a 5,9 ms con Redis GEO; 140 a 250 ubicaciones por segundo |
| Educar para Transformar (equipo de 2, la cátedra hizo de cliente) | github.com/maxistabile/EducarParaTransformarAm.os | educarparatransformar.vercel.app | Supabase, funciones SQL, Edge Functions y pg_cron para facturación y avisos por email, Cypress |
| Redis e Idempotencia (equipo de 3) | github.com/UTN-FRRE-2026/Redis-e-Idempotencia | sin demo | 2 réplicas con nginx, caché compartida, 20 pedidos con la misma clave y 1 solo cobro |

No inventes métricas, clientes, logros ni tecnologías que no estén acá o en los repos.

## Estructura

- `index.html`: todo el contenido, en secciones (inicio, cada proyecto, medición, cómo trabajo, herramientas, sobre mí, contacto).
- `styles.css`: tokens al principio (`:root`), después una sección por bloque.
- `main.js`: solo el visor "Pantalla / Por dentro" de cada proyecto.
- `assets/img/`: imágenes en WebP. `assets/fonts/`: fuentes alojadas en el sitio, con licencia OFL.
- `cv/CV-Maximiliano-Stabile.pdf`: el CV que se descarga.

## Dirección de diseño (no cambiarla sin que yo lo pida)

- Tema: "lo que pasa detrás de la pantalla". Cada proyecto muestra la pantalla y, con un botón, el sistema por dentro.
- Paleta: fondo grafito `#0E0F11`, tinta `#ECE8E1`, un solo acento bermellón `#F2542D`, usado solo para lo que importa (acción principal, el resultado medido, el nodo clave de un diagrama).
- Tipografías: Bricolage Grotesque para títulos, Zen Kaku Gothic New para texto, JetBrains Mono solo para números, datos o código.
- El único guiño japonés es el sello hanko "マキシ". Nada de soles con rayos ni clichés.
- Prohibido: etiquetas chicas en mayúsculas arriba de los títulos, numeración 01/02/03, texto con degradé, tríos de tarjetas iguales, badges de tecnologías, emojis como íconos, brillos de neón.
- Accesibilidad: contraste mínimo 4,5:1, botones de al menos 44 px, foco visible, `alt` descriptivo en cada imagen y respeto de `prefers-reduced-motion`.

## Imágenes

- Capturas de escritorio: 1440 x 900, exportadas a WebP de 1600 px de ancho como máximo y calidad 82.
- Capturas de celular: 390 x 844 (o la captura del teléfono), WebP.
- Cada imagen nueva lleva `width`, `height`, `loading="lazy"` (salvo la del inicio) y un `alt` que diga qué se ve.
- Anotá en el README de dónde sale cada imagen.

## Cómo verificar antes de hacer push

1. `npx serve .` y abrir la dirección que muestra.
2. Revisar en 1440 px y en 390 px de ancho: que no haya scroll horizontal, que las imágenes carguen y que "Pantalla / Por dentro" funcione en cada proyecto.
3. Consola del navegador sin errores.

## Skills recomendadas en Claude Code

Si están instaladas, usalas así: UI UX Pro Max para decisiones de diseño puntuales, Taste para revisar que no quede genérico, e Impeccable (`/impeccable critique`, `/impeccable audit`, `/impeccable polish`) para revisar y pulir antes de publicar.
