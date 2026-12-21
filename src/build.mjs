import { mkdir, cp, writeFile, readdir, rm } from 'node:fs/promises'
import {resolve,dirname} from 'node:path'
import {header,footer,crumbs,breadcrumbs,link,esc,nombre} from './ui.mjs'
import {home,services} from './home.mjs'
import {editorial,contacto,privacy} from './editorial.mjs'
import {academia} from './academia.mjs'
import {reto} from './reto.mjs'

const origin = new URL(process.env.SITE_URL || 'https://barriga-ia.vercel.app').origin
const abs = p=>new URL(p,origin).href
const demo = {
 path:'/reto',title:'Retos de IA y simulador para empresas | Andrés Barriga',
 description:'Practica con notas de reunión o Excel, diseña un piloto de automatización para tu área y calcula el tiempo y la inversión que podrías recuperar.',
 body:reto()
}
const missing={path:'/404',title:'Página no encontrada',description:'Regresa al inicio para elegir una tarea.', body:`<section class="ab-wrap ab-privacy"><h1>No encontramos esa página.</h1>${link('/','Volver al inicio','pill ink')}</section>`}
const pages=[home,services,...editorial,...academia,demo,contacto,privacy,missing]
if(new Set(pages.map(p=>p.path)).size!==pages.length) throw Error('Rutas duplicadas')
const indexable=p=>!['/404','/privacidad','/contacto'].includes(p.path)
const authorId=abs('/andres-barriga#perfil')
const author={'@type':'Person','@id':authorId,name:'Andrés Barriga Gonzaga',alternateName:'Andrés Barriga',url:abs('/andres-barriga'),image:abs('/media/retrato.webp'),sameAs:['https://andresbarriga.com/'],jobTitle:'Consultor y docente de inteligencia artificial aplicada',knowsAbout:['Adopción de inteligencia artificial','Automatización de procesos','Educación continua','AI Champions']}
const site={'@type':'WebSite','@id':abs('/#sitio'),name:'Andrés Barriga · IA aplicada',url:abs('/'),inLanguage:'es-EC',about:{'@id':authorId}}
function schema(p,title,img){
 const pageId=abs(p.path+'#pagina')
 const page={'@type':p.path==='/andres-barriga'?'ProfilePage':p.path==='/contacto'?'ContactPage':['/servicios','/cursos'].includes(p.path)?'CollectionPage':'WebPage','@id':pageId,url:abs(p.path),name:title,description:p.description,inLanguage:'es-EC',isPartOf:{'@id':site['@id']},about:{'@id':authorId},image:abs(img)}
 const graph=[site,author,page]
 if (p.path!=='/' && p.path!=='/404'){
   const crumbsId=abs(p.path+'#ruta')
   graph.push({'@type':'BreadcrumbList','@id':crumbsId,itemListElement:breadcrumbs(p.path).map(([url,name],i)=>({'@type':'ListItem',position:i+1,name,item:abs(url)}))})
   page.breadcrumb={'@id':crumbsId}
 }
 if (p.path==='/andres-barriga') page.mainEntity={'@id':authorId}
 if (p.path.startsWith('/servicios/')) page.mainEntity={'@type':'Service',name:p.heading,serviceType:nombre[p.path],description:p.description,areaServed:{'@type':'Country',name:'Ecuador'},provider:{'@id':authorId},url:abs(p.path)}
 if (p.type==='Course') page.mainEntity={'@type':'Course','@id':abs(p.path+'#curso'),name:p.courseName,description:p.description,inLanguage:'es-EC',provider:{'@id':authorId},url:abs(p.path)}
 if (p.path==='/cursos') page.mainEntity={'@type':'ItemList',itemListElement:academia.filter(a=>a.type==='Course').map((a,i)=>({'@type':'ListItem',position:i+1,url:abs(a.path),name:a.courseName}))}
 if (p.path.startsWith('/guias/')||p.path.startsWith('/casos/')) page.mainEntity={'@type':'Article',mainEntityOfPage:{'@id':pageId},headline:p.heading,description:p.description,image:abs(img),inLanguage:'es-EC',about:{'@id':authorId}}
 return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
function render(p){
 const isHome=p.path==='/'
 const title=p.title.includes('Barriga')?p.title:p.title+' | Andrés Barriga'
 const img=p.img?'/media/'+p.img+'.webp':'/media/portada.jpg'
 const module=academia.includes(p)?'academia':p===demo?'reto':''
 const extras=module?`<link rel="stylesheet" href="/${module}.css"><script type="module" src="/${module}.js"></script>`:''
 return `<!doctype html>
<html lang="es-EC"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${abs(p.path)}"><meta name="robots" content="${indexable(p)?'index,follow,max-image-preview:large':'noindex,follow'}">
<meta name="theme-color" content="#f9f6ef"><link rel="icon" href="/marca.svg" type="image/svg+xml">
<meta property="og:site_name" content="Andrés Barriga · IA aplicada"><meta property="og:locale" content="es_EC">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${abs(p.path)}">
<meta property="og:description" content="${esc(p.description)}"><meta property="og:image" content="${abs(img)}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" crossorigin type="font/woff2" href="/fonts/dm-sans.woff2">
${isHome?'<link rel="preload" as="font" crossorigin type="font/woff2" href="/fonts/instrument-serif.woff2">':''}
<link rel="stylesheet" href="/base.css">
<script type="application/ld+json">${schema(p,title,img)}</script>
<script type="module" src="/base.js"></script>${extras}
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
${pages.filter(indexable).map(p=>`  <url><loc>${abs(p.path)}</loc></url>`).join('\n')}
</urlset>
`)
await writeFile(out+'/robots.txt',`User-agent: *
Allow: /

Sitemap: ${abs('/sitemap.xml')}
`)
console.log(pages.length+' páginas generadas · '+pages.filter(indexable).length+' en sitemap · '+origin)
