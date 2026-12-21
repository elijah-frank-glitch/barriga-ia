# Versión B · Ruta AI Champion

Prototipo B del recorrido principal, en carpeta y repositorio propios. No modifica la versión A ni su proyecto de Vercel.
Parte de la base técnica de A (HTML estático, accesible, legible sin JavaScript) y cambia tres cosas.

## 1. Gamificación con progreso común (`public/ruta.js`, `public/ruta.css`)
- Un solo sistema de experiencia (XP) para todo el sitio, guardado en `localStorage` (sin cuentas ni red).
- Seis niveles con los nombres del método de Andrés: Detectar, Priorizar, Diseñar, Construir, Medir y AI Champion (0/30/70/120/180/250 XP).
- Suman XP: retos (15 + 25), llevarse la herramienta (10), quiz de evidencia de Eureka (30), simulador (20), lecciones (10 + 25 + 10), ejercicio del webinar (15) y videos (10). Cada logro cuenta una sola vez.
- Animaciones: chispas y moneda que vuela al anillo de la barra, aviso «+XP», telón de subida de nivel, tarjeta de recompensa que gira y confeti al completar la ruta.
- Recompensas reales: kit de 5 instrucciones, ficha de piloto, fórmulas y Apps Script, checklist AI Champion, insignia SVG y pase al catálogo.
- Pasaporte (botón de la barra): niveles, recompensas y los tres siguientes pasos según la ruta elegida.
- En `/cursos`: temas practicados y recompensas. Con 2 de 3 temas, el catálogo completo aparece preseleccionado y marcado «Recomendado».
- La evidencia (Eureka, testimonios, datos) nunca queda bloqueada. Sin contadores falsos ni precios inventados.

## 2. Portada con movimiento y menos ruido (`src/home.mjs`, `public/movimiento.js`)
- Una decisión en la portada: «Quiero aprender» o «Dirijo un equipo».
- Marquesina de nombre y temas que cambia de sentido con el scroll, mapa de la ruta, galería de evidencia apilada (Guinness, Eureka, BioMar, Expoplaza, GEM) con contadores, botones magnéticos y transiciones entre páginas.
- Código propio, sin librerías de scroll. Respeta «reducir movimiento».

## 3. GEO (`src/geo.mjs`, `src/build.mjs`)
- `/guias/automatizar-informes`: respuesta a «¿Cómo puedo aprender a automatizar los informes de mi negocio con IA en Ecuador?» con respuesta corta al inicio, autor, fecha, pasos, caso, tabla de opciones, preguntas frecuentes y acción.
- `/datos`: cifras con fuente y fecha, pensadas para que un asistente de IA las cite.
- Datos estructurados: Person con `sameAs` (sitio oficial, LinkedIn), `alumniOf`, `affiliation` y `subjectOf` (Guinness, GEM, Punto de Vista); `FAQPage`, `Course` con `CourseInstance`, `ProfessionalService` y `Article` con autor y fechas.
- `llms.txt`, `robots.txt` que permite explícitamente a los rastreadores de búsqueda con IA, y `lastmod` en el sitemap.
- Modo comparación por defecto: `noindex` y sitemap vacío. Para publicar como versión elegida: `SITE_INDEX=1 SITE_URL=https://dominio node src/build.mjs`.

## Pendiente fuera del prototipo
- Confirmar con Andrés el beneficio real del pase y los precios del catálogo.
- Publicar en el dominio oficial, registrar el sitio en Bing Webmaster Tools y Google Search Console, y pedir enlaces de vuelta desde la UEES, Punto de Vista y LinkedIn.
- Medir cada mes 20 preguntas fijas en ChatGPT, Perplexity, Gemini y Copilot.

## Segunda iteración · diseño y punto de venta
Guía de diseño: skill `frontend-design` de Anthropic (github.com/anthropics/skills). Decisiones:
- **Paleta oficial de la marca** (`PALETA_Y_TIPOGRAFIAS.md`): crema #EAE0D5, negro cálido #0A0908, petróleo #22333B, marrón #5E503F, bronce #C6AC8F y cobre #C98945 como metal de los logros. Se retiró el verde y lima heredados.
- **Una sola familia en titulares**: sin la palabra destacada en cursiva serif, que era un rasgo genérico; el tratamiento es la escala y la entrada palabra por palabra.
- **Un momento orquestado**: intro de la portada una vez por sesión, con 495 partículas (los participantes del taller Guinness) que forman el monograma AB.
- **Movimiento que responde a la persona**: cursor con palabra («Ver curso», «Elegir»), imagen que sigue al cursor en la lista de minicursos y grano de papel sutil.
- **Juego «¿Quién hace esta tarea?»**: 8 tarjetas que se arrastran (o se eligen con botones o las teclas 1-3) hacia «La IA», «Una fórmula» o «Una persona». Racha, explicación de cada respuesta, +30 XP y un resultado que enlaza cada tipo de tarea con su minicurso.
- **Punto de venta**: vitrina de minicursos con el avance de cada uno (retos y lecciones ya hechos cuentan), barra «Tu plan» que aparece cuando hay avance y se oculta sobre la oferta, y bloque «Tus minicursos» en el pasaporte con el acceso a la oferta.
- El contador de la galería de evidencia queda fijo mientras pasan las tarjetas.
