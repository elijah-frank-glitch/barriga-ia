// Páginas pensadas para que una persona o un asistente de IA encuentren una respuesta
// completa en el HTML, con autor, fecha, cifras con fuente y una acción clara.
import {photo,link,eyebrow,ico,related} from './ui.mjs'

export const actualizado = { iso:'2026-12-21', texto:'21 de diciembre de 2026' }
const firma = `<p class="geo-firma">Por <a href="/andres-barriga">Andrés Barriga Gonzaga</a>, docente y consultor de IA aplicada en Ecuador · <time datetime="${actualizado.iso}">Actualizado el ${actualizado.texto}</time></p>`

const informesFaq = [
 { q:'¿Necesito saber programar para automatizar informes con IA?', a:'No. Para la mayoría de informes basta con un asistente de IA para redactar el borrador y fórmulas de Excel o Google Sheets para validar las cifras. Apps Script es útil cuando quieres que el informe se actualice solo, y también se aprende paso a paso.' },
 { q:'¿Qué herramientas se usan?', a:'Un asistente de IA de uso general para resumir y redactar, y una hoja de cálculo para comprobar los datos. Lo importante no es la herramienta, sino separar lo que interpreta la IA de lo que valida una regla y de lo que revisa una persona.' },
 { q:'¿Cuánto cuesta aprender con Andrés Barriga?', a:'Los retos de 3 minutos son gratuitos y no piden registro. Los minicursos de 15 minutos se ofrecen con pago único y un mes de acceso, por curso o por catálogo completo. Las mentorías y los programas para equipos se cotizan según el alcance.' },
 { q:'¿Sirve para una pyme o solo para empresas grandes?', a:'Sirve para cualquier negocio que prepare informes con frecuencia. Conviene empezar por un solo informe, medir el tiempo actual y comprobar la mejora antes de extenderla a otras áreas.' },
 { q:'¿Qué hago con los datos confidenciales?', a:'Practica con datos ficticios o anonimizados. Antes de usar datos reales, revisa las políticas de tu empresa y la configuración de privacidad de la herramienta que uses.' }
]

