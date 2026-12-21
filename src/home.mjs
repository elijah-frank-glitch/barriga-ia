import {ico,photo,link,video,eyebrow,related} from './ui.mjs'
const burst = `<svg class="ab-burst" viewBox="0 0 150 150" aria-hidden="true">${Array.from({length:24},(_,i)=>`<path d="M71 2h8l-1.5 53h-5z" transform="rotate(${15*i} 75 75)"/>`).join('')}</svg>`
export const stories = [
 ['mentorias','Quiero aprender a automatizar','Mentorías personalizadas','equipo','Conversación de mentoría en la UEES'],
 ['capacitacion','Quiero capacitar a mi equipo','Talleres y educación continua','expoplaza','Capacitación de IA en Expoplaza'],
 ['aceleracion','Quiero mejorar un proceso','Aceleración por áreas','eureka','Presentación de la ruta de aceleración en Eureka'],
 ['asesoria','Necesito elegir un proyecto','Asesoría estratégica','conferencia','Presentación del informe GEM en la ESPOL']
]
export const servicesList=`<div class="ab-list">${stories.map(([slug,need,name,img,alt],i)=>`<a href="/servicios/${slug}"><span class="ab-ordinal">0${i+1}</span>${photo(img,alt)}<div><h3>${need}</h3><span>${name}</span></div><span class="round-icon">${ico('go',24)}</span></a>`).join('')}</div>`
const quotes=`<section class="ab-wrap ab-quote"><div class="ab-person"><img src="/media/jose.webp" alt="" loading="lazy"><div><b>José</b><span>Participante de mentorías</span></div></div><div><blockquote>“El profesor nos daba un problema de compañías reales y nosotros utilizamos IA para resolverlo.”</blockquote><a class="text-link" href="/media/jose.mp4" data-video="jose">${ico('play',15)} Escuchar el testimonio <span>0:11</span></a></div>${video('jose')}</section>`
export const home={
 path:'/',title:'Andrés Barriga | Aprende a automatizar con IA en Ecuador',
 description:'Aprende a automatizar tareas con Andrés Barriga. Prueba un reto de IA, estima horas recuperadas y explora cursos, mentorías y capacitación empresarial en Ecuador.',
 body:`<section class="ab-wrap home-hero" aria-labelledby="ab-title">
 <div class="hero-copy">
 ${eyebrow('Inteligencia artificial aplicada')}
 <h1 id="ab-title">¿Qué quieres<br>lograr <em>con IA?</em></h1>
 <p>Soy <strong>Andrés Barriga.</strong> Te enseño a automatizar tareas y medir el tiempo que recuperas, por tu cuenta o con tu equipo.</p>
 <div class="path-links">
 <a href="/reto?ruta=aprender" data-preview="aprender"><span class="route-icon">${ico('book',26)}</span><span><b>Quiero aprender</b><small>Crea una solución paso a paso</small></span>${ico('arrow',24)}</a>
 <a href="/reto?ruta=equipo" data-preview="equipo"><span class="route-icon">${ico('team',25)}</span><span><b>Dirijo un equipo</b><small>Calcula el impacto en tu empresa</small></span>${ico('arrow',24)}</a>
 </div>
 <div class="hero-minor">${link('/casos/eureka','Ver resultados','text-link','go')}<span>${ico('clock',16)} Retos de 3 min · Gratis</span></div></div>
 <div class="hero-visual">
 <div class="hero-photo">${photo('retrato','Andrés Barriga, docente y consultor de IA en Ecuador','portrait-main',true)}
 ${photo('equipo','','preview-aprender')}${photo('eureka','','preview-equipo')}
 <a href="/media/andres.mp4" class="ab-play" data-video="andres"><span>${ico('play',21)}</span><div>Conoce a Andrés<small>Reproducir · 0:08</small></div></a>
 </div>${burst}
 </div>${video('andres')}</section>
 <section class="ab-stats" aria-labelledby="case-title"><div class="ab-wrap stats-inner"><div><div class="case-tag">Caso real · UEES</div><h2 id="case-title">Quick Wins <em>Eureka</em></h2></div>
 <div><strong>8</strong><span>Proyectos piloto</span></div><div><strong>6</strong><span>Soluciones completadas</span></div><div><strong>1.525 <small>h/año</small></strong><span>Tiempo liberado estimado</span></div>
 <a href="/casos/eureka" class="round-icon" aria-label="Explorar los resultados de Eureka">${ico('go',27)}</a></div></section>
 <section class="ab-wrap ab-directory"><div>${eyebrow('Servicios en Ecuador')}<h2>Tu punto<br>de <em>partida.</em></h2><p>Elige la tarea o la decisión que tienes pendiente. Hay una forma de practicarla con IA.</p>${link('/servicios','Comparar servicios','text-link','go')}</div>${servicesList}</section>
 <section class="ab-practice"><div class="ab-wrap split-cta">${photo('taller','Andrés durante el taller de creación de asistentes de IA en la UEES')}<div>${eyebrow('Minicursos · 15 minutos')}<h2>De la clase<br>a <em>tu trabajo.</em></h2><p>Convierte notas en tareas, revisa duplicados en Excel o aprende a crear un tablero con Apps Script.</p><div class="ab-inline">${link('/cursos','Explorar cursos','pill lime')}${link('/webinar','Webinar gratuito','text-link','go')}</div></div></div></section>
 ${quotes}
 <section class="ab-wrap ab-tools"><div>${eyebrow('Guías prácticas')}<h2>Aprende <em>haciendo.</em></h2></div>
 <div class="tool-row"><a href="/guias/automatizar-procesos">${ico('file',32)}<h3>¿Cómo creo un sistema para automatizar pedidos?</h3><span>Del correo a una hoja de cálculo ${ico('go')}</span></a>
 <a href="/guias/calcular-retorno">${ico('growth',32)}<h3>¿En cuánto tiempo recuperaría la inversión?</h3><span>Compara dos escenarios ${ico('go')}</span></a></div></section>`
}
export const services={
 path:'/servicios', title:'Servicios de IA en Ecuador | Andrés Barriga', description:'Compara mentorías individuales, capacitación para equipos, asesoría estratégica y aceleración de la adopción de IA con Andrés Barriga.',
 body:`<section class="ab-wrap ab-directory ab-index"><div>${eyebrow('Servicios · Ecuador')}<h1>¿Qué necesitas <em>resolver?</em></h1><p>Andrés Barriga ofrece educación en inteligencia artificial, mentoría y consultoría para que las personas aprendan a crear soluciones y los equipos puedan mantenerlas.</p>${link('/reto','Empezar con un reto','pill ink')}</div>${servicesList}</section>
 <section class="ab-practice"><div class="ab-wrap split-cta">${photo('biomar','Sesión de consultoría de Andrés en BioMar')}<div>${eyebrow('AI Champions')}<h2>Una mejora que tu equipo pueda <em>repetir.</em></h2><p>Quien conoce el proceso aprende a automatizar una parte, comprobar su resultado y enseñárselo a otra persona.</p>${link('/ai-champions','Conocer el método','pill lime')}</div></div></section>
 ${related(['/guias/automatizar-procesos','/guias/calcular-retorno','/contacto'])}`
}
