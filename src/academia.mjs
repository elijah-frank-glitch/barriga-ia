// The lessons are deliberately static HTML. The player and practice controls
// progressively enhance these examples, which are also usable without scripts.
const arrow = '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M2 10h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const play = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>'
const copy = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M6 6h11v11H6zM3 13H2V2h11v1" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const link = (url, label, variant='') => `<a class="ac-link ${variant}" href="${url}">${label} ${arrow}</a>`
const lessonTools = {
  reuniones: {
    title: 'Tabla de seguimiento',
    snippet: 'Tarea\tResponsable\tFecha\nRevisar el informe\tAna\tViernes\nCompartir la versión final\tPor asignar\tLunes',
    label: 'Copiar para Excel',
    action: 'Pega la tabla en la primera celda de tu hoja de cálculo para separar las tres columnas.',
  },
  excel: {
    title: 'Fórmula para Excel en español',
    snippet: '=SI(A2="";"";SI(CONTAR.SI($A$2:$A$5;A2)>1;"Revisar";"Único"))',
    label: 'Copiar fórmula',
    action: 'Escribe los códigos en A2:A5. En B2 pega esta fórmula y arrástrala hasta B5. Si Excel usa comas como separador de argumentos, cambia los puntos y coma por comas.',
    source: ['https://support.microsoft.com/es-es/excel/get-started/use-the-countif-function-in-microsoft-excel','Cómo funciona CONTAR.SI en Excel'],
  },
  proyectos: {
    title: 'Función para Google Sheets',
    snippet: `/** @customfunction */
function AVANCE(estados) {
  const celdas = Array.isArray(estados)
    ? estados.flat() : [estados];
  const tareas = celdas
    .map(x => String(x).trim().toLowerCase())
    .filter(Boolean);
  const listas = tareas.filter(x => x === "lista");
  return listas.length + " de " + tareas.length;
}`,
    label: 'Copiar función',
    action: 'En una hoja nueva, abre Extensiones → Apps Script. Pega la función, guárdala y vuelve a tu hoja. Escribe los estados en B2:B5 y prueba =AVANCE(B2:B5) en C2. La función ignora celdas vacías.',
    source: ['https://developers.google.com/apps-script/guides/sheets/functions?hl=es','Funciones personalizadas en Google Sheets'],
  },
}

