import { mkdir, cp, writeFile, readdir, rm } from 'node:fs/promises'
import {resolve,dirname} from 'node:path'
import {header,footer,crumbs,breadcrumbs,link,esc,nombre} from './ui.mjs'
import {empresas,medios,casos,fuentes,fichas} from './evidencia.mjs'
import {home,services} from './home.mjs'
import {editorial,contacto,privacy} from './editorial.mjs'
import {academia} from './academia.mjs'
import {reto} from './reto.mjs'
import {geo,actualizado} from './geo.mjs'

const origin = new URL(process.env.SITE_URL || 'https://barriga-ia.vercel.app').origin
const abs = p=>new URL(p,origin).href
const demo = {
 path:'/reto',title:'Retos de IA y simulador para empresas | Andrés Barriga',
 description:'Practica con notas de reunión o Excel, diseña un piloto de automatización para tu área y calcula el tiempo y la inversión que podrías recuperar.',
 body:reto()
}
const missing={path:'/404',title:'Página no encontrada',description:'Regresa al inicio para elegir una tarea.', body:`<section class="ab-wrap ab-privacy"><h1>No encontramos esa página.</h1>${link('/','Volver al inicio','pill ink')}</section>`}
const pages=[home,services,empresas,...editorial,...geo,...academia,demo,contacto,privacy,missing]
// Las vistas previas de Vercel quedan fuera del índice.
const indexar = process.env.SITE_INDEX !== '0' && process.env.VERCEL_ENV !== 'preview'
if(new Set(pages.map(p=>p.path)).size!==pages.length) throw Error('Rutas duplicadas')
const indexable=p=>!['/404','/privacidad','/contacto'].includes(p.path)
const authorId=abs('/andres-barriga#perfil')
const author={'@type':'Person','@id':authorId,name:'Andrés Barriga Gonzaga',alternateName:'Andrés Barriga',url:abs('/andres-barriga'),image:abs('/media/retrato.webp'),sameAs:['https://andresbarriga.com/','https://www.linkedin.com/in/andresbarrigag'],jobTitle:'Consultor y docente de inteligencia artificial aplicada',description:'Docente y consultor de inteligencia artificial aplicada a negocios en Ecuador. Forma AI Champions y dirige programas de aceleración de IA.',knowsAbout:['Adopción de inteligencia artificial','Automatización de procesos','Automatización de informes con IA','Excel y Google Sheets con IA','Educación continua','AI Champions'],knowsLanguage:'es',homeLocation:{'@type':'Country',name:'Ecuador'},alumniOf:{'@type':'CollegeOrUniversity',name:'Universidad Técnica Federico Santa María'},affiliation:{'@type':'CollegeOrUniversity',name:'Universidad Espíritu Santo',url:'https://uees.edu.ec/'},subjectOf:[{'@type':'NewsArticle',url:fuentes.uees,publisher:{'@type':'Organization',name:'Universidad Espíritu Santo'}}]}
const servicio={'@type':'ProfessionalService','@id':abs('/#servicio'),name:'Andrés Barriga · IA aplicada',url:abs('/'),image:abs('/media/retrato.webp'),description:'Formación, mentorías, asesoría y aceleración de la adopción de inteligencia artificial para personas y equipos en Ecuador.',areaServed:{'@type':'Country',name:'Ecuador'},founder:{'@id':authorId},knowsLanguage:'es'}
const site={'@type':'WebSite','@id':abs('/#sitio'),name:'Andrés Barriga · IA aplicada',url:abs('/'),inLanguage:'es-EC',about:{'@id':authorId}}
function schema(p,title,img){
 const pageId=abs(p.path+'#pagina')
 const page={'@type':p.path==='/andres-barriga'?'ProfilePage':p.path==='/contacto'?'ContactPage':['/servicios','/cursos','/casos/empresas'].includes(p.path)?'CollectionPage':'WebPage','@id':pageId,url:abs(p.path),name:title,description:p.description,inLanguage:'es-EC',isPartOf:{'@id':site['@id']},about:{'@id':authorId},image:abs(img)}
 const graph=[site,author,page]
 if (p.path==='/'){
   graph.push(servicio)
   page.mainEntity={'@id':authorId}
   page.mentions=casos.map(c=>({'@type':'Organization',name:c.name}))
   page.citation=medios.map(([name,,,url])=>({'@type':'Article',url,publisher:{'@type':'Organization',name}}))
   page.hasPart=academia.filter(a=>a.type==='Course').map(a=>({'@type':'Course','@id':abs(a.path+'#curso'),name:a.courseName,url:abs(a.path),description:a.description,provider:{'@id':authorId}}))
 }
 if(p===empresas){
   page.mainEntity={'@type':'ItemList',numberOfItems:fichas.length,itemListElement:fichas.map(([id,name,,q,a,out],i)=>({
     '@type':'ListItem',position:i+1,item:{'@type':'Article',headline:q,url:abs(p.path+'#'+id),about:{'@type':'Organization',name},description:a+' '+out}
   }))}
 }
 if(p.path==='/datos'){
   page.citation=[fuentes.guinness,fuentes.columna,fuentes.gem,fuentes.uees,abs('/casos/eureka')]
 }
 if (p.questions?.length) graph.push({'@type':'FAQPage','@id':abs(p.path+'#preguntas'),isPartOf:{'@id':pageId},mainEntity:p.questions.map(x=>({'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}}))})
 if (p.path!=='/' && p.path!=='/404'){
   const crumbsId=abs(p.path+'#ruta')
   graph.push({'@type':'BreadcrumbList','@id':crumbsId,itemListElement:breadcrumbs(p.path).map(([url,name],i)=>({'@type':'ListItem',position:i+1,name,item:abs(url)}))})
   page.breadcrumb={'@id':crumbsId}
 }
 if (p.path==='/andres-barriga') page.mainEntity={'@id':authorId}
 if (p.path.startsWith('/servicios/')) page.mainEntity={'@type':'Service',name:p.heading,serviceType:nombre[p.path],description:p.description,areaServed:{'@type':'Country',name:'Ecuador'},provider:{'@id':authorId},url:abs(p.path)}
 if (p.type==='Course') page.mainEntity={'@type':'Course','@id':abs(p.path+'#curso'),name:p.courseName,description:p.description,inLanguage:'es-EC',provider:{'@id':authorId},url:abs(p.path),timeRequired:'PT15M',hasCourseInstance:{'@type':'CourseInstance',courseMode:'online',courseWorkload:'PT15M',instructor:{'@id':authorId}}}
 if (p.type==='Article') page.mainEntity={'@type':'Article',mainEntityOfPage:{'@id':pageId},headline:p.heading,description:p.description,image:abs(img),inLanguage:'es-EC',author:{'@id':authorId},datePublished:actualizado.iso,dateModified:actualizado.iso,about:{'@id':authorId}}
 if (p.path==='/cursos') page.mainEntity={'@type':'ItemList',itemListElement:academia.filter(a=>a.type==='Course').map((a,i)=>({'@type':'ListItem',position:i+1,url:abs(a.path),name:a.courseName}))}
 if ((p.path.startsWith('/guias/')||p.path.startsWith('/casos/'))&&p!==empresas&&p.type!=='Article') page.mainEntity={'@type':'Article',mainEntityOfPage:{'@id':pageId},headline:p.heading,description:p.description,image:abs(img),inLanguage:'es-EC',about:{'@id':authorId}}
 return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
function llms(){
 const grupo=(t,fil)=>`## ${t}\n\n`+pages.filter(indexable).filter(fil).map(p=>`- [${p.title.replace(/ \| Andrés Barriga$/,'')}](${abs(p.path)}): ${p.description}`).join('\n')+'\n'
 return `# Andrés Barriga · IA aplicada en Ecuador\n\n> Andrés Barriga Gonzaga es docente y consultor de inteligencia artificial aplicada a negocios en Ecuador. Enseña a personas y equipos a automatizar tareas (informes, reuniones, Excel, Google Sheets con Apps Script) y a medir el tiempo que recuperan. Ofrece retos gratuitos de 3 minutos, minicursos de 15 minutos, mentorías, capacitación empresarial y aceleración por áreas con el método AI Champion.\n\nDatos clave con fuente: cofacilitador del taller con el que la UEES obtuvo el récord Guinness de creación de asistentes de IA (495 participantes, 20 de mayo de 2026); programa Quick Wins en Eureka, UEES (8 proyectos, 6 soluciones, 1.525 h/año de capacidad liberada estimada a partir de mediciones); coautor del Global Entrepreneurship Monitor Ecuador 2025. Detalle: ${abs('/datos')}\n\nCasos empresariales y sus límites: ${abs('/casos/empresas')} · Práctica de Excel en BioMar, 17 soluciones internas en La Chilenita según el CV de Andrés y gestión de buses en Metroexpress. Cobertura del taller de la UEES y autoría de Andrés: ${abs('/#prensa')}\n\nContacto oficial: https://andresbarriga.com/contacto.html\n\n`+'## Casos por organización\n\n'+fichas.map(([id,n,,q])=>`- [${n}](${abs(empresas.path+'#'+id)}) ${q}`).join('\n')+'\n\n'+grupo('Respuestas y guías',p=>p.path.startsWith('/guias/')||p.path==='/datos'||p.path.startsWith('/casos/'))+'\n'+grupo('Aprender',p=>p.path.startsWith('/cursos')||['/reto','/webinar'].includes(p.path))+'\n'+grupo('Servicios para empresas',p=>p.path.startsWith('/servicios')||p.path==='/ai-champions')+'\n'+grupo('Sobre Andrés',p=>p.path==='/andres-barriga')
}
function render(p){
 const isHome=p.path==='/'
 const title=p.title.includes('Barriga')?p.title:p.title+' | Andrés Barriga'
 const img=p.img?'/media/'+p.img+'.webp':'/media/portada.jpg'
 const module=academia.includes(p)?'academia':p===demo?'reto':geo.includes(p)?'geo':''
 const extras=(isHome?'<script type="module" src="/atlas.js"></script>':'')+(module?`<link rel="stylesheet" href="/${module}.css">`+(module!=='geo'?`<script type="module" src="/${module}.js"></script>`:''):'')+'<link rel="stylesheet" href="/ruta.css"><link rel="stylesheet" href="/escena.css"><script type="module" src="/movimiento.js"></script><script type="module" src="/ruta.js"></script>'
 return `<!doctype html>
<html lang="es-EC"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${abs(p.path)}"><meta name="robots" content="${indexar&&indexable(p)?'index,follow,max-image-preview:large':'noindex,follow'}">
<meta name="theme-color" content="#ffffff"><script src="/pre.js"></script><link rel="icon" href="/marca.svg" type="image/svg+xml">
<meta property="og:site_name" content="Andrés Barriga · IA aplicada"><meta property="og:locale" content="es_EC">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${abs(p.path)}">
<meta property="og:description" content="${esc(p.description)}"><meta property="og:image" content="${abs(img)}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" crossorigin type="font/woff2" href="/fonts/dm-sans.woff2">
${isHome?'<link rel="modulepreload" href="/continentes.js">':''}
<link rel="stylesheet" href="/base.css">
<noscript><style>.intro,.negativos{display:none!important}.historia{display:block!important}.historia li img{display:block!important;max-height:360px;object-fit:cover;margin-top:16px}.ab-top .ab-bar nav{color:var(--ink)}.ab-bar .mobile-menu,.ab-quiz,.ab-form,#clear-data{display:none}.ab-bar{height:auto;flex-wrap:wrap;padding-block:16px}.ab-bar nav{display:flex;order:4;width:100%;flex-wrap:wrap;gap:4px 16px;background:none;box-shadow:none;position:static;padding:0}.ab-bar nav a{font-size:15px;border:0;padding:5px 0}.contact-grid{display:block}</style></noscript>
<script type="application/ld+json">${schema(p,title,img)}</script>
<script type="module" src="/base.js"></script>${extras}${isHome||p===empresas?'<link rel="stylesheet" href="/evidencia.css">':''}<link rel="stylesheet" href="/mono.css"><link rel="stylesheet" href="/practica.css"><link rel="stylesheet" href="/portal.css"><script type="module" src="/escenas.js"></script><script type="module" src="/laboratorio.js"></script><script type="module" src="/experiencia.js"></script><link rel="alternate" type="text/plain" href="/llms.txt" title="Resumen para asistentes de IA">
</head><body>${header(p.path)}<main id="principal">${isHome||module||p===missing?'':crumbs(p.path)}${p.body}</main>${footer}</body></html>`
}
const out=resolve('dist')
await mkdir(out,{recursive:true})
// Clean only obsolete HTML generated by a previous site build.
for(const f of await readdir(out,{recursive:true})) if(f.endsWith('.html')) await rm(resolve(out,f))
await cp('public',out,{recursive:true})
for(const page of pages){
 const file=out+(page.path==='/'?'/index':page.path)+'.html'
 await mkdir(dirname(file),{recursive:true})
 const html=render(page)
 if(!nombre[page.path]||html.includes('>undefined<')||html.match(/<h1[ >]/g)?.length!==1)throw new Error('Validar contenido y H1 de '+page.path)
 await writeFile(file,html)
}
await writeFile(out+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p=>indexar&&indexable(p)).map(p=>`  <url><loc>${abs(p.path)}</loc><lastmod>${actualizado.iso}</lastmod></url>`).join('\n')}
</urlset>
`)
await writeFile(out+'/robots.txt',`# Buscadores y asistentes de IA pueden leer todo el contenido público.
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: *
Allow: /

Sitemap: ${abs('/sitemap.xml')}
`)
await writeFile(out+'/llms.txt',llms())
console.log((indexar?'INDEXABLE · ':'NOINDEX (comparación) · ')+pages.length+' páginas generadas · '+(indexar?pages.filter(indexable).length:0)+' en sitemap · '+origin)
