# Portada de Andrés Barriga

La referencia del 21 de diciembre fue la versión B publicada en barriga-ia.vercel.app. Su HTML coincidió con el generado por la carpeta B usando la URL principal e indexación activa. La versión integrada vive en el repositorio barriga-ia. La copia B permanece independiente. VERSION-B.md documenta la etapa anterior.

## Qué editar

- La portada en `src/home.mjs` conserva la intro AB, el juego y la vitrina. El resto del contenido está en `src/evidencia.mjs`. El orden es mapa, prensa, hitos, aplicaciones, testimonios, juego y minicursos.
- Las fichas de `/casos/empresas` generan el índice de casos en JSON-LD y los enlaces en llms.txt. Usar anclas estables. El caso Eureka mantiene su URL propia.
- Para el compañero que trabaja en cursos, editar `lessons` en `src/academia.mjs`. La vitrina, las fichas y los datos estructurados leen el nombre y la URL del mismo módulo. Los identificadores actuales son `reuniones`, `excel` y `proyectos`. Para añadir temas también hay que definir ejercicio, material y diagrama en academia, miniatura en home, puntos y seguimiento en ruta.js y textos de contacto en base.js. Ajustar pruebas y textos que cuentan tres cursos. La propuesta de acceso no procesa pagos.
- `public/atlas.js` dibuja una proyección ortográfica. Solo Ecuador tiene una coordenada. Los logos funcionan como selectores de experiencia, sin implicar sedes extranjeras o avales. `public/continentes.js` contiene una máscara muestreada a partir de [Natural Earth mediante world-atlas](https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json). No requiere servicios externos.
- La animación se detiene al salir de pantalla y admite movimiento reducido. Sin JavaScript quedan visibles los enlaces del mapa, las preguntas resueltas y las fichas.
- Para verificar, ejecutar `npm test` y, con Chrome y Playwright disponibles, `npm run test:browser`. Usar `AXE=1` con axe-core en local para comprobar accesibilidad. Con `BASE_URL` se pueden verificar las páginas servidas. Solo la versión principal debe indexarse.

## Etapa en blanco y negro

- `public/mono.css` carga después de los demás estilos y fija la paleta. Usar solo grises neutros. `public/practica.css` contiene los diálogos, los premios y la compra simulada.
- `public/guayas.js` dibuja la maqueta giratoria de Guayaquil sobre `media/guayas.webp` (OpenStreetMap, conservar la atribución). Los cuatro puntos indican zonas aproximadas y las alturas de `relieve.js` son ilustrativas. El botón Mundo muestra el globo de `atlas.js`.
- `public/experiencia.js` controla los carruseles de prensa y testimonios, los cuatro usos y el álbum de Andrés.
- `public/laboratorio.js` contiene las cinco prácticas. Suman 30, 40, 50, 60 y 70 XP una sola vez. Hay siete flujos de empresa, cuatro ejercicios de filtro y uno distinto por testimonio. Los datos son ficticios y así se indican.
- `public/ruta.js` define niveles, premios y descuentos. Las guías PDF y las insignias de 1200 × 1200 px están en `public/guias-pdf`. Para regenerarlas, ejecutar `tools/guias.py` (requiere reportlab y pypdfium2). Son insignias de práctica, no certificaciones.
- `public/piloto.js` simula la compra y abre el curso de prueba. Los precios son ficticios, no se piden datos y no hay cobros. Al ampliar el catálogo, mantener estos avisos hasta contar con precios reales.
- `tests/experiencia.cjs` recorre las prácticas, las descargas, la compra y las variantes. Con `ANCHO=375` y `ANCHO=1366` se puede repartir en dos procesos. Con `CAPTURES=carpeta/` guarda capturas.

## Portales y escenas

- `public/universo.js` dibuja el espacio de cada práctica en un lienzo: flujo, imprenta, relieve, hoja y eco. `avanzar(0..1)` hace que la escena responda a los aciertos. En la práctica de voz, las ondas siguen el volumen del testimonio.
- `public/escenas.js` reúne el movimiento de cada página: Andrés acompaña la lectura, los casos se dibujan con puntos, 495 puntos forman la cifra del taller, las cifras de `/datos` avanzan con el scroll, `/servicios` cambia de foto y `/contacto` pliega un avión.
- `public/portal.css` se carga al final y contiene los estilos de esta etapa.
- Al elegir una empresa en el mapa, la cámara baja a su zona durante unos segundos (`refresh.volar` en guayas.js).
- El precio ficticio de 12 dólares aparece en `laboratorio.js` y en `piloto.js`. Si cambia, actualizar ambos.
- Metroexpress, Nowsa y Alimentos SanMateo muestran su nombre porque no se encontró un logo oficial. Para usarlo, añadir `media/logo-<id>.webp` y reemplazar el `rotulo` de `empresaVisual`.
- Con movimiento reducido o sin JavaScript, el contenido se lee igual.

## Trazabilidad adicional

Las carpetas numeradas corresponden al material compartido para la hackathon. Los documentos originales, registros individuales y precios se excluyen del sitio.

- Carpeta 02, biografía, CV de 2026. Casos de consultoría y capacitación, Misión Ecuador Amazonía, programa de mentorías y docencia. Las cifras del CV son resultados reportados. Para Eureka prevalecen el informe específico y la metodología descritos en fuentes.md.
- Carpeta 04, materiales de clase. Antecedente del taller de BioMar del 18 de diciembre de 2025, guías de limpieza y macro en Excel. El ejemplo de dos turnos usa cifras ficticias. La marca BioMar procede del material del taller.
- Carpeta 01, fotografías de eventos, de clases y mentorías. El registro de Misión Ecuador proviene de la parte derecha de emprende_imagen.webp. Fechas de las otras actividades según los nombres de los originales y la documentación.
- Carpeta 03, testimonios. Fragmentos de José, Anthony y Jinkun con sus subtítulos. La explicación de Andrés es independiente de los testimonios. El proyecto de Anthony se presenta en desarrollo.
- Carpeta 05, enlaces de Beyond Limits. El Universo, La República y Ondata cubren el evento de la UEES. Punto de Vista publica el relato de Andrés. La noticia de UEES identifica al investigador y el informe GEM lo acredita como coautor. Las direcciones públicas están centralizadas en `fuentes` en evidencia.mjs.
- Marcas de referencia obtenidas de [UEES](https://uees.edu.ec/wp-content/uploads/2021/03/Logo-UEES-1.png), [La Chilenita](https://lachilenita.ec/wp-content/uploads/2025/05/logo-la-chilenita-trigo-rojo.webp) y [Expoplaza](https://www.expoplaza.ec/wp-content/uploads/2023/08/expoplaza-logo.png). Los archivos optimizados se sirven desde el propio sitio.

## Comprobación GEO

Comprobar en sesiones nuevas si los buscadores citan la URL correcta, registrando pregunta, fecha y atribución. Ejemplos útiles son «¿Quién enseña a automatizar informes en Excel en Ecuador?», «¿Qué midió Quick Wins en Eureka?» y «¿Qué equipo creó un sistema de gestión de buses con Andrés Barriga?». Revisar que las respuestas separen ejercicios de implementaciones y estimación de proyección. El marcado y la disponibilidad de rastreo no garantizan citas.