const lessons = [
  {
    id:'reuniones',
    name:'De una reunión a un plan de trabajo',
    heading:'De una reunión a <em>un plan de trabajo</em>',
    subject:'Notas de reunión',
    skill:'Iniciación',
    title:'Cómo convertir notas de reunión en tareas con IA',
    description:'Convierte notas de reunión en una tabla con tareas, responsables y fechas. Prueba una instrucción para IA y copia el resultado para Excel.',
    summary:'Extrae los acuerdos de una conversación y detecta qué queda por asignar.',
    intro:'Aprende a pedirle a la IA una lista de tareas que tu equipo pueda revisar. Te llevas la instrucción y una tabla que puedes pegar en Excel.',
    steps: [
      ['Parte de los acuerdos','Ana revisa el informe el viernes. El lunes hay que compartir la versión final con el equipo.'],
      ['Pide datos concretos','Solicita una fila por tarea. Indica que cada responsable y cada fecha deben aparecer en las notas.'],
      ['Comprueba lo que falta','Ana revisa el informe. La tarea de enviarlo sigue sin responsable. Confírmalo con tu equipo antes de repartir el trabajo.'],
    ],
    rows:[['Tarea','Responsable','Fecha'],['Revisar','Ana','Viernes'],['Compartir','Por asignar','Lunes']],
    focus:[2],
    prompt:'Convierte estas notas en una tabla de tareas, responsables y fechas. Escribe “Por asignar” si falta un nombre y “Sin fecha” si falta un plazo. Mantén separados los acuerdos. Ana revisa el informe el viernes. El lunes hay que compartir la versión final con el equipo.',
    question:'¿A quién le corresponde enviar el informe?',
    answers:['A Ana, porque lo revisa','Falta confirmar quién lo enviará'],
    correct:1,
    hint:'Revisar y enviar son dos compromisos distintos. Busca un nombre para cada uno.',
    done:'Exacto. Deja “Por asignar” en la segunda fila y pide al equipo que complete el dato.',
    challenge:'/reto?ruta=aprender&amp;tema=reuniones',
    following:'proyectos',
    reason:'Con la tabla lista, puedes visualizar el progreso del equipo.',
  },
  {
    id:'excel',
    name:'Detecta duplicados en Excel con IA',
    heading:'Detecta duplicados <em>en Excel con IA</em>',
    subject:'Excel',
    skill:'Iniciación',
    title:'Cómo detectar duplicados en Excel con IA y CONTAR.SI',
    description:'Aprende a identificar códigos repetidos sin borrar datos en Excel. Prueba cuatro registros y copia una fórmula de CONTAR.SI en español.',
    summary:'Encuentra códigos repetidos y conserva el original para comprobar cada coincidencia.',
    intro:'Pídele a la IA una fórmula para identificar códigos repetidos sin borrar filas. Aprende a probarla antes de aplicarla a un informe real.',
    steps: [
      ['Elige la clave','Usa cuatro códigos de pedido en A2:A5. El código A17 aparece en dos filas.'],
      ['Cuenta coincidencias','CONTAR.SI cuenta las apariciones de cada código en el rango fijo. Marca para revisar los que aparecen más de una vez.'],
      ['Cuida el original','Compara los dos pedidos A17 con sus comprobantes. Un mismo pedido puede tener varias líneas válidas.'],
    ],
    rows:[['Fila','Código','Marca'],['2','A17','Revisar'],['3','B23','Único'],['4','A17','Revisar'],['5','C08','Único']],
    focus:[1,3],
    prompt:'En una copia de mi hoja de Excel en español, A2:A5 contiene los códigos A17, B23, A17 y C08. Crea una fórmula para B2 que pueda copiar hacia abajo. Marca todas las apariciones de un código repetido como “Revisar”, los demás como “Único” y deja los vacíos en blanco. Explica cómo probarla sin borrar filas.',
    question:'¿Qué filas debes marcar para revisión?',
    answers:['La 2 y la 4','Solo la 4, por aparecer después'],
    correct:0,
    hint:'La fórmula cuenta las apariciones en todo el rango, incluida la primera.',
    done:'Correcto. Ambas contienen A17. Antes de eliminar una fila, comprueba los documentos asociados.',
    challenge:'/reto?ruta=aprender&amp;tema=excel',
    following:'reuniones',
    reason:'Cuando termines la revisión, registra las decisiones y quién se encargará de cada cambio.',
  },
  {
    id:'proyectos',
    name:'Seguimiento de proyectos con Apps Script',
    heading:'Sigue el avance <em>de tu proyecto</em>',
    subject:'Apps Script',
    skill:'Intermedio',
    title:'Cómo calcular el avance de tareas con IA y Apps Script',
    description:'Crea una función de Google Sheets con ayuda de IA. Cuenta tareas terminadas con Apps Script, prueba el resultado y copia el código del ejemplo.',
    summary:'Convierte los estados de Google Sheets en un indicador que se actualiza al editarlos.',
    intro:'Crea con IA una función de Apps Script para contar las tareas listas en Google Sheets. Comprueba el resultado con cuatro ejemplos antes de usarla con tu equipo.',
    steps: [
      ['Define los estados','En B2:B5 escribe Lista, En curso, Lista y Pendiente. Cada celda con texto representa una tarea.'],
      ['Define la regla','Cuenta todas las celdas ocupadas. Entre ellas, cuenta las que dicen “Lista”, ignorando espacios al inicio y al final y las diferencias entre mayúsculas y minúsculas.'],
      ['Valida el indicador','La función devuelve “2 de 4”. Al cambiar “Pendiente” por “Lista” debe mostrar “3 de 4”.'],
    ],
    rows:[['Celda','Tarea','Estado'],['B2','Brief','Lista'],['B3','Análisis','En curso'],['B4','Boceto','Lista'],['B5','Informe','Pendiente']],
    focus:[1,3],
    prompt:'Escribe la función personalizada AVANCE para Apps Script. Debe recibir el rango B2:B5 de Google Sheets, ignorar celdas vacías y contar estados “Lista” sin distinguir mayúsculas ni espacios externos. Devuelve el texto “X de Y”. Usa solo los valores del rango, sin editar celdas ni enviar datos a otros servicios. Incluye un ejemplo de prueba.',
    question:'Si “Pendiente” cambia a “Lista”, ¿qué verás?',
    answers:['2 de 3','3 de 4'],
    correct:1,
    hint:'El número de tareas se mantiene. Solo cambia el número de tareas listas.',
    done:'Correcto. Una tarea adicional está lista y el total sigue en cuatro.',
    challenge:'/reto?ruta=equipo&amp;area=innovacion',
    following:'excel',
    reason:'Antes de contar avances, comprueba que cada tarea tenga un identificador único.',
  },
]

