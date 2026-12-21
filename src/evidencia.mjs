import {ico, link, photo, video, related} from './ui.mjs'

export const fuentes = {
 universo:'https://www.eluniverso.com/noticias/ecuador/universitarios-crean-asistentes-de-ia-en-evento-que-obtiene-record-guinness-nota/',
 ondata:'https://www.ondata.com.ec/uees-record-taller-ia/',
 republica:'https://www.larepublica.ec/blog/2026/05/20/uees-rompio-record-de-guinness-world-records-con-el-taller-de-creacion-de-un-asistente-de-inteligencia-artificial-mas-grande-del-mundo/',
 guinness:'https://www.guinnessworldrecords.com/world-records/781376-largest-ai-assistant-creation-workshop',
 columna:'https://puntodevista.uees.edu.ec/el-record-guinness-fue-solo-el-comienzo-las-capacidades-de-ia-que-ecuador-necesita',
 uees:'https://uees.edu.ec/se-analizaron-los-desafios-del-emprendimiento-en-ecuador-a-partir-de-resultados-de-gem-ecuador-2025/',
 gem:'https://uees.edu.ec/wp-content/uploads/2026/05/GEM-2025.pdf#page=2'
}
export const medios = [
 ['El Universo','Cobertura','Cómo fue el taller de asistentes de IA en la UEES',fuentes.universo],
 ['La República','Cobertura','El récord universitario que reunió a 495 personas',fuentes.republica],
 ['Punto de Vista','Artículo de Andrés','Qué aprendimos al crear un asistente para WhatsApp',fuentes.columna],
 ['UEES','Investigación','Andrés Barriga y Priscila Molina presentan el GEM Ecuador',fuentes.uees],
 ['Ondata','Cobertura','La experiencia de construir un asistente en una jornada',fuentes.ondata]
]
export const casos = [
 {id:'uees',name:'Eureka · UEES',dato:'1.525 h al año',brief:'Capacidad liberada estimada para el primer ciclo de Quick Wins.',image:'cierre',alt:'Equipo de Quick Wins en el cierre del primer ciclo',path:'/casos/eureka'},
 {id:'biomar',name:'BioMar',dato:'9 horas de formación',brief:'Jefaturas y coordinadores practicaron cómo automatizar informes.',image:'biomar',alt:'Andrés y participantes de BioMar',path:'/casos/empresas#biomar'},
 {id:'chilenita',name:'La Chilenita',dato:'17 soluciones internas',brief:'Bots y automatizaciones para las tareas del equipo de gerencia y jefaturas.',path:'/casos/empresas#chilenita'},
 {id:'expoplaza',name:'Expoplaza',dato:'IA en el trabajo diario',brief:'Taller presencial para aplicar IA a tareas del equipo en marzo de 2026.',image:'expoplaza',alt:'Andrés en la capacitación de Expoplaza',path:'/casos/empresas#expoplaza'}
]
export const fichas = [
 ['biomar','BioMar','2025–2026','¿Cómo convertir una hoja desordenada en un informe?','Andrés asesoró a gerencias en estrategia de IA e impartió nueve horas de formación para jefes y coordinadores. La práctica de seguimiento de equipos pedía unificar categorías y formatos de horas antes de crear gráficos.','El ejercicio pedía programar una macro de Excel que calculara el promedio de horas por área y generara un gráfico con un botón. Esta es una actividad de formación. No se ha publicado una medición del tiempo ahorrado.','CV de Andrés Barriga, 2026. Taller de jefaturas del 18 de diciembre de 2025 y guías de limpieza de datos y macros de BioMar.','/cursos/excel','Practicar con Excel'],
 ['chilenita','La Chilenita','2025–2026','¿Cómo pasar de un taller a herramientas de uso interno?','Andrés lideró el programa para gerencias y jefaturas. El equipo implementó 17 soluciones internas, entre bots y automatizaciones.','El CV reporta reducciones de tiempo del 30 al 60 % en las tareas intervenidas. No detalla el tiempo inicial de cada proceso ni permite extrapolar esa cifra a toda la empresa.','CV de Andrés Barriga, 2026, apartado de consultoría y programas de aceleración.','/servicios/aceleracion','Diseñar un piloto'],
 ['expoplaza','Expoplaza','Marzo de 2026','¿Cómo iniciar a un equipo en IA aplicada?','Andrés facilitó una capacitación presencial sobre el uso práctico de IA. La fotografía de la sesión documenta el trabajo con el equipo.','La evidencia corresponde a una capacitación. El registro disponible no incluye una medición posterior de ahorro de tiempo.','Registro fotográfico de Expoplaza de marzo de 2026 y CV de Andrés Barriga.','/servicios/capacitacion','Ver talleres para equipos'],
 ['metroexpress','Metroexpress','2026','¿Cómo reunir información para gestionar una flota?','En el sprint de IA dirigido por Andrés, el equipo desarrolló un sistema de gestión de buses.','El sistema incluye módulos de inventario y análisis predictivo. El informe profesional describe el desarrollo sin cuantificar el ahorro operativo.','CV de Andrés Barriga, 2026, apartado de consultoría y programas de aceleración.','/servicios/asesoria','Priorizar un proyecto'],
 ['nowsa','Nowsa','2026','¿Cómo vincular una capacitación con un proyecto?','Andrés dirigió y facilitó el programa de IA para 16 colaboradores.','El equipo desarrolló dos soluciones aplicadas. La cifra corresponde a desarrollos y no acredita su uso en producción.','CV de Andrés Barriga, 2026, apartado de consultoría y programas de aceleración.','/servicios/mentorias','Explorar mentorías'],
 ['sanmateo','Alimentos SanMateo','2026','¿Cómo identificar a quienes pueden liderar la adopción de IA?','En el programa dirigido por Andrés, el criterio para reconocer a un AI Champion fue crear al menos dos soluciones.','Más de cinco colaboradores recibieron el reconocimiento interno.','CV de Andrés Barriga, 2026, apartado de consultoría y programas de aceleración.','/ai-champions','Conocer el método']
]
const demoExcel=`<div class="informe"><span class="folio">Ejemplo con datos ficticios</span>
 <table><caption>Horas registradas en dos turnos</caption><thead><tr><th>Área</th><th>Turno A</th><th>Turno B</th></tr></thead>
 <tbody><tr><th>Ventas</th><td>4 h</td><td>6 h</td></tr><tr><th>Operaciones</th><td>6 h</td><td>8 h</td></tr></tbody></table>
 <details><summary>Ver promedio por área ${ico('down',18)}</summary>
 <div class="promedios"><span>Ventas</span><span style="--barra:62.5%">5 h</span><span>Operaciones</span><span style="--barra:87.5%">7 h</span></div>
 <small>La macro suma las horas de cada área y las divide entre el número de registros. Así puedes comparar los turnos sin rehacer la gráfica.</small></details></div>`
