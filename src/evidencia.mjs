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
export const empresas={
 path:'/casos/empresas',title:'Casos de consultoría y capacitación en IA en Ecuador | Andrés Barriga',heading:'IA aplicada en empresas de Ecuador',
 description:'Qué hicieron los equipos de BioMar, La Chilenita, Expoplaza, Metroexpress, Nowsa y Alimentos SanMateo con Andrés Barriga. Actividades, resultados y fuentes.',img:'biomar',
 body:`<article class="ab-wrap archivo"><header><p class="folio">Andrés Barriga / Consultoría y formación</p><h1>IA aplicada en empresas de Ecuador</h1>
 <p>Experiencias documentadas por Andrés y sus equipos. Las cifras proceden de sus registros profesionales y carecen de auditoría externa publicada.</p>
 <nav aria-label="Casos por organización">${fichas.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}<a href="/casos/eureka">Eureka · UEES</a></nav></header>
 ${fichas.map(([id,n,fecha,q,a,out,fuente,url,cta],i)=>`<section id="${id}"><div><span class="folio">0${i+1} / ${fecha}</span><h2>${n}</h2>${['biomar','expoplaza'].includes(id)?photo(id,casos.find(c=>c.id===id).alt):''}</div><div><h3>${q}</h3><p>${a}</p><p>${out}</p>${id==='biomar'?demoExcel:''}<small>Fuente · ${fuente}</small>${link(url,cta)}</div></section>`).join('')}</article>${related(['/casos/eureka','/datos','/servicios','/contacto'])}`
}
export const atlas = `<section class="atlas" aria-labelledby="ab-title">
 <div class="ab-wrap atlas-grid">
 <div class="identidad">
 <div class="folio"><i></i> Consultoría y formación en IA · Ecuador</div>
 <div class="firma"><h1 id="ab-title">Andrés<br> Barriga<span>.</span></h1>
 <a class="retrato" href="/media/andres.mp4" data-video="andres" aria-label="Escuchar a Andrés Barriga, 8 segundos"><img src="/media/retrato-sm.webp" alt=""><span>${ico('play',15)}</span></a></div>
 <p>Enseño a tu equipo a automatizar tareas con IA y medir cuánto tiempo recupera.</p>
 </div>
 <div class="orbe">
 <div class="esfera">
 <canvas width="680" height="680" aria-hidden="true"></canvas>
 ${casos.map(({id,name,path},i)=>`<a class="satelite s-${id}" data-org="${i}" href="${path}" aria-label="Ver experiencia con ${name}"><img src="/media/logo-${id}.webp" alt="${name}"></a>`).join('')}
 </div>
 <div class="geo-tools"><span class="geo-hint">Elige un logo</span><button hidden type="button" data-reset>Volver a Ecuador ${ico('back',16)}</button></div>
 </div>
 <div class="prueba"><div class="case-line"><span class="folio">Experiencias</span><span data-position></span>
 <div class="turn" hidden><button aria-label="Caso anterior" data-step="-1">${ico('back',18)}</button><button aria-label="Caso siguiente" data-step="1">${ico('arrow',18)}</button></div></div>
 <div aria-live="polite" aria-atomic="true" class="resultados">${casos.map(({id,name,dato,brief,image,alt,path},i)=>`<a href="${path}" class="resultado">${image?photo(image,alt,'',!i):'<span class="logo-case"><img src="/media/logo-chilenita.webp" alt=""></span>'}<span><small>${name}</small><strong>${dato}</strong><span>${brief}</span></span>${ico('go',24)}</a>`).join('')}</div></div>
 </div>
 </section>`
export const prensa=`<section id="prensa" class="ab-wrap gaceta" aria-label="Prensa y publicaciones"><div class="case-line"><h2 class="folio">Prensa y publicaciones</h2><span class="rule"></span>${link('/datos','Ver fuentes','text-link','go')}</div>
 <div class="titulares">${medios.map(([medio,tipo,titular,url],i)=>`<a href="${url}" data-reveal style="--i:${i}" rel="external"><strong>${medio}</strong><span>${tipo} ${ico('go',15)}</span><p>${titular}</p></a>`).join('')}</div></section>`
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
 ['Informes manuales','BioMar · Asesoría y formación','La hoja de práctica mezclaba formatos de horas y estados de tareas. La consigna fue unificar los estados y usar una macro para graficar las horas por área.','/casos/empresas#biomar','Ver ejemplo','/servicios/asesoria','Pedir asesoría'],
 ['Correos y certificados','Eureka · Aceleración','Educación Continua preparaba documentos de cursos a mano. El equipo creó una herramienta para generar correos y certificados con supervisión. Fue una de las seis soluciones del ciclo.','/casos/eureka','Ver resultados','/servicios/aceleracion','Explorar aceleración'],
 ['Gestión de flotas','Metroexpress · Consultoría','El equipo necesitaba controlar los buses. En un sprint dirigido por Andrés desarrolló un sistema con módulos de inventario y análisis predictivo.','/casos/empresas#metroexpress','Ver desarrollo','/servicios/asesoria','Evaluar mi proyecto'],
 ['Liderazgo interno','Alimentos SanMateo · Formación','Para identificar quién podía guiar a sus compañeros, el programa reconoció a más de cinco personas que crearon al menos dos soluciones cada una.','/casos/empresas#sanmateo','Ver el criterio','/ai-champions','Formar AI Champions']
]
export const taller=`<section class="ab-wrap mesa" id="casos"><div><span class="folio">Casos de trabajo</span><h2>¿Qué necesitas resolver?</h2>${link('/casos/empresas','Todos los casos','text-link','go')}</div><div>${soluciones.map(([q,org,txt,href,label,url,cta],i)=>`<details name="caso" ${!i?'open':''}><summary><small>0${i+1}</small>${q}<span aria-hidden="true">+</span></summary><div><b>${org}</b><p>${txt}</p><div class="ab-inline">${link(href,label)}${link(url,cta,'text-link','go')}</div></div></details>`).join('')}</div></section>`
const voces=[
 ['jose','José','0:11','El profesor nos daba un problema de compañías reales y nosotros utilizamos IA para resolverlo.'],
 ['anthony','Anthony','0:11','Lo que estamos haciendo es trabajar en un robot para que suba notas automáticamente.'],
 ['jinkun','Jinkun','0:07','El profe nos daba un problema y nosotros, usando la inteligencia artificial, buscamos la mejor manera de resolverlo.']
]
export const testimonios=`<section class="ab-wrap voces" id="testimonio"><div class="separador"><h2>En sus palabras</h2><span></span>${link('/servicios/mentorias','Ver mentorías')}</div>
 <div class="pelicula">${voces.map(([key,name,dur,cita])=>`<figure><a href="/media/${key}.mp4" data-video="${key}" aria-label="Escuchar a ${name}"><img src="/media/${key}.webp" alt="" loading="lazy"><span>${ico('play',20)}</span><b>${name}</b><small>${dur}</small></a><blockquote>«${cita}»</blockquote></figure>`).join('')}</div>${voces.map(([key])=>video(key)).join('')}</section>`