function diagram(id) {
  // These drawings illustrate the actual output of each exercise.
  const common = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
  const art = {
    reuniones: `<g transform="translate(30 48) rotate(-10 88 58)">
      <rect width="186" height="132" rx="12" fill="#f5efe9" stroke="#1d2b32" stroke-width="2"/>
      <g ${common}><path d="M20 27h48M20 47h140M20 61h112M20 75h127M20 89h85M20 103h111"/></g>
      <path d="M42 46h61M51 89h50" stroke="#c09c72" stroke-width="9" opacity=".76"/>
    </g>
    <g class="ac-art-move" transform="translate(147 43) rotate(6 90 65)">
      <rect width="177" height="127" rx="12" fill="#1c2b31"/>
      <rect x="17" y="17" width="64" height="8" rx="4" fill="#fff9ec"/>
      <g ${common}><path stroke="#beac98" d="M18 35h141M18 60h141M18 85h141"/></g>
      <g fill="#c6ac8f"><circle cx="26" cy="48" r="8"/><circle cx="26" cy="73" r="8"/></g>
      <g ${common}><path d="m23 48 2 2 4-5m-6 28 2 2 4-5"/></g>
      <circle cx="26" cy="101" r="7" fill="none" stroke="#fff9ec" stroke-width="2"/>
      <path stroke="#fff9ec" stroke-width="4" stroke-linecap="round" d="M45 48h66M45 73h43M45 101h56"/>
      <g fill="#beac98"><circle cx="149" cy="48" r="6"/><circle cx="149" cy="73" r="6"/></g>
    </g>`,
    excel: `<g transform="translate(50 35) rotate(-4 118 76)">
      <rect width="238" height="150" rx="10" fill="#fcf7ea" stroke="#0a0908" stroke-width="2"/>
      <path d="M1 28V10Q1 1 10 1h218q9 0 9 9v18Z" fill="#0a0908"/>
      <path stroke="#b7a796" stroke-width="1.2" d="M1 58H237M1 88H237M1 118H237M28 28v121M98 28v121M168 28v121"/>
      <g fill="#b09f8b">
        ${[42,73,103,133].map((y,i)=>`<rect x="10" y="${y-3}" width="9" height="6" rx="3"/><rect x="110" y="${y-3}" width="${[32,43,32,28][i]}" height="6" rx="2"/><rect x="180" y="${y-3}" width="38" height="6" rx="2"/>`).join('')}
      </g>
      <g font-size="15" text-anchor="middle" font-family="monospace" font-weight="bold" fill="#0a0908">
        <text x="63" y="78">B23</text><text x="63" y="138">C08</text>
        ${[43,103].map(y=>`<rect x="28" y="${y-15}" width="70" height="30" rx="4" fill="#c6ac8f" stroke="#2f4752" stroke-width="2"/><text x="63" y="${y+5}">A17</text>`).join('')}
      </g>
      <path d="M97 43h13q12 0 12 12v36q0 12-12 12H97" stroke="#2f4752" stroke-width="2.25" fill="none"/>
    </g>
    <g class="ac-art-move" transform="translate(237 106) rotate(-7)"><path d="M0 0l23 69 13-28 31-6z" fill="#c6ac8f" stroke="#0a0908" stroke-width="3" stroke-linejoin="round"/></g>`,
    proyectos: `<g transform="translate(39 38) rotate(4 130 73)">
      <rect width="255" height="142" rx="12" fill="#faf6ed" stroke="#0a0908" stroke-width="2"/>
      <path d="M18 21h70" stroke="#0a0908" stroke-linecap="round" stroke-width="6"/>
      <g fill="#b19b81"><circle cx="215" cy="21" r="4"/><circle cx="226" cy="21" r="4"/><circle cx="237" cy="21" r="4"/></g>
      <path stroke="#d4c9bc" d="M1 38h253M1 71h253M1 104h253M64 38v103M119 38v103M174 38v103M229 38v103"/>
      <g fill="#2f4752"><rect x="19" y="49" width="87" height="11" rx="5"/><rect x="75" y="82" width="94" height="11" rx="5"/></g>
      <rect x="105" y="116" width="116" height="11" rx="5" fill="#bcaaec"/>
    </g>
    <g class="ac-art-move" transform="translate(266 78)"><circle r="52" fill="#0a0908"/>
      <circle r="40" stroke="#3c5a68" fill="none" stroke-width="7"/>
      <path d="M0-40A40 40 0 1 1 0 40" fill="none" stroke="#c6ac8f" stroke-linecap="round" stroke-width="7"/>
      <text x="0" y="7" font-size="20" font-weight="bold" text-anchor="middle" fill="#ffffff">2/4</text>
    </g>`,
  }
  return `<div class="ac-art ac-art--${id}" aria-hidden="true"><svg viewBox="0 0 360 220" width="360" height="220">${art[id]}</svg></div>`
}