const destacados={
 biomar:['9 horas','Las jefaturas practicaron cómo limpiar una tabla y graficar horas por área.'],
 chilenita:['17 soluciones','Gerencias y jefaturas incorporaron bots y automatizaciones a sus tareas.'],
 expoplaza:['Taller presencial','El equipo exploró cómo aplicar IA en el trabajo cotidiano.'],
 metroexpress:['Gestión de flota','El equipo desarrolló un sistema para gestionar buses, desde inventario hasta análisis predictivo.'],
 nowsa:['16 personas','Dos soluciones aplicadas surgieron del programa de formación.'],
 sanmateo:['Más de 5 líderes','Cada AI Champion reconocido creó al menos dos soluciones.']
}
function empresaVisual(id,n){
 const caso=casos.find(c=>c.id===id)
 const arte={
  metroexpress:'<svg viewBox="0 0 340 180" aria-hidden="true"><path stroke="#777" stroke-width="2" fill="none" stroke-dasharray="6 6" d="M28 129H100Q123 129 123 96V68Q123 43 147 43H310"/><g fill="white"><circle cx="28" cy="129" r="7"/><circle cx="310" cy="43" r="7"/><circle cx="123" cy="85" r="6"/></g><g class="bus"><rect x="0" y="-13" width="50" height="24" rx="5" fill="white"/><path d="M4-9h42v9H4z"/><circle cx="10" cy="12" r="5" stroke="#fff"/><circle cx="40" cy="12" r="5" stroke="#fff"/></g></svg>',
  nowsa:`<div class="equipo-dot">${Array.from({length:16},(_,i)=>`<i style="--t:${i}"></i>`).join('')}</div><b>→ 2</b>`,
  sanmateo:`<div class="red"><b>5+</b>${Array.from({length:5},(_,i)=>`<i style="--t:${i}"></i>`).join('')}</div>`
 }
 return `<div class="caso-arte ${id}">${caso?.image?photo(caso.image,caso.alt):''}${caso?`<img class="flotante" src="/media/logo-${id}.webp" alt="${n}">`:`<div class="esquema" aria-hidden="true">${arte[id]}</div><b class="flotante rotulo" aria-hidden="true">${n}</b><span>Ilustración del caso</span>`}</div>`
}
export const empresas={
 path:'/casos/empresas',title:'Casos de consultoría y capacitación en IA en Ecuador | Andrés Barriga',heading:'IA aplicada en empresas de Ecuador',
 description:'Qué hicieron los equipos de BioMar, La Chilenita, Expoplaza, Metroexpress, Nowsa y Alimentos SanMateo con Andrés Barriga. Actividades, resultados y fuentes.',img:'biomar',
 body:`<article class="ab-wrap archivo"><header><p class="folio">Andrés Barriga / Trabajo con equipos</p><h1>Seis casos de IA en Ecuador</h1>
 <p>Registro profesional de Andrés y sus equipos. Cifras sin auditoría externa publicada.</p>
 <nav aria-label="Casos por organización">${fichas.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}<a href="/casos/eureka">Eureka · UEES</a></nav></header>
 ${fichas.map(([id,n,fecha,q,a,out,fuente,url,cta],i)=>`<section id="${id}">
 ${empresaVisual(id,n)}
 <div><span class="folio">0${i+1} / ${fecha}</span><h2>${n}</h2>
 <strong class="cifra">${destacados[id][0]}</strong><p>${destacados[id][1]}</p>
 <details class="nota-caso"><summary>Proceso y fuente</summary><h3>${q}</h3><p>${a}</p><p>${out}</p><small>Fuente · ${fuente}</small></details>
 ${id==='biomar'?demoExcel:''}
 <div class="ab-inline"><button class="launch" hidden data-lab="empresa" data-client="${id}">Probar el flujo ${ico('go',16)}</button>${link(url,cta)}</div></div></section>`).join('')}</article>${related(['/casos/eureka','/datos','/servicios','/contacto'])}`
}
const lugares=[
 ['Samborondón · Campus UEES','https://uees.edu.ec/admisiones/'],
 ['Durán · Vía Durán–Tambo','https://www.biomar.com/es-ec/sobre-nosotros/nuestras-operaciones'],
 ['Guayaquil · Ciudad de origen','https://lachilenita.ec/quienes-somos/'],
 ['Guayaquil · Av. de las Américas','https://www.expoplaza.ec/contactanos/']
]
const mision=(id,label)=>`<button hidden class="launch" data-lab="${id}"><span>${label}</span>${ico('go',17)}</button>`
const arrows=(id,label)=>`<div class="turn" hidden data-arrows="${id}"><button type="button" aria-label="${label} anterior" data-dir="-1">${ico('back',18)}</button><button type="button" aria-label="${label} siguiente" data-dir="1">${ico('arrow',18)}</button></div>`
export const atlas = `<section class="atlas" aria-labelledby="ab-title">
 <div class="ab-wrap atlas-grid">
 <div class="identidad">
 <img src="/media/andres-grande.webp" class="principal-foto" alt="Andrés Barriga, consultor y docente de IA" fetchpriority="high">
 <div class="firma"><span class="folio">Consultoría y formación en IA · Ecuador</span>
 <h1 id="ab-title">Andrés<br> Barriga</h1>
 <a class="escuchar" href="/media/andres.mp4" data-video="andres"><span>${ico('play',18)}</span> Escuchar a Andrés <small>0:08</small></a></div>
 </div>
 <div class="orbe">
 <div class="map-head"><h2>IA en Guayas</h2><div class="vistas" hidden><button data-mapa="local" aria-pressed="true">Guayas</button><button data-mapa="global" aria-pressed="false">Mundo</button></div></div>
 <div class="esfera">
 <canvas width="680" height="680" aria-hidden="true" class="global" hidden></canvas>
 <canvas width="1000" height="830" aria-hidden="true" class="local"></canvas>
 ${casos.map(({id,name,path},i)=>`<a class="satelite s-${id}" data-org="${i}" href="${path}" aria-label="Ver experiencia con ${name}"><img src="/media/logo-${id}.webp" alt="${name}"></a>`).join('')}
 </div>
 <div class="map-tools" hidden><span data-bearing>000°</span><button data-yaw="-1" aria-label="Girar a la izquierda">↶</button><button data-spin>Girar</button><button data-yaw="1" aria-label="Girar a la derecha">↷</button></div>
 <div class="geo-tools" hidden><span class="geo-hint">Elige un logo</span><button hidden type="button" data-reset>Volver a Ecuador ${ico('back',16)}</button></div>
 </div>
 <div class="prueba"><div class="case-line"><span class="folio">Casos de trabajo</span><span data-position></span>
 <div class="turn" hidden><button aria-label="Caso anterior" data-step="-1">${ico('back',18)}</button><button aria-label="Caso siguiente" data-step="1">${ico('arrow',18)}</button></div></div>
 <div aria-live="polite" aria-atomic="true" class="resultados">${casos.map(({id,name,dato,brief,image,alt,path},i)=>`<a href="${path}" class="resultado">${image?photo(image,alt,'',!i):'<span class="logo-case"><img src="/media/logo-chilenita.webp" alt=""></span>'}<span><small>${name}</small><strong>${dato}</strong><span>${brief}</span></span>${ico('go',24)}</a>`).join('')}</div></div>
 <div class="pie-mapa"><div><span class="zona">${lugares.map(([name,url])=>`<a href="${url}" rel="external">${name} ↗</a>`).join('')}</span>
 <details><summary>Zonas aproximadas</summary>Las referencias señalan el campus, la zona de operación o el origen de la organización. No identifican el lugar de cada taller. Alturas ilustrativas. <a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://openmaptiles.org/">OpenMapTiles</a>.</details><small class="fuente-cartografia">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></small></div>${mision('empresa','Abrir taller')}</div>
 </div>
 </section>`
