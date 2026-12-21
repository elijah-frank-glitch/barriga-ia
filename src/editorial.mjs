import {articulos,referencias} from './contenido.mjs'
import {photo,link,related,eyebrow,ico,video} from './ui.mjs'
const media={
 '/servicios/capacitacion':['expoplaza','Andrés facilitando una capacitación en Expoplaza'],
 '/servicios/aceleracion':['aceleracion','Taller del programa de aceleración en la UEES'],
 '/servicios/mentorias':['equipo','Andrés compartiendo ideas con el equipo durante una mentoría'],
 '/servicios/asesoria':['conferencia','Andrés presenta resultados de investigación en Ecuador'],
 '/casos/eureka':['cierre','Cierre del primer programa Quick Wins en Eureka'],
 '/ai-champions':['mentores','Mentores y colaboradores presentando soluciones en Eureka'],
 '/andres-barriga':['escenario','Andrés cofacilita el taller de asistentes de IA en la UEES'],
 '/guias/automatizar-procesos':['biomar','Sesión de consultoría en BioMar'],
 '/guias/calcular-retorno':['eureka','Presentación del programa de aceleración en Eureka']
}
const quiz=`<section class="ab-quiz" id="evidencia" aria-labelledby="quiz-q">${eyebrow('Reto de evidencia · +30 XP al terminar')}
<h2 id="quiz-q">¿Qué cifra presentarías como resultado del piloto?</h2><div class="bar-row"><strong>1.525 h/año</strong><span>Estimación según mediciones</span></div><div class="bar-chart"><div></div></div>
<div class="bar-row"><strong>3.905 h/año</strong><span>Potencial de expansión</span></div><div class="bar-chart future"><div></div></div>
<div class="quiz-options"><button type="button" class="pill outline">3.905 horas</button><button class="pill outline" type="button">1.525 horas</button></div>
<p class="quiz-feedback" role="status">Elige una cifra para preparar el resumen de gerencia.</p><div class="quiz-review" hidden><h3>¿Sumarías los dos escenarios?</h3><button type="button" class="pill outline">Sí, son independientes</button> <button type="button" class="pill outline">No, se superponen</button></div>
<div class="quiz-summary" hidden><p id="case-result">En ocho proyectos del primer ciclo de Quick Wins de Eureka se completaron seis soluciones. El equipo estimó una capacidad liberada de 1.525 horas anuales a partir de mediciones del piloto. Las 3.905 horas potenciales corresponden a un escenario de expansión.</p><button class="pill ink" data-copy="#case-result" type="button">Copiar resumen</button> ${link('/reto?ruta=equipo#simulador','Estimar mi caso','text-link')}</div></section>`
const sheet=`<div class="ab-sheet"><div><b>Pedido</b><b>Cantidad</b><b>Estado</b></div><div><span>P17</span><span>8</span><span>Revisar fecha</span></div><div><span>P17</span><span>8</span><span>Posible duplicado</span></div></div>`
function perfil(a){
 const slides=[['escenario','En el taller de asistentes'],['equipo','Mentoría en Eureka'],['gem','Presentación del GEM Ecuador']]
 return `<article class="ab-wrap autor" id="perfil">
 <header><div>${eyebrow('Consultor y docente · Ecuador')}<h1>Andrés Barriga Gonzaga</h1><p>Trabajo con equipos que quieren automatizar tareas y comprobar qué cambia.</p>
 <a class="pill ink" data-video="andres" href="/media/andres.mp4">${ico('play',16)} Escuchar mi historia</a></div>
 <div class="album">${slides.map(([img,alt],i)=>photo(img,alt,'foto-'+i,i===0)).join('')}<button type="button" hidden data-album>Otra foto ${ico('arrow',20)}</button></div></header>
 <div class="facetas">${a.steps.map((step,i)=>`<details name="perfil" ${i===0?'open':''}><summary>0${i+1} · ${step.title}</summary><p>${step.text}</p></details>`).join('')}</div>
 <div class="marca-hito"><strong>495</strong><div><h2>Un taller de asistentes</h2><p>Cofacilité Beyond Limits el 20 de mayo de 2026. La UEES obtuvo el récord Guinness por el número de participantes.</p><button class="launch" data-lab="prensa" hidden>Verificar la noticia ↗</button></div></div>
 <details class="ab-qa"><summary>Preguntas y fuentes</summary>${a.questions.map(o=>`<h3>${o.q}</h3><p>${o.a}</p>`).join('')}${referencias[a.path].map(s=>link(s.href,s.label,'text-link','go')).join('')}</details>
 ${video()}</article>${related(a.related)}`
}
export const editorial = articulos.map(a=>{
 const {path,steps,example,questions,related:urls}=a
 const isCase=path==='/casos/eureka',profile=path==='/andres-barriga'
 const sources=referencias[path]||[]
 if(profile)return {...a,img:'escenario',body:perfil(a)}
 const activity=path.includes('calcular')?'publicacion':path.includes('mentor')?'voz':isCase?'empresa':path.includes('capacitacion')?'prensa':'uso'
 return {...a,img:media[path][0],body:`<article class="ab-story" data-pagina="${path.split('/').pop()}">
 <header class="ab-wrap ab-lead"><div>${eyebrow(a.kicker)}<h1>${a.heading}</h1><p>${a.intro}</p>${link(a.cta.href,a.cta.label,'pill ink')}</div>
 <div class="ab-story-img">${photo(...media[path],'',true)}<button type="button" class="launch" data-lab="${activity}" hidden>Abrir práctica ${ico('go',17)}</button></div></header>
 <div class="ab-over"><section class="ab-wrap ab-numbers"><h2>${isCase?'Qué ocurrió en el piloto':profile?'Trayectoria':'Cómo llevarlo a la práctica'}</h2><div>${steps.map((item,i)=>`<details ${!i?'open':''}><summary><span class="ab-ordinal">0${i+1}</span>${item.title}</summary><p>${item.text}</p></details>`).join('')}</div></section></div>
 <div class="ab-wrap ab-study"><section>${eyebrow(isCase||profile?'En la UEES':'Ejemplo práctico')}<h2>${example.title}</h2><p>${example.text}</p>
 ${path.endsWith('automatizar-procesos')?sheet:''}
 ${isCase?quiz:''}${profile?photo('taller','Taller de creación de asistentes en Beyond Limits'):''}
 ${sources.length?`<div class="ab-sources"><h3>Fuentes</h3>${sources.map(s=>link(s.href,s.label,'text-link','go')).join('')}</div>`:''}
 </section><section class="ab-qa"><h2>Preguntas frecuentes</h2>${questions.map((q,i)=>`<details><summary>${q.q} ${ico('down',18)}</summary><p>${q.a}</p></details>`).join('')}
 ${link(a.cta.href,a.cta.label,'pill ink')}
 </section></div></article>${related(urls)}`}
})
export const contacto = {
 path:'/contacto', title:'Preparar una consulta | Andrés Barriga', description:'Describe una tarea, define qué quieres mejorar y prepara una consulta para el canal oficial de Andrés Barriga.',
 body:`<div class="ab-wrap contact-grid"><div>${eyebrow('Contacto')}<h1>Hablemos de<br><em>tu proyecto.</em></h1><p>¿Qué tarea te quita tiempo? Prepara un mensaje breve para que Andrés pueda entender qué necesitas y qué resultado esperas.</p><p class="ab-note">Este prototipo prepara el texto en tu navegador. Para enviarlo, cópialo y pégalo en el formulario del sitio oficial.</p>${link('https://andresbarriga.com/contacto.html','Ir directamente al sitio oficial','text-link','go')}</div>
 <div class="ab-form"><form id="consulta" autocomplete="off"><label for="motivo">Me interesa</label><select id="motivo">
 ${[['diagnostico','Evaluar un piloto para mi equipo'],['mentoria','Aprender a automatizar una tarea'],['asesoria','Revisar una decisión de estrategia'],['webinar','Recibir información del webinar'],['curso','Consultar sobre un curso'],['capacitacion','Organizar una capacitación'],['privacidad','Hacer una consulta sobre privacidad']].map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>
 <label for="need">¿Qué te gustaría conseguir?</label><textarea id="need" maxlength="600" rows="5" placeholder="Por ejemplo, reducir el tiempo que usamos para preparar los informes de ventas." aria-describedby="safety" required></textarea>
 <small id="safety">Evita datos confidenciales o personales. <a href="/privacidad">Cómo usamos tus datos</a></small><button class="pill ink" type="submit">Preparar mensaje ${ico('arrow',19)}</button></form>
 <section id="draft" hidden><h2 tabindex="-1">Revisa tu consulta</h2><p id="draft-text"></p><button type="button" class="pill ink" data-copy="#draft-text">Copiar mensaje</button><a href="https://andresbarriga.com/contacto.html" class="text-link" target="_blank" rel="noopener noreferrer">Abrir formulario oficial ${ico('go',17)}</a><button id="edit" type="button">Editar mensaje</button></section></div></div>`
}
export const privacy={path:'/privacidad',title:'Privacidad y datos | Andrés Barriga',description:'Datos de la experiencia de prueba y controles del navegador.',body:`<article class="ab-wrap ab-privacy">${eyebrow('Prototipo · Hackathon Mentorías')}<h1>Privacidad y datos</h1>
<h2>Lo que ocurre en tu navegador</h2><p>Los ejercicios usan ejemplos ficticios. El simulador calcula los resultados en tu dispositivo. El paso del reto en curso se conserva en la sesión de esta pestaña. Los puntos y niveles de la Ruta AI Champion se guardan en el almacenamiento local de este navegador para que puedas continuar otro día; no salen de tu dispositivo ni se asocian a una cuenta. La compra simulada recuerda los pilotos seleccionados durante la sesión de esta pestaña. Puedes borrar el avance y la selección con este botón. Los archivos que descargues y el texto que copies quedan bajo tu control.</p><button id="clear-data" type="button" class="pill outline">Borrar avance local</button><p id="cleared" role="status"></p>
<h2>Consultas y ofertas</h2><p>El formulario prepara un borrador local. El sitio de demostración no procesa pagos, inscripciones ni envíos de correo. Si abres el sitio oficial para enviar el mensaje, se aplican allí sus condiciones. Evita incluir información sensible.</p>
<h2>Alojamiento</h2><p>Vercel sirve las páginas y puede procesar información técnica de las solicitudes, como la dirección IP y la ruta. Esta demo no instala publicidad, analítica comercial ni grabaciones de sesión. Las tipografías y los videos se sirven desde el mismo sitio.</p>
${link('https://vercel.com/legal/privacy-policy','Privacidad de Vercel','text-link','go')} ${link('/contacto?motivo=privacidad','Consultar sobre mis datos','text-link','go')}</article>`}