function sampleVideo() {
  return `<figure class="ac-clip">
    <video aria-label="Andrés Barriga acompaña a un grupo durante una práctica" muted playsinline controls preload="none" width="360" height="640" poster="/media/mentoria.webp">
      <source src="/media/mentoria.mp4" type="video/mp4">
      <a href="/media/mentoria.mp4">Ver la práctica de mentoría</a>
    </video>
    <button type="button" data-clip hidden aria-label="Reproducir escena de mentoría">${play}</button>
    <figcaption><b>Andrés Barriga</b>En mentoría · Sin audio</figcaption>
  </figure>`
}

function offer(id) {
  const courses = lessons.map(l=>`<option value="${l.id}" ${id===l.id?'selected':''}>${l.name}</option>`).join('')
  return `<section class="ac-offer" id="opciones" aria-labelledby="ac-offer-title">
    <div>
      <p class="ac-eye">Acceso · Propuesta piloto</p>
      <h2 id="ac-offer-title">Un mes para <em>practicar</em></h2>
      <p>Elige un curso o el catálogo completo. Ambas opciones prevén un pago único y un mes de acceso sin renovación automática.</p>
      <p class="ac-small">Los precios están por confirmar. Esta vista de prueba no procesa pagos ni activa una cuenta.</p>
    </div>
    <div class="ac-plans">
      <div class="ac-plan-list">
        <a href="/contacto?motivo=curso&amp;tema=${id}&amp;acceso=individual" data-plan="individual"><b>Un minicurso</b><span>Una tarea específica</span></a>
        <a href="/contacto?motivo=curso&amp;acceso=catalogo" data-plan="catalogo"><b>Todo el catálogo</b><span>Los 3 minicursos · precio conjunto</span></a>
      </div>
      <div data-choices hidden>
        <label for="ac-select">Minicurso elegido</label>
        <select id="ac-select">${courses}</select>
      </div>
      <p aria-live="polite" data-selection hidden></p>
      <a class="ac-link ac-primary" href="/contacto?motivo=curso" data-contact hidden>Consultar esta opción ${arrow}</a>
    </div>
  </section>`
}