export const prensa=`<section id="prensa" class="ab-wrap gaceta" aria-label="Prensa y publicaciones">
 <div class="separador"><h2>En prensa</h2><span></span>${link('/datos','Ver fuentes','text-link','go')}${arrows('press','Artículo')}</div>
 <div class="titulares">${medios.map(([medio,tipo,titular,url],i)=>`<article>
 <div class="cabecera"><strong>${medio}</strong><small>0${i+1}</small></div>
 ${photo(['escenario','guinness','taller','gem','escenario'][i],'')}
 <span>${tipo}</span><h3>${titular}</h3>
 <details><summary>Leer síntesis</summary><p>${['La UEES reunió a estudiantes para construir asistentes durante el taller Beyond Limits.','Guinness reconoció a la UEES por un taller con 495 participantes.','Andrés cuenta cómo guio con Juan Simón Isidro la creación de un asistente para un negocio de camisetas.','Los investigadores expusieron los resultados del informe GEM Ecuador 2025.','La nota describe el trabajo práctico de los participantes del encuentro universitario.'][i]}</p>${i===3?mision('publicacion','Practicar con el GEM'):mision('prensa','Comprobar los hechos')}</details>
 <a href="${url}" rel="external">Ir a la publicación ${ico('go',16)}</a></article>`).join('')}</div>
 <div class="acciones">${mision('prensa','Verificar una noticia')}${mision('publicacion','Explorar el informe')}</div></section>`
