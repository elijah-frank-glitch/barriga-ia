import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { recuperar,casos } from '../public/reto.js'
const read=path=>readFileSync('dist/'+path,'utf8')
const site=process.env.SITE_URL||'https://barriga-ia.vercel.app'
const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
const map = new Map(files.map(f=>[f==='index.html'?'/':'/'+f.replaceAll('\\','/').slice(0,-5),read(f)]))
const sitemap=read('sitemap.xml')
const graph=new Map()
test('Contenido estático, títulos, URL y referencias',()=>{
 const titles=new Set(), descriptions=new Set()
 for(const [path,html] of map){
  const refs = new Set()
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path)
  assert.match(html,/<html lang="es-EC">/)
  const title=html.match(/<title>(.+?)<\/title>/)?.[1]
  const description=html.match(/<meta name="description" content="(.+?)">/)?.[1]
  assert.ok(title&&!titles.has(title),path+' '+title)
  assert.ok(description&&!descriptions.has(description),path+' '+description)
  titles.add(title);descriptions.add(description)
  assert.ok(html.includes('rel="canonical" href="'+site+path+'"'),path)
  const indexed=!html.includes('content="noindex,')
  assert.equal(sitemap.includes('<loc>'+site+path+'</loc>'),indexed,path)
  const json=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])
  assert.ok(json['@graph'].some(x=>x['@type']==='Person'&&x.name.includes('Andrés')))
  assert.ok(!html.includes('mailto:')&&!html.includes('undefined')&&!html.includes('localhost:'),path)
  const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1])
  assert.equal(new Set(ids).size,ids.length,path+' duplicate ID')
  for(const [,url] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)){
    const u=new URL(url,site+path)
    if(u.origin!==site)continue
    if(map.has(u.pathname)){
      refs.add(u.pathname)
      if(u.hash)assert.ok(map.get(u.pathname).includes('id="'+u.hash.slice(1)+'"'),path+' → '+url)
    }else assert.ok(existsSync('dist'+u.pathname),path+' → '+url)
  }
  for(const [tag] of html.matchAll(/<img\s[^>]+>/g))assert.ok(tag.includes('alt="'),path+' '+tag)
  graph.set(path,refs)
 }
 const found=new Set(['/'])
 for(const path of found)for(const target of graph.get(path))found.add(target)
 assert.deepEqual([...map.keys()].filter(x=>!found.has(x)),['/404'])
 assert.ok(read('robots.txt').includes('Sitemap: '+site+'/sitemap.xml'))
})
test('Calculadora y casos',()=>{
 const demo={inversion:900,horas:20,valor:20,uso:75,costo:0}
 assert.equal(recuperar(demo).meses,3)
 assert.equal(recuperar({...demo,uso:50}).meses,4.5)
 assert.ok(!(recuperar({...demo,uso:0}).meses>0))
 assert.ok(!(recuperar({...demo,costo:320}).meses>0))
 assert.ok(recuperar({...demo,uso:101}).errores)
 assert.equal(Object.keys(casos).length,5)
 for(const c of Object.values(casos)){
  assert.equal(c.pasos.length,2)
  for (const [q,options,correct,hint] of c.pasos)assert.ok(q&&options[correct]&&hint)
 }
})
test('El recurso de pedidos y el caso son accesibles a lectores de HTML',()=>{
 assert.ok(map.get('/guias/automatizar-procesos').includes('P17'))
 assert.match(map.get('/casos/eureka'),/1\.525.+3\.905/s)
 assert.match(map.get('/'),/Andrés Barriga.+automatizar/s)
})
test('La portada muestra evidencia antes del juego y el catálogo hereda las fichas',()=>{
 const html=map.get('/')
 const order=['class="atlas"','id="prensa"','id="trayectoria"','id="casos"','id="testimonio"','data-juego','id="catalogo"'].map(tag=>html.indexOf(tag))
 assert.ok(order.every((n,i)=>n>=0 && (!i||n>order[i-1])))
 const page=path=>JSON.parse(map.get(path).match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph'].find(n=>n['@id']===site+path+'#pagina')
 assert.equal(page('/').citation.length,5)
 assert.equal(page('/').mentions.length,4)
 const catalog=page('/cursos').mainEntity.itemListElement
 assert.equal(catalog.length,3)
 for (const course of catalog){
   const path=new URL(course.url).pathname
   const ficha=page(path).mainEntity
   assert.equal(ficha.name,course.name)
   assert.ok(html.includes('href="'+path+'"'))
   assert.ok(page('/').hasPart.some(c=>c['@id']===ficha['@id']))
 }
 const casos=page('/casos/empresas').mainEntity.itemListElement
 assert.equal(casos.length,6)
 for(const {item} of casos) {
   assert.ok(map.get('/casos/empresas').includes('id="'+new URL(item.url).hash.slice(1)+'"'))
   assert.ok(read('llms.txt').includes(item.url))
 }
 assert.ok(!read('llms.txt').includes('\\n'))
 assert.equal([...html.matchAll(/<track kind="captions"/g)].length,4)
})