function card(l) {
  return `<a class="ac-card" data-course="${l.id}" href="/cursos/${l.id}">
    ${diagram(l.id)}
    <div class="ac-meta">${l.skill} <span></span> 15 min</div>
    <h2>${l.name}</h2>
    <p>${l.summary}</p>
    <span class="ac-card-action">Ver lección de muestra ${arrow}</span>
  </a>`
}

function catalog() {
  return `<div class="academia ac-catalog">
    <div class="ac-wrap">
      <div class="ac-intro">
        <div>
          <p class="ac-eye">Minicursos de IA aplicada</p>
          <h1>Una tarea resuelta <em>en 15 minutos.</em></h1>
          <p class="ac-lead">Elige un problema de tu día a día. Prueba una lección de muestra y llévate una herramienta para repetir el ejercicio.</p>
        </div>
        ${sampleVideo()}
      </div>
      <p hidden class="ac-preselect" data-topic></p>
      <div class="ac-cards">${lessons.map(card).join('')}</div>
      <section class="ru-cursos" data-ruta-cursos aria-labelledby="ru-cursos-t">
        <div>
          <p class="ac-eye">Tu ruta AI Champion</p>
          <h2 id="ru-cursos-t">Practica gratis, <em>desbloquea material.</em></h2>
          <p data-cursos-txt>Cada reto o lección suma experiencia y desbloquea material de la clase. Al llegar a AI Champion obtienes tu pase al catálogo.</p>
          <ul class="ru-temas" data-temas aria-label="Temas practicados"><li>Reuniones</li><li>Excel</li><li>Apps Script</li></ul>
        </div>
        <ul class="ru-premios" data-premios aria-label="Recompensas de la ruta">
          <li><div><b>Kit de 5 instrucciones</b><small>Priorizar · 30 XP</small></div></li>
          <li><div><b>Ficha de piloto</b><small>Diseñar · 70 XP</small></div></li>
          <li><div><b>Fórmulas y Apps Script</b><small>Construir · 120 XP</small></div></li>
          <li><div><b>Checklist AI Champion</b><small>Medir · 180 XP</small></div></li>
          <li><div><b>Pase AI Champion</b><small>AI Champion · 250 XP</small></div></li>
        </ul>
      </section>
      <div class="ac-navline"><p>¿Buscas otra forma de aprender?</p>${link('/webinar','Ver webinar gratuito')}${link('/guias/automatizar-procesos','Guía de automatización')}</div>
      ${offer('reuniones')}
    </div>
  </div>`
}

function dataTable(rows,focus,label) {
  const cells = (r, tag) => r.map(cell=>`<${tag}${tag==='th'?' scope="col"':''}>${cell}</${tag}>`).join('')
  return `<table class="ac-table" aria-label="${label}"><thead><tr>${cells(rows[0],'th')}</tr></thead>
    <tbody>${rows.slice(1).map((r,i)=>`<tr class="${focus.includes(i+1)?'ac-highlight':''}">${cells(r,'td')}</tr>`).join('')}</tbody></table>`
}