const hitos=[
 ['2024','Misión Ecuador','Con 100 emprendedores de la Amazonía ecuatoriana trabajé en cómo combinar inteligencia artificial y diseño centrado en las personas.','amazonia','Grupo de participantes de Misión Ecuador','/andres-barriga','Mi trayectoria'],
 ['2025','Mentorías de IA','Durante tres meses, estudiantes de distintas carreras aprendieron a identificar tareas repetitivas y desarrollar automatizaciones para otras áreas.','equipo','Mentoría en equipo en la UEES','/servicios/mentorias','Cómo son las mentorías'],
 ['Abril de 2026','GEM Ecuador','Se publicó el informe 2025 del que soy coautor. Después presenté sus resultados sobre emprendimiento en ESPOL y en la UEES.','gem','Presentación del GEM Ecuador en ESPOL',fuentes.gem,'Abrir informe PDF'],
 ['20 de mayo de 2026','495 participantes','Juan Simón Isidro y yo guiamos la creación de un asistente de WhatsApp. El taller le dio a la UEES un récord Guinness.','guinness','Andrés con el reconocimiento del taller Beyond Limits de la UEES',fuentes.guinness,'Ver récord de la UEES']
]
export const trayectoria=`<section id="trayectoria" class="cronica"><div class="ab-wrap"><div class="separador"><h2>Hitos</h2><span></span>${link('/andres-barriga','Ver trayectoria','text-link','go')}</div>
 <div class="historia"><div class="negativos" aria-hidden="true">${hitos.map((h,i)=>photo(h[3],'',i===0?'actual':'')).join('')}</div>
 <ol>${hitos.map(([fecha,titulo,desc,img,alt,url,cta])=>`<li><span class="folio">${fecha}</span>${photo(img,alt)}<h3>${titulo}</h3><p>${desc}</p>${link(url,cta,'text-link','go')}</li>`).join('')}</ol></div></div>${video()}</section>`
