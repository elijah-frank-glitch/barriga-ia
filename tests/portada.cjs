// Ejecutar después del build. BASE_URL permite contrastar el despliegue con dist.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const site = process.env.BASE_URL || 'http://localhost:4173'
const errors = []
async function visit(browser, width, options={}) {
  const page = await browser.newPage({viewport:{width,height:850},...options})
  page.setDefaultTimeout(12000)
  page.on('pageerror', e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
  if(!process.env.BASE_URL) await page.route('**/*',route=>{
    const url=new URL(route.request().url())
    let path='dist'+(url.pathname==='/'?'/index.html':url.pathname)
    if(fs.existsSync(path+'.html'))path+='.html'
    return route.fulfill({path,...(path.endsWith('.html')?{contentType:'text/html; charset=utf-8'}:{})})
  })
  await page.goto(site+'/')
  return page
}
async function run(){
  const b=await chromium.launch({channel:'chrome',headless:true})
  try {
    const p=await visit(b,1366)
    await p.waitForSelector('.intro',{state:'hidden'})
    await p.waitForSelector('.esfera canvas.local.loaded')
    await p.evaluate(()=>document.fonts.ready)
    assert(await p.evaluate(()=>document.querySelector('.identidad').getBoundingClientRect().right <= document.querySelector('.orbe').getBoundingClientRect().left))
    const bearing=await p.innerText('[data-bearing]')
    await p.waitForFunction(deg=>document.querySelector('[data-bearing]').textContent!==deg,bearing)
    await p.click('[data-yaw="1"]')
    assert.equal(await p.getAttribute('[data-spin]','aria-label'),'Girar mapa')
    await p.click('[data-mapa=global]')
    await p.waitForSelector('.esfera canvas.global.ready')
    const bounds=await p.locator('.esfera canvas.global').boundingBox()
    const x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2
    await p.mouse.move(x,y)
    await p.mouse.down()
    await p.mouse.move(x+180,y,{steps:6})
    await p.mouse.up()
    await p.click('[data-reset]')
    await p.click('[data-mapa=local]')
    await p.focus('[data-org="0"]')
    await p.keyboard.press('ArrowRight')
    assert.match(await p.innerText('.resultado:visible'),/BioMar/)
    for(let i=0;i<4;i++){
      await p.click('[data-org="'+i+'"]')
      assert.equal(await p.locator('.resultado:visible').count(),1)
      assert.equal(await p.getAttribute('.resultado:visible','href'),await p.getAttribute('[data-org="'+i+'"]','href'))
    }
    await p.click('[data-step="1"]')
    assert.match(await p.innerText('.resultado:visible'),/1.525/)
    await p.locator('.historia li').last().evaluate(e=>e.scrollIntoView({block:'center'}))
    await p.waitForSelector('.negativos img.actual[src*="guinness"]')
    await p.locator('.mesa summary').nth(2).click()
    assert.match(await p.innerText('.mesa details[open]'),/Metroexpress/)
    await p.goto(site+'/casos/empresas#biomar')
    await p.click('.informe summary')
    assert.match(await p.innerText('.promedios'),/5 h[\s\S]+7 h/)
    await p.close()
    const m=await visit(b,375,{reducedMotion:'reduce'})
    for(const id of ['andres','jose','anthony','jinkun']){
      await m.click('[data-video='+id+']')
      await m.waitForFunction(()=>{const v=document.querySelector('dialog[open] video');return v?.currentTime>0 && v.textTracks[0]?.cues?.length>0})
      await m.keyboard.press('Escape')
      await m.waitForFunction(key=>{
        const dlg=document.querySelector('#video-'+key)
        return !dlg.open && dlg.querySelector('video').paused
      },id)
    }
    await m.focus('[data-caja="ia"]')
    for(const k of '12312312')await m.keyboard.press(k)
    await m.waitForSelector('.ru-premio[open]')
    await m.keyboard.press('Escape')
    assert.equal(await m.innerText('.jg-nota strong'),'8')
    assert.equal(await m.getAttribute('[data-sugerencia]','href'),'/cursos/proyectos')
    assert(await m.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
    assert.match(await m.innerText('[data-simular]'),/5 %/)
    await m.click('[data-otra]')
    await m.waitForSelector('.jg-carta.is-arriba')
    await m.click('[data-abrir-ruta]')
    await m.waitForSelector('.ru-pasaporte[open]')
    await m.keyboard.press('Escape')
    for (const link of await m.locator('.vitrina-lista a').all()) assert(await link.isVisible())
    await m.click('.vitrina-lista a[href="/cursos/excel"]')
    await m.waitForURL('**/cursos/excel')
    await m.close()
    const plain=await visit(b,390,{javaScriptEnabled:false})
    assert.equal(await plain.locator('.resultado:visible').count(),4)
    assert.equal(await plain.locator('.vitrina-lista a:visible').count(),3)
    assert.equal(await plain.locator('.titulares a:visible').count(),5)
    assert.equal(await plain.locator('.juego-lista li:visible').count(),8)
    await plain.close()
    assert.deepEqual(errors,[])
    console.log('Portada OK · globo, teclado, hitos, casos, videos con subtítulos, juego, curso y HTML sin JS')
  }finally{await b.close()}
}
run().catch(e=>{console.error(e,errors);process.exitCode=1})

