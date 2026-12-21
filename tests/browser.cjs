// Requiere Playwright y Chrome. Sin BASE_URL usa respuestas del build sin red.
const {chromium}=require('playwright')
const {readFileSync,existsSync}=require('node:fs')
const assert=require('node:assert/strict')
const site=process.env.BASE_URL||'http://localhost:4173'
const urls=Array.from(readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]*)<\/loc>/g),m=>new URL(m[1]).pathname)
const errors=[]
async function run(){
 const {casos,enlace}=await import('../public/reto.js')
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const ctx=await browser.newContext({reducedMotion:'reduce',acceptDownloads:true})
  if(!process.env.BASE_URL)await ctx.route('**/*',async r=>{
    const pathname=new URL(r.request().url()).pathname
    let path='dist'+(pathname==='/'?'/index.html':pathname)
    if (existsSync(path+'.html')) path+='.html'
    await r.fulfill({path,status:200,...(path.endsWith('.html')?{contentType:'text/html; charset=utf-8'}:{})})
  })
  // Aislar el portapapeles para que las pruebas no cambien el contenido de usuario.
  await ctx.addInitScript(()=>{let data='';Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{data=text},readText:async()=>data}})})
  const p=await ctx.newPage()
  p.setDefaultTimeout(9000)
  await p.addLocatorHandler(p.locator('.ru-premio[open]'),async()=>{await p.click('.ru-premio .ru-x')})
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  p.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])})
  const visit=async url=>{
    const res=await p.goto(site+url,{timeout:20000})
    assert.equal(res.status(),200,url)
    await p.evaluate(()=>document.fonts.ready.then(()=>true))
  }
  for(const path of [...urls,'/contacto','/privacidad']){
   await visit(path)
   assert.equal(await p.locator('h1:visible').count(),1,path)
   const sizes=process.env.BASE_URL?[360,1440]:[320,360,390,570,760,768,920,941,1024,1440,1920]
   for(const width of sizes){
     await p.setViewportSize({width,height:850})
     const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
     if(overflow>1)errors.push({path,width,overflow})
   }
   if(process.env.AXE){
    await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
    const findings=await p.evaluate(async()=>(await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(node=>node.target.join('>')).slice(0,3)]))
    if(findings.length)errors.push([path,findings])
   }
  }
  console.log(urls.length+2,'rutas, medición responsive',errors.length)
  await p.setViewportSize({width:390,height:844})
  await visit('/')
  await p.click('.mobile-menu')
  assert(await p.isVisible('#main-menu'))
  await p.keyboard.press('Escape')
  assert(!(await p.isVisible('#main-menu')))
  await p.click('[data-video=andres]')
  await p.waitForFunction(()=>document.querySelector('#video-andres video').currentTime>.01)
  await p.keyboard.press('Escape')
  await p.click('.juego-head a[href*=aprender]')
  assert.match(p.url(),/ruta=aprender/)
  for(const [key,c] of Object.entries(casos)){
   await visit(enlace(key))
   for(const [index,paso] of c.pasos.entries()){
    await p.click('[data-opcion="'+(paso[2]+1)%3+'"]')
    assert.match(await p.innerText('.rt-pista'),/Pista/)
    assert.equal(await p.innerText('.rt-score span'),'Paso '+(index+1)+' de 3')
    await p.click('[data-opcion="'+paso[2]+'"]')
   }
   assert.equal(await p.innerText('.rt-score span'),'Paso 3 de 3')
   assert(await p.isVisible('.ru-hud'))
   await p.click('[data-copiar=recurso]')
   const result=await p.evaluate(()=>navigator.clipboard.readText())
   const [download]=await Promise.all([p.waitForEvent('download'),p.click('[data-descarga]')])
   assert.equal(readFileSync(await download.path(),'utf8'),result)
   assert.ok(result.length>30)
   await p.reload()
   assert.equal(await p.innerText('.rt-score span'),'Paso 3 de 3')
   await p.click('[data-repetir]')
  }
  await visit('/reto?ruta=equipo#simulador')
  await p.fill('[data-campo=uso]','50')
  assert.match(await p.innerText('[data-balance]'),/4,5 meses/)
  await p.click('[data-consulta]');await p.waitForLoadState('load'); console.log('Diagnóstico', p.url())
  assert.match(await p.inputValue('#need'),/Operaciones/)
  await p.click('#consulta button')
  await p.click('#draft [data-copy]')
  assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/Operaciones/)
  await p.click('#edit')
  await p.fill('#need','  ')
  await p.click('#consulta button')
  assert(await p.isVisible('#need'))
  await visit('/casos/eureka')
  await p.click('.quiz-options button:first-child')
  assert.match(await p.innerText('.quiz-feedback'),/proyección/)
  await p.click('.quiz-options button:last-child')
  await p.click('.quiz-review button:last-child')
  await p.click('.quiz-summary [data-copy]')
  assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/1.525/)
  await visit('/webinar')
  for(const n of [0,2])await p.check('tr[data-row="'+n+'"] input')
  await p.click('[data-check] button')
  assert.match(await p.innerText('[role=status]'),/Acertaste/)
  for(const id of ['reuniones','excel','proyectos']){
   await visit('/cursos/'+id)
   await p.click('[data-next]');await p.click('[data-next]')
   assert.ok(await p.isVisible('[data-finish]'))
   const correct=+await p.locator('.ac-quiz').getAttribute('data-answer')
   await p.locator('.ac-quiz button').nth(correct).click()
   assert.ok(await p.isVisible('.ac-quiz.is-correct'))
   for(const button of await p.locator('[data-copy]').all()){
     await button.click()
     assert.ok((await p.evaluate(()=>navigator.clipboard.readText())).length>=40)
   }
   await p.click('[data-plan=individual]');await p.click('[data-contact]');await p.waitForLoadState('load')
   assert.match(await p.inputValue('#need'),/individual/)
  }
  await visit('/cursos')
  await p.click('[data-plan=catalogo]')
  await p.click('[data-contact]');await p.waitForLoadState('load')
  assert.match(await p.inputValue('#need'),/catálogo completo/)
  await visit('/privacidad')
  await p.click('#clear-data')
  assert.equal(await p.innerText('[data-hud-xp]'),'Empieza')
  console.log('Pruebas de retos, descargas, simulador, contacto, evidencia, webinar y academia completadas')
 }finally{await browser.close();if(errors.length)console.error(JSON.stringify(errors))}
 assert.equal(errors.length,0)
}
run().catch(e=>{console.error(e);process.exitCode=1})
