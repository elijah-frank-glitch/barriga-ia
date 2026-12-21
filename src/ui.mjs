export const esc = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths = {
  arrow:'M4 12h16m-7-7 7 7-7 7', go:'M5 19 19 5M6 5h13v13', down:'M6 9l6 6 6-6',
  book:'m2 8 10-5 10 5-10 5z M6 10v6q6 5 12 0v-6M22 8v7',
  team:'M3 21h18 M5 21V4h10v17M15 10h4v11M8.5 8h3m-3 4h3m-3 4h3',
  check:'m4 13 5 5L20 6',menu:'M3 7h18M3 16h18',close:'M5 5l14 14M5 19 19 5',back:'M20 12H4m7-7-7 7 7 7',
  clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  growth:'M3 18 10 11 14 15 21 6m-7 0h7v7',file:'M4 2h10l6 6v14H4zM14 2v7h6M8 13h8m-8 4h6',
  play:'M7 4l13 8-13 8z',spark:'m12 1 2.7 8.3L23 12l-8.3 2.7L12 23l-2.7-8.3L1 12l8.3-2.7Z'
}
export function ico(name,size=21){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
export const brand=`<a class="brand" href="/" aria-label="Andrés Barriga · Inicio"><svg width="51" height="34" aria-hidden="true" viewBox="4 14 57 34" fill="currentColor"><path d="M5 47 21 15h8l15 32H34L25 26l-4 10h6l3 7H18l-2 4H5ZM34 15h11c11 0 16 10 9 16 10 6 5 16-5 16h-2l-3-8h4a2.5 2.5 0 1 0 0-5h-6l-3-7h6a2.5 2.5 0 1 0 0-5h-8z"/></svg><span>Andrés Barriga</span></a>`
export const link=(href,label,style='text-link',icon='arrow')=>`<a class="${style}" href="${esc(href)}">${esc(label)} ${ico(icon,19)}</a>`
export const photo=(name,alt,extra='',priority=false)=>`<img class="${extra}" src="/media/${name}.webp" srcset="/media/${name}-sm.webp 610w, /media/${name}.webp 1254w" sizes="(max-width:760px) 94vw, 540px" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
export const video=(key='andres')=>{
  const labels={andres:'Andrés Barriga · El objetivo de la mentoría',jose:'José · Automatización con macros',anthony:'Anthony · Carga de notas',jinkun:'Jinkun · Resolver problemas con IA'}
  return `<dialog class="ab-modal" id="video-${key}" aria-labelledby="caption-${key}"><button class="ab-close" aria-label="Cerrar video" type="button">${ico('close')}</button>
  <video controls playsinline preload="none" poster="/media/${key}.webp" aria-labelledby="caption-${key}"><source src="/media/${key}.mp4" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/media/${key}.vtt" default></video>
  <div id="caption-${key}">${labels[key]}</div></dialog>`
}
export const navItems=[['/servicios','Servicios'],['/cursos','Cursos'],['/#casos','Casos'],['/#testimonio','Testimonios'],['/andres-barriga','Sobre mí']]
export const nombre={
  '/':'Inicio','/reto':'Reto práctico','/cursos':'Minicursos','/cursos/reuniones':'De reunión a plan de acción','/cursos/excel':'Duplicados en Excel','/cursos/proyectos':'Proyectos con Apps Script','/webinar':'Webinar gratuito','/andres-barriga':'Sobre Andrés','/casos/empresas':'Casos de empresas','/casos/eureka':'Caso Eureka','/servicios':'Servicios','/servicios/asesoria':'Asesoría estratégica','/servicios/aceleracion':'Aceleración por áreas','/servicios/mentorias':'Mentorías de IA','/servicios/capacitacion':'Capacitación empresarial','/ai-champions':'Método AI Champions','/guias/automatizar-procesos':'Automatizar un proceso','/guias/calcular-retorno':'Calcular la recuperación','/guias/automatizar-informes':'Automatizar informes con IA','/datos':'Datos verificables','/privacidad':'Privacidad','/contacto':'Contacto','/404':'Página no encontrada'
}
export function header(path){
 return `<a href="#principal" class="skip">Ir al contenido</a>
 <header class="ab-top"><div class="ab-wrap ab-bar">
 ${brand}
 <nav aria-label="Principal" id="main-menu">${navItems.map(([url,title])=>`<a href="${url}" ${path===url?'aria-current="page"':path.startsWith(url+'/')?'aria-current="true"':''}>${title}</a>`).join('')}</nav>
 <div class="ab-actions">${link('/contacto','Hablemos','pill ink ab-hablemos','go')}<button class="mobile-menu" type="button" aria-expanded="false" aria-controls="main-menu" aria-label="Abrir menú">${ico('menu',25)}${ico('close',25)}</button></div></div></header>`
}
export const footer=`<footer class="ab-foot"><div class="ab-wrap">
 <div class="foot-grid"><div>${brand}<p>Formación, mentorías y consultoría de inteligencia artificial aplicada en Ecuador.</p>${link('/contacto','Preparar mi consulta','text-link','go')}</div>
 ${[['Aprende','/reto','/cursos','/webinar','/guias/automatizar-informes','/guias/automatizar-procesos'],['Empresas','/servicios','/ai-champions','/guias/calcular-retorno','/casos/empresas','/casos/eureka'],['Andrés Barriga','/andres-barriga','/datos','/servicios/mentorias','/contacto']].map(([name,...urls])=>`<div><strong>${name}</strong>${urls.map(url=>`<a href="${url}">${nombre[url]}</a>`).join('')}</div>`).join('')}</div>
 <div class="ab-fine"><span>Andrés Barriga Gonzaga · Ecuador</span><a href="/privacidad">Privacidad y datos</a><a href="https://andresbarriga.com/" rel="external">Sitio oficial ${ico('go',14)}</a></div>
 </div></footer>`
export function breadcrumbs(path){
 const parts=path.split('/').filter(Boolean),parent='/'+parts[0]
 return [['/','Inicio'],...(parts.length>1&&nombre[parent]?[[parent,nombre[parent]]]:[]),[path,nombre[path]]]
}
export function crumbs(path){return `<nav class="ab-trail ab-wrap" aria-label="Ubicación">${breadcrumbs(path).map(([url,label])=>url===path?`<span aria-current="page">${label}</span>`:`<a href="${url}">${label}</a><span aria-hidden="true">/</span>`).join('')}</nav>`}
export const eyebrow=t=>`<div class="ab-eyebrow">${t}</div>`
export const related=urls=>`<aside class="ab-next ab-wrap" aria-label="Contenido relacionado">${eyebrow('Continúa explorando')}<div>${urls.map(url=>link(url,nombre[url],'related-link','go')).join('')}</div></aside>`