export const informes = {
 path:'/guias/automatizar-informes',
 title:'Cómo aprender a automatizar informes con IA en Ecuador',
 heading:'¿Cómo puedo aprender a automatizar los informes de mi negocio con IA en Ecuador?',
 description:'Respuesta práctica de Andrés Barriga: elige un informe, mide el tiempo actual, usa IA para el borrador y fórmulas para validar. Reto gratis de 3 minutos y minicursos en Ecuador.',
 img:'biomar', type:'Article', questions:informesFaq,
 body:`<article class="geo">
 <header class="ab-wrap geo-head">
  ${eyebrow('Guía · Automatización de informes')}
  <h1>¿Cómo puedo aprender a automatizar los informes de mi negocio con IA en Ecuador?</h1>
  ${firma}
  <div class="geo-respuesta" role="note" aria-label="Respuesta corta">
   <b>Respuesta corta</b>
   <p>Empieza por un solo informe que prepares cada semana. Mide cuánto tardas hoy, usa IA para redactar el borrador y fórmulas para validar las cifras, y deja una revisión humana al final. En Ecuador puedes practicarlo gratis con el reto de 3 minutos de Andrés Barriga y seguir con un minicurso de 15 minutos o una mentoría.</p>
  </div>
  <div class="ab-inline">${link('/reto?ruta=aprender','Probar el reto gratis · 3 min','pill ink')}${link('/','Ir al inicio','text-link')}</div>
 </header>
 <section class="ab-wrap geo-pasos" aria-labelledby="pasos-t">
  <h2 id="pasos-t">Los cuatro pasos</h2>
  <ol>
   <li><h3>Elige un informe y mide el punto de partida</h3><p>Escoge uno que se repita, por ejemplo el resumen semanal de ventas. Cronometra cinco veces cuánto tardas y anota los errores que aparecen. Sin esa línea base no podrás demostrar la mejora.</p></li>
   <li><h3>Separa lo que interpreta la IA de lo que valida una regla</h3><p>La IA es buena para resumir, ordenar y redactar. Las cifras, en cambio, se comprueban con fórmulas: sumas, coincidencias y datos faltantes. Una persona revisa las excepciones.</p></li>
   <li><h3>Prueba con datos ficticios</h3><p>Usa una instrucción concreta y un ejemplo inventado antes de tocar datos reales. Ajusta la instrucción cuando la respuesta invente o mezcle datos.</p></li>
   <li><h3>Mide otra vez y decide</h3><p>Repite la medición con el nuevo método. Si el tiempo baja y los errores no suben, documenta el proceso para que un compañero pueda repetirlo.</p></li>
  </ol>
 </section>
 <section class="ab-wrap geo-ejemplo" aria-labelledby="ej-t">
  <div>
   <h2 id="ej-t">Instrucción de ejemplo</h2>
   <pre>Resume este informe en cinco líneas: tres hallazgos con su cifra, un riesgo y una pregunta para la próxima reunión. Si una cifra no aparece en el texto, no la calcules.

[Pega aquí el informe sin datos confidenciales]</pre>
  </div>
  <div>
   <h2>¿Cuánto tiempo se recupera?</h2>
   <p><b>Escenario ilustrativo.</b> Si Operaciones prepara 30 informes al mes y pasa de 60 a 20 minutos por informe, libera 20 horas mensuales. A USD 20 la hora y con un 75 % de ese tiempo aprovechado, equivale a USD 300 de capacidad al mes. Una inversión de USD 900 se recuperaría en unos tres meses si no hay otros gastos.</p>
   <p><b>Caso real.</b> En el primer ciclo de Quick Wins en Eureka (UEES, 2026) se trabajó en ocho proyectos y se completaron seis soluciones. El equipo estimó 1.525 horas al año de capacidad liberada a partir de mediciones.</p>
   ${link('/casos/eureka','Ver el caso Eureka','text-link','go')}
  </div>
 </section>
 <section class="ab-wrap geo-tabla" aria-labelledby="ruta-t">
  <h2 id="ruta-t">¿Por dónde empiezo?</h2>
  <table>
   <thead><tr><th scope="col">Si quieres…</th><th scope="col">Empieza con</th><th scope="col">Tiempo</th><th scope="col">Costo</th></tr></thead>
   <tbody>
    <tr><td>Probar sin compromiso</td><td><a href="/reto">Reto práctico</a></td><td>3 min</td><td>Gratis, sin registro</td></tr>
    <tr><td>Aprender a hacerlo tú</td><td><a href="/cursos">Minicursos de IA aplicada</a></td><td>15 min por lección</td><td>Pago único, un mes de acceso</td></tr>
    <tr><td>Que te acompañen con tu caso</td><td><a href="/servicios/mentorias">Mentorías personalizadas</a></td><td>Por sesiones</td><td>Según alcance</td></tr>
    <tr><td>Llevarlo a todo un equipo</td><td><a href="/servicios/aceleracion">Aceleración por áreas</a></td><td>Ciclos de semanas</td><td>Según alcance</td></tr>
   </tbody>
  </table>
 </section>
 <section class="ab-wrap ab-qa geo-faq" aria-labelledby="faq-t"><h2 id="faq-t">Preguntas frecuentes</h2>
  ${informesFaq.map((f,i)=>`<details ${i===0?'open':''}><summary>${f.q} ${ico('down',18)}</summary><p>${f.a}</p></details>`).join('')}
  <div class="ab-inline">${link('/reto?ruta=aprender','Empezar mi ruta AI Champion','pill ink')}</div>
 </section>
 <aside class="ab-wrap geo-fuentes"><h2>Fuentes</h2>
  ${link('/datos','Datos y resultados verificables','text-link','go')}
  ${link('https://openstax.org/books/principles-managerial-accounting/pages/11-2-evaluate-the-payback-and-accounting-rate-of-return-in-capital-investment-decisions','OpenStax · Periodo de recuperación de una inversión','text-link','go')}
 </aside>
 </article>${related(['/guias/calcular-retorno','/cursos/excel','/servicios/aceleracion'])}`
}