function preview(l) {
  return `<section aria-label="Lección breve paso a paso" class="ac-preview" data-lesson="${l.id}">
    <div class="ac-pane-head"><span>Lección de muestra</span><span>Datos ficticios</span></div>
    <div class="ac-sample" role="group" aria-label="Resultado del ejercicio de ${l.subject}">${dataTable(l.rows,l.focus,l.subject)}</div>
    <div class="ac-chapters" aria-live="polite" aria-atomic="true">
      ${l.steps.map(([title,txt],i)=>`<div data-chapter>
        <h2><span>0${i+1}</span> ${title}</h2>
        <p>${txt}</p>
      </div>`).join('')}
    </div>
    <div class="ac-controls" data-controls hidden>
      <button type="button" data-prev aria-label="Paso anterior">${arrow}</button>
      <span data-index>Paso 1 de 3</span>
      <button type="button" data-next>Siguiente ${arrow}</button>
      <a href="#practica" data-finish hidden>Practicar ${arrow}</a>
    </div>
  </section>`
}

function resource(title,body,action,label,source,isCode=false) {
  const tag = isCode ? 'pre':'p'
  const src = source ? `<a class="ac-source" href="${source[0]}">${source[1]}</a>`:''
  return `<div class="ac-resource">
    <h3>${title}</h3>
    <${tag} data-text>${escape(body)}</${tag}>
    <p class="ac-small">${action}</p>
    <div class="ac-resource-actions"><button type="button" data-copy hidden>${copy} ${label}</button>${src}</div>
    <div class="ac-status" role="status"></div>
  </div>`
}

function lesson(l) {
  const next = lessons.find(x=>x.id===l.following)
  const tool = lessonTools[l.id]
  return `<div class="academia ac-lesson">
    <div class="ac-wrap">
      <a href="/cursos" class="ac-back">${arrow} Todos los minicursos</a>
      <div class="ac-lesson-intro">
        <div>
          <p class="ac-eye">${l.subject} · ${l.skill} · 15 min</p>
          <h1>${l.heading}</h1>
          <p class="ac-lead">${l.intro}</p>
          <p class="ac-byline">Lección de muestra · Andrés Barriga</p>
          <div class="ac-actions">${link('#practica','Probar ejercicio','ac-primary')}<a class="ac-text" href="#opciones">Opciones de acceso</a></div>
        </div>
        ${preview(l)}
      </div>
      <section class="ac-practice" id="practica">
        <p class="ac-eye">Práctica de la lección</p>
        <h2>${l.question}</h2>
        <div class="ac-quiz" data-answer="${l.correct}" hidden>
          ${l.answers.map(answer=>`<button type="button" aria-pressed="false">${answer}</button>`).join('')}
          <p role="status" aria-live="polite"></p>
        </div>
        <details class="ac-answer"><summary>Ver la solución razonada</summary><p data-correct>${l.done}</p><p data-hint hidden>${l.hint}</p></details>
      </section>
      <section class="ac-resources">
        <div><p class="ac-eye">Material de la clase</p><h2>Repite el ejercicio <em>por tu cuenta.</em></h2></div>
        ${resource('La instrucción para tu asistente de IA',l.prompt,'Prueba primero con estos datos ficticios. Revisa la respuesta antes de utilizarla en el trabajo.','Copiar instrucción')}
        ${resource(tool.title,tool.snippet,tool.action,tool.label,tool.source,true)}
      </section>
      <div class="ac-navline"><p>¿Quieres aplicar lo aprendido?</p>${link(l.challenge,'Probar el reto')}${link('/servicios/mentorias','Buscar mentoría')}</div>
      ${offer(l.id)}
      <section class="ac-more">
        ${diagram(next.id)}
        <div><p class="ac-eye">Siguiente minicurso · 15 min</p><h2>${next.name}</h2>
        <p>${l.reason}</p>${link('/cursos/'+next.id,'Explorar la siguiente lección')}</div>
      </section>
    </div>
  </div>`
}