const soluciones=[
 ['Informes manuales','BioMar · Asesoría y formación','El equipo unificó los estados de las tareas y practicó cómo graficar horas por área con una macro.','/casos/empresas#biomar','Ver ejemplo','/servicios/asesoria','Pedir asesoría'],
 ['Correos y certificados','Eureka · Aceleración','El equipo creó una herramienta para preparar correos y certificados. Una persona revisa cada envío.','/casos/eureka','Ver resultados','/servicios/aceleracion','Explorar aceleración'],
 ['Gestión de flotas','Metroexpress · Consultoría','El equipo desarrolló con Andrés un sistema para registrar los buses y anticipar necesidades de la flota.','/casos/empresas#metroexpress','Ver desarrollo','/servicios/asesoria','Evaluar mi proyecto'],
 ['Liderazgo interno','Alimentos SanMateo · Formación','Más de cinco personas crearon al menos dos soluciones cada una y recibieron reconocimiento como líderes internos.','/casos/empresas#sanmateo','Ver el criterio','/ai-champions','Formar AI Champions']
]
// Esquemas de los cuatro flujos, sin cifras atribuidas a clientes.
const diagramas=[
  '<path d="M8 15H83V85H8Z M8 32H83M8 49H83M8 66H83M34 16V85M60 16V85"/><path stroke-width="6" d="M182 82V58M201 82V21M220 82V43M239 82V10"/><path d="M170 84h80"/>',
  '<path d="M7 21H78V79H7ZM7 21L43 51L78 21M7 79L34 45M78 79L51 45 M177 12H243V82H177ZM191 28H229M191 39H215M191 51H211"/><circle cx="224" cy="63" r="10"/><path d="M220 73L217 92L224 86L231 92L228 73"/>',
  '<rect x="5" y="22" width="81" height="47" rx="7"/><path d="M6 48H85M24 22V48M45 22V48M66 22V48"/><circle cx="21" cy="72" r="7" fill="white"/><circle cx="69" cy="72" r="7" fill="white"/><path d="M173 78L194 43L219 56L242 18M173 14V85H251"/><circle cx="219" cy="56" r="5" fill="white"/>',
  '<circle cx="43" cy="32" r="18"/><path d="M11 85a32 32 0 0 1 64 0Z M176 51L215 22L244 50L215 81Z"/><g fill="white"><circle cx="176" cy="51" r="10"/><circle cx="215" cy="22" r="10"/><circle cx="244" cy="50" r="10"/><circle cx="215" cy="81" r="10"/></g>'
]
const plano=`<div class="mini-plano" aria-hidden="true">${diagramas.map(d=>`<svg viewBox="0 0 260 104" stroke="currentColor" stroke-width="2.7" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M104 51H150L140 41M150 51L140 61" stroke-dasharray="3 4"/><g>${d}</g><circle class="flujo" fill="currentColor" cx="104" cy="51" r="4"/></svg>`).join('')}</div>`
export const taller=`<section class="ab-wrap mesa" id="casos"><div><span class="folio">Casos de trabajo</span><h2>¿Qué necesitas resolver?</h2>${link('/casos/empresas','Todos los casos','text-link','go')}<div class="mini-actividad">${plano}${mision('uso','Detectar duplicados')}</div></div><div>${soluciones.map(([q,org,txt,href,label,url,cta],i)=>`<details name="caso" data-uso="${i}" ${!i?'open':''}><summary><small>0${i+1}</small>${q}<span aria-hidden="true">+</span></summary><div><b>${org}</b><p>${txt}</p><div class="ab-inline">${link(href,label)}${link(url,cta,'text-link','go')}</div></div></details>`).join('')}</div></section>`
const voces=[
 ['jose','José','0:11','El profesor nos daba un problema de compañías reales y nosotros utilizamos IA para resolverlo.'],
 ['anthony','Anthony','0:11','Lo que estamos haciendo es trabajar en un robot para que suba notas automáticamente.'],
 ['jinkun','Jinkun','0:07','El profe nos daba un problema y nosotros, usando la inteligencia artificial, buscamos la mejor manera de resolverlo.']
]
export const testimonios=`<section class="ab-wrap voces" id="testimonio"><div class="separador"><h2>En sus palabras</h2><span></span>${link('/servicios/mentorias','Ver mentorías')}</div>
 <div class="visor"><div class="pelicula">${voces.map(([key,name,dur,cita])=>`<figure><a href="/media/${key}.mp4" data-video="${key}" aria-label="Escuchar a ${name}"><img src="/media/${key}.webp" alt="" loading="lazy"><span>${ico('play',20)}</span><b>${name}</b><small>${dur}</small></a><blockquote>«${cita}»</blockquote></figure>`).join('')}</div><div class="vertical">${arrows('voices','Testimonio')}<span data-voice-counter></span>${mision('voz','Definir el reto')}</div></div>${voces.map(([key])=>video(key)).join('')}</section>`