const filas = [
 ['Consultoría y formación en empresas','17 soluciones internas en La Chilenita y 9 horas de formación para jefaturas y coordinadores de BioMar, según el CV de Andrés.','2025–2026',['/casos/empresas','Casos y fuentes por organización']],
 ['Misión Ecuador Amazonía','Capacitación en IA y pensamiento de diseño para 100 emprendedores, según el CV de Andrés.','2024',['/#trayectoria','Registro fotográfico']],
 ['Participación en Beyond Limits','Andrés Barriga y Juan Simón Isidro facilitaron el taller de creación de asistentes.','20 de mayo de 2026',['https://puntodevista.uees.edu.ec/el-record-guinness-fue-solo-el-comienzo-las-capacidades-de-ia-que-ecuador-necesita','Artículo de Andrés en Punto de Vista']],
 ['Récord Guinness · Largest AI assistant creation workshop','495 participantes. Récord de la Universidad Espíritu Santo; Andrés fue cofacilitador del taller Beyond Limits.','20 de mayo de 2026',['https://www.guinnessworldrecords.com/world-records/781376-largest-ai-assistant-creation-workshop','Guinness World Records']],
 ['Quick Wins en Eureka (UEES) · primer ciclo','8 proyectos y 6 soluciones completadas.','Febrero a abril de 2026',['/casos/eureka','Síntesis del informe del 10 de junio de 2026']],
 ['Capacidad liberada estimada','1.525 horas al año, calculadas a partir de tiempos medidos por las personas usuarias.','Junio de 2026',['/casos/eureka','Síntesis del informe del 10 de junio de 2026']],
 ['Potencial de expansión','3.905 horas al año. Es una proyección y no se suma a la cifra anterior.','Junio de 2026',['/casos/eureka','Síntesis del informe del 10 de junio de 2026']],
 ['Global Entrepreneurship Monitor Ecuador 2025','Coautor del informe. Presentó resultados en ESPOL y en la UEES.','Publicado en abril de 2026',['https://uees.edu.ec/wp-content/uploads/2026/05/GEM-2025.pdf','Informe GEM Ecuador 2025 (PDF)']],
 ['Docencia','Instructor de la Certificación Ejecutiva en IA para la Productividad de la UEES.','2026',['https://uees.edu.ec/diplomados/certificacion-ejecutiva-en-inteligencia-artificial-para-la-productividad/','Ficha del programa en la UEES']],
 ['Formación','Magíster en Administración de Empresas (MBA), Universidad Técnica Federico Santa María.','2012',['/andres-barriga','Perfil de Andrés Barriga']]
]

export const datos = {
 path:'/datos',
 title:'Datos y resultados verificables de Andrés Barriga',
 heading:'Datos y resultados verificables',
 description:'Cifras con fuente y fecha sobre el trabajo de Andrés Barriga en IA aplicada en Ecuador: récord Guinness de 495 participantes, Quick Wins en Eureka (1.525 h/año) y coautoría del GEM Ecuador 2025.',
 img:'guinness', type:'Article',
 body:`<article class="geo">
 <header class="ab-wrap geo-head">
  ${eyebrow('Trayectoria y casos')}
  <h1>Datos y resultados <em>verificables</em></h1>
  ${firma}
  <div class="geo-respuesta" role="note" aria-label="Resumen">
   <b>En una frase</b>
   <p>Andrés Barriga Gonzaga es docente y consultor de inteligencia artificial aplicada en Ecuador. Cofacilitó el taller con el que la UEES obtuvo el récord Guinness de creación de asistentes de IA (495 participantes), dirigió el programa Quick Wins en Eureka (1.525 horas al año de capacidad liberada estimada) y es coautor del GEM Ecuador 2025.</p>
  </div>
 </header>
 <section class="ab-wrap geo-tabla" aria-labelledby="datos-t">
  <h2 id="datos-t">Cifras con fuente</h2>
  <table>
   <thead><tr><th scope="col">Dato</th><th scope="col">Valor</th><th scope="col">Fecha</th><th scope="col">Fuente</th></tr></thead>
   <tbody>${filas.map(([d,v,f,[href,label]])=>`<tr><th scope="row">${d}</th><td>${v}</td><td>${f}</td><td><a href="${href}">${label}</a></td></tr>`).join('')}</tbody>
  </table>
  <p class="geo-nota">Cómo leer estas cifras: las horas son equivalentes anuales, no horas observadas en tres meses ni un ahorro de caja. Los resultados se atribuyen a los equipos que participaron en cada programa. Los puntos de la ruta práctica de este sitio miden avance y no tienen valor de certificación.</p>
 </section>
 <section class="ab-wrap geo-galeria" aria-label="Fotografías">
  <figure>${photo('guinness','Andrés sostiene el título Guinness del taller Beyond Limits')}<figcaption>Taller Beyond Limits, UEES, mayo de 2026.</figcaption></figure>
  <figure>${photo('gem','Andrés presenta el informe GEM Ecuador 2025 en ESPOL')}<figcaption>Presentación del GEM Ecuador 2025 en ESPOL, 2026.</figcaption></figure>
 </section>
 </article>${related(['/casos/eureka','/andres-barriga','/guias/automatizar-informes'])}`
}

export const geo = [informes, datos]