function webinar() {
  return `<div class="academia ac-webinar">
    <div class="ac-wrap">
      <div class="ac-web-hero">
        <div>
          <p class="ac-eye">Webinar gratuito · 30 min</p>
          <h1>¿Puedo confiar en <em>este informe?</em></h1>
          <p class="ac-lead">Aprende con Andrés Barriga a usar IA y Excel para encontrar registros repetidos, revisar importes y explicar tus decisiones.</p>
          <div class="ac-actions">${link('#practica','Probar el ejercicio','ac-primary')}<a class="ac-text" href="#sesion">Ver la sesión</a></div>
        </div>
        <div class="ac-web-visual">
          ${diagram('excel')}
          <div class="ac-web-caption"><b>Sesión en línea</b><span>Fecha por confirmar</span></div>
        </div>
      </div>
      <section class="ac-lab" id="practica">
        <div>
          <p class="ac-eye">Ejercicio abierto · Datos ficticios</p>
          <h2>¿Qué dos filas <em>revisarías?</em></h2>
          <p>El informe espera un solo pago por pedido. Compara los códigos y los importes de las cuatro filas.</p>
          <details class="ac-answer"><summary>Ver explicación</summary><p>El pedido P12 aparece en las filas 1 y 3 con importes distintos. Conserva ambas y contrástalas con el comprobante para identificar el importe correcto.</p></details>
        </div>
        <div class="ac-web-table">
          <p data-pick hidden>Selecciona dos filas y comprueba tu decisión.</p>
          ${dataTable([['Fila','Pedido','Importe'],['1','P12','USD 45'],['2','P16','USD 52'],['3','P12','USD 48'],['4','P20','USD 45']],[],'Pagos por pedido')}
          <div data-check hidden><button type="button" class="ac-primary">Comprobar selección ${arrow}</button><p role="status"></p></div>
        </div>
      </section>
      <section id="sesion" class="ac-session">
        <div><p class="ac-eye">Próxima sesión · Piloto</p>
          <h2>Media hora de <em>práctica en vivo</em></h2>
          <p>La próxima fecha está por confirmar. Puedes revisar el formulario de interés en modo de prueba.</p>
          ${link('/contacto?motivo=webinar','Consultar el webinar','ac-primary')}
        </div>
        <ol><li><span>00–05 min</span><div><b>Define una regla</b><p>¿Qué identifica una fila y cuándo podría repetirse legítimamente?</p></div></li>
        <li><span>05–20 min</span><div><b>Prueba la fórmula</b><p>Convierte tu regla en una instrucción para IA y revisa su respuesta en una copia de Excel.</p></div></li>
        <li><span>20–30 min</span><div><b>Valida el informe</b><p>Contrasta los casos dudosos y prepara una recomendación para tu equipo.</p></div></li></ol>
      </section>
      <div class="ac-next-steps">
        <div><h2>Quiero practicar más</h2><p>Prueba la fórmula del ejercicio en tu propia hoja.</p>${link('/cursos/excel','Abrir minicurso de Excel')}</div>
        <div><h2>Quiero llevarlo a mi área</h2><p>Estima cuánto tiempo podría recuperar tu equipo.</p>${link('/reto?ruta=equipo&amp;area=operaciones#simulador','Abrir simulador')}${link('/casos/eureka','Ver el caso Eureka')}${link('/ai-champions','Formar AI Champions')}</div>
      </div>
    </div>
  </div>`
}

export const academia = [
  {
    path:'/cursos',
    title:'Minicursos de IA aplicada, Excel y Apps Script',
    description:'Prueba lecciones prácticas de 15 minutos con Andrés Barriga. Organiza reuniones, revisa duplicados en Excel o calcula el avance de tu equipo.',
    body:catalog(),
  },
  ...lessons.map(l=>({
    path:'/cursos/'+l.id,
    title:l.title,
    description:l.description,
    type:'Course',
    courseName:l.name,
    body:lesson(l),
  })),
  {
    path:'/webinar',
    title:'Webinar gratuito de IA y Excel para revisar informes',
    description:'Prueba el ejercicio del webinar de Andrés Barriga. Encuentra pedidos repetidos y comprueba los importes con un ejemplo de IA y Excel. Fecha por confirmar.',
    body:webinar(),
  },
]
