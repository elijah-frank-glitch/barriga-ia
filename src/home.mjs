import {ico,photo,link,eyebrow,related} from './ui.mjs'
import {atlas,prensa,trayectoria,taller,testimonios} from './evidencia.mjs'
import {academia} from './academia.mjs'
export const stories = [
 ['mentorias','Quiero aprender a automatizar','Mentorías personalizadas','equipo','Conversación de mentoría en la UEES'],
 ['capacitacion','Quiero capacitar a mi equipo','Talleres y educación continua','expoplaza','Capacitación de IA en Expoplaza'],
 ['aceleracion','Quiero mejorar un proceso','Aceleración por áreas','eureka','Presentación de la ruta de aceleración en Eureka'],
 ['asesoria','Necesito elegir un proyecto','Asesoría estratégica','conferencia','Presentación del informe GEM en la ESPOL']
]
export const servicesList=`<div class="ab-list">${stories.map(([slug,need,name,img,alt],i)=>`<a href="/servicios/${slug}"><span class="ab-ordinal">0${i+1}</span>${photo(img,alt)}<div><h3>${need}</h3><span>${name}</span></div><span class="round-icon">${ico('go',24)}</span></a>`).join('')}</div>`
const tareas=[
 ['Resumir las notas de la reunión del lunes en una lista de tareas','ia','La IA extrae los acuerdos. Tú verificas responsables y fechas.'],
 ['Marcar las facturas repetidas en una hoja de 2.000 filas','formula','CONTAR.SI permite marcar los códigos que aparecen más de una vez.'],
 ['Decidir a qué proveedor se le paga primero','persona','Hay criterio y relaciones en juego: la decisión es tuya.'],
 ['Redactar el borrador del informe semanal','ia','La IA escribe el primer borrador; las cifras las pone tu hoja.'],
 ['Calcular el avance de cada proyecto según sus tareas','formula','La hoja calcula qué porcentaje de tareas está completo.'],
 ['Aprobar el presupuesto del piloto','persona','La IA puede preparar el análisis, pero aprobar le toca a alguien con responsabilidad.'],
 ['Clasificar 300 solicitudes de clientes por tema','ia','Con una buena instrucción, la IA clasifica en minutos y tú revisas una muestra.'],
 ['Sumar las horas recuperadas de cada mes','formula','Una suma en la hoja: exacta y fácil de auditar.']
]
const quien={ia:'La IA',formula:'Una fórmula',persona:'Una persona'}
const juego=`<section class="juego" data-juego aria-labelledby="juego-t">
 <div class="ab-wrap juego-grid">
 <div class="juego-head"><h2 id="juego-t" data-split>¿Quién hace esta tarea?</h2>
 <p>Clasifica ocho tareas de oficina. Al terminar, elige un minicurso para practicar.</p>
 <p class="juego-premio"><b>+30 XP</b> en tu ruta AI Champion.</p><div class="ab-inline"><a class="text-link" href="#catalogo">Ir a los cursos ${ico("down",18)}</a><button type="button" class="open-route" hidden data-abrir-ruta>Mi ruta</button></div><a class="text-link" href="/reto?ruta=aprender">Más retos ${ico("arrow",18)}</a></div>
 <div class="juego-mesa" data-mesa>
 <ol class="juego-lista">${tareas.map(([t,r,por])=>`<li data-r="${r}" data-por="${por}"><b>${t}</b><span>${quien[r]}. ${por}</span></li>`).join('')}</ol>
 </div></div>
</section>`

const temas={reuniones:['Reuniones','equipo'],excel:['Excel','taller'],proyectos:['Apps Script','mentores']}
const cursosVitrina=academia.filter(c=>c.type==='Course').map(c=>{
 const id=c.path.split('/').pop(), [tema,img]=temas[id]||['IA','taller']
 return [id,tema,c.courseName,img]
})
const vitrina=`<section class="vitrina" id="catalogo" aria-labelledby="vitrina-t">
 <div class="ab-wrap">
 <div class="vitrina-head"><h2 id="vitrina-t" data-split>Minicursos de IA</h2>
 <p>Elige una tarea y prueba una lección de 15 minutos gratis. Tu avance queda en este navegador.</p></div>
 <ul class="vitrina-lista">${cursosVitrina.map(([id,tema,titulo,img],i)=>`<li><a href="/cursos/${id}" data-hover-img="/media/${img}-sm.webp" data-cursor="Ver curso">
 <span class="v-n">${i+1}</span><span class="v-tema">${tema}</span><span class="v-titulo">${titulo}</span>
 <span class="v-avance" data-avance="${id}"><span class="v-barra"><i></i></span><small>Gratis: prueba la primera lección</small></span>${ico('arrow',26)}</a></li>`).join('')}</ul>
 <div class="vitrina-pie"><a class="pill ink" href="/cursos" data-magnet=".25" data-vitrina-cta><span>Ver el catálogo</span> ${ico('arrow',19)}</a><p data-vitrina-nota>Propuesta piloto de acceso por un mes.</p></div>
 </div>
</section>`
const intro=`<div class="intro" aria-hidden="true"><canvas></canvas><p class="intro-nombre">Andrés Barriga</p><p class="intro-cuenta"><span>0</span></p></div>`

export const home={
 path:'/',title:'Andrés Barriga | Consultoría y formación en IA en Ecuador',
 description:'Andrés Barriga enseña a automatizar tareas con IA en Ecuador. Casos de Eureka UEES, BioMar y La Chilenita, testimonios, asesorías y minicursos prácticos.',
 body:`${intro}${atlas}${prensa}${trayectoria}${taller}${testimonios}${juego}${vitrina}`
}
export const services={
 path:'/servicios', title:'Servicios de IA en Ecuador | Andrés Barriga', description:'Compara mentorías individuales, capacitación para equipos, asesoría estratégica y aceleración de la adopción de IA con Andrés Barriga.',
 body:`<section class="ab-wrap ab-directory ab-index"><div>${eyebrow('Servicios · Ecuador')}<h1>¿Qué necesitas <em>resolver?</em></h1><p>Andrés Barriga ofrece educación en inteligencia artificial, mentoría y consultoría para que las personas aprendan a crear soluciones y los equipos puedan mantenerlas.</p>${link('/reto','Empezar con un reto','pill ink')}</div>${servicesList}</section>
 <section class="ab-practice"><div class="ab-wrap split-cta">${photo('biomar','Sesión de consultoría de Andrés en BioMar')}<div>${eyebrow('AI Champions')}<h2>Una mejora que tu equipo pueda <em>repetir.</em></h2><p>Quien conoce el proceso aprende a automatizar una parte, comprobar su resultado y enseñárselo a otra persona.</p>${link('/ai-champions','Conocer el método','pill lime')}</div></div></section>
 ${related(['/guias/automatizar-procesos','/guias/calcular-retorno','/contacto'])}`
}
