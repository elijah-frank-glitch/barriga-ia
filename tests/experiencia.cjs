// Ejecutar después del build. BASE_URL permite contrastar el despliegue con dist.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
let site = process.env.BASE_URL
const errors = []
async function visit(browser, width, options={}) {
  const page = await browser.newPage({viewport:{width,height:850},acceptDownloads:true,...options})
  page.setDefaultTimeout(12000)
  page.on('pageerror', e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
  await page.goto(site+'/')
  return page
}
async function archivo(page, type, n) {
  const [d]=await Promise.all([page.waitForEvent('download'),page.click('.ru-premio [data-'+type+']')])
  assert.equal(d.suggestedFilename(),(type==='pdf'?'Guia':'Insignia')+'-AB-'+n+'.'+type)
  assert.equal(await d.failure(),null)
  const value=fs.readFileSync(await d.path())
  if(type==='png'){
    assert.equal(value.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
    assert.equal(value.readUInt32BE(16),1200)
    assert.equal(value.readUInt32BE(20),1200)
  }else{
    assert.equal(value.toString('ascii',0,4),'%PDF')
    assert.ok(value.includes('%%EOF'))
  }
  await d.delete()
}
async function elegir(page,key,values) {
  for(const v of values) await page.click('.lab-juego [data-'+key+'="'+v+'"]')
}
async function comprobar(p,width) {
  const capturar=async (label,selector)=>{
    if(process.env.CAPTURES) {
      await p.waitForTimeout(900)
      await p.screenshot({path:process.env.CAPTURES+label+width+'.jpg',quality:85})
    }
    const extra=await p.locator(selector).evaluate(n=>n.scrollWidth-n.clientWidth)
    assert(extra<=2,label+' / '+width+' / exceso '+extra)
  }
  await p.waitForSelector('.intro',{state:'hidden'})
  await p.click('[data-arrows="press"] [data-dir="1"]')
  if(width>940){
    assert(await p.locator('.titulares article').nth(2).evaluate(n=>n.classList.contains('selected')))
    await p.click('.titulares .selected summary')
    assert.equal(await p.locator('.titulares .selected details[open]').count(),1)
  }
  await p.click('[data-arrows="voices"] [data-dir="1"]')
  await p.waitForFunction(()=>document.querySelector('.pelicula .selected')===document.querySelectorAll('.pelicula figure')[1])
  await p.click('[data-org="1"]')
  await p.click('.pie-mapa [data-lab="empresa"]')
  await p.waitForSelector('.laboratorio[open]')
  assert.match(await p.innerText('.lab-juego'),/BioMar/)
  const xp=[30,70,120,180,250]
  const stages=['empresa','prensa','publicacion','uso','voz']
  const resolver=[
    async()=>{
      await elegir(p,'pieza',[3])
      assert.ok(await p.innerText('.lab-status'))
      await elegir(p,'pieza',[0,1,2,3])
    },
    ()=>elegir(p,'truth',[1,0,0,1]),
    async()=>{
      await p.fill('.lab-juego input[type="range"]','50')
      await p.click('[data-verify]')
    },
    async()=>{
      await elegir(p,'row-id',[0,3])
      await p.click('[data-filter]')
    },
    ()=>elegir(p,'bot',[1,0,0,1])
  ]
  for(let i=0;i<5;i++){
    assert.equal(await p.getAttribute('.laboratorio','data-stage'),stages[i])
    await capturar(stages[i],'.laboratorio')
    await resolver[i]()
    await p.waitForSelector('.lab-fin')
    assert.equal(await p.innerText('.lab-fin strong'),xp[i]+' XP')
    await p.click('[data-unlock]')
    await p.waitForSelector('.ru-premio[open] .is-vuelta')
    if(!i)await capturar('premio','.ru-premio')
    await archivo(p,'png',i+2)
    await archivo(p,'pdf',i+2)
    await p.click('.ru-premio .ru-x')
    if(i===0){
      await p.click('[data-again]')
      await resolver[i]()
      assert.equal(await p.innerText('.lab-fin strong'),'30 XP')
      assert.match(await p.innerText('.lab-fin'),/repetida/i)
    }
    if(i<4)await p.click('[data-continue]')
  }
  assert.equal(await p.locator('.lab-cursos a').count(),3)
  await capturar('completo','.laboratorio')
  await p.click('.lab-cursos a[href*="tema=excel"]')
  await p.waitForURL('**/cursos?tema=excel#opciones')
  await p.waitForSelector('.simular')
  assert.equal(await p.getAttribute('[data-plan=individual]','aria-pressed'),'true')
  assert.equal(await p.inputValue('[data-choices] select'),'excel')
  assert.match(await p.innerText('.precio-demo'),/250 XP · 25 %/)
  await capturar('planes','.ac-offer')
  await p.click('.simular')
  assert.match(await p.innerText('.caja-demo dl div:last-child'),/9[.,]00/)
  await p.click('[data-volver]')
  await p.click('[data-plan=catalogo]')
  await p.click('.simular')
  assert.match(await p.innerText('.caja-demo dl div:last-child'),/20[.,]25/)
  assert.equal(await p.locator('.caja-demo input').count(),0)
  await capturar('ticket','.caja-demo')
  await p.click('[data-comprar]')
  await capturar('pedido','.caja-demo')
  assert.equal(await p.locator('.abrir-clase').count(),3)
  await p.click('.abrir-clase[href*="excel"]')
  await p.waitForURL('**/cursos/excel?piloto=1#leccion')
  await p.waitForSelector('.aviso-piloto')
  await p.click('[data-next]');await p.click('[data-next]')
  await capturar('clase','.ac-preview')
  const correct=+await p.getAttribute('.ac-quiz','data-answer')
  await p.locator('.ac-quiz button').nth(correct).click()
  await p.waitForSelector('.aviso-piloto.completo')
  await p.reload()
  assert.match(await p.innerText('.aviso-piloto'),/completado/)
  console.log(width+' px · 5 actividades, 250 XP sin duplicar, 5 PNG y PDF, dos precios, piloto y progreso OK')
}
async function escenas(p,width){
  // El portal ocupa la pantalla, cada práctica dibuja su propio espacio y las ofertas llevan precio de prueba.
  await p.goto(site+'/')
  assert.equal(await p.locator('.v-oferta:visible').count(),3)
  await p.evaluate(()=>scrollTo({top:document.querySelector('.gaceta').offsetTop,behavior:'instant'}))
  await p.waitForSelector('.compa.is-on')
  await p.click('.gaceta .acciones [data-lab=prensa]')
  const huellas=new Set()
  for(const k of ['empresa','prensa','publicacion','uso','voz']){
    await p.click('[data-select-stage="'+k+'"]')
    await p.waitForTimeout(400)
    const caja=await p.locator('.laboratorio').boundingBox()
    assert(caja.width>=width-20&&caja.height>=840,'portal completo en '+k)
    huellas.add(await p.evaluate(()=>document.querySelector('.universo').toDataURL().length))
  }
  assert.equal(huellas.size,5)
  await p.click('.laboratorio .lab-close')
  await p.goto(site+'/cursos')
  assert.equal(await p.locator('.boleto i.on').count(),5)
  await p.goto(site+'/datos');assert.equal(await p.locator('.cinta').count(),1)
  await p.goto(site+'/contacto');await p.fill('#need','Reducir el tiempo de los informes de ventas');assert.equal(await p.locator('.avion').count(),1)
  console.log(width+' px · portales, acompañante, ofertas y escenas secundarias OK')
}
async function variantes(p){
  await p.goto(site+'/#casos')
  const close=()=>p.click('.laboratorio .lab-close')
  for(const [i,pair] of [[1,[0,2]],[2,[1,4]],[3,[1,2]]]){
    await p.click('[data-uso="'+i+'"] summary')
    await p.click('.mesa [data-scenario="'+i+'"]')
    await elegir(p,'row-id',pair)
    await p.click('[data-filter]')
    await p.waitForSelector('.lab-fin')
    await close()
  }
  await p.click('.vertical [data-speaker="jose"]')
  for (const [i,v] of [0,1,0].entries())await p.locator('.brief fieldset').nth(i).locator('button').nth(v).click()
  await p.click('[data-brief]')
  await p.waitForSelector('.lab-fin')
  await close()
  // De la primera a la última: el desplazamiento no debe quedarse en la tarjeta intermedia.
  await p.click('[data-arrows="voices"] [data-dir="-1"]')
  await p.waitForTimeout(1300)
  assert.equal(await p.innerText('[data-voice-counter]'),'03 / 03')
  await p.click('.vertical [data-speaker="jinkun"]')
  await p.click('[data-times]')
  await p.click('[data-path=b]')
  await p.waitForSelector('.lab-fin')
  await close()
  await p.goto(site+'/casos/empresas')
  for (const org of ['biomar','chilenita','expoplaza','metroexpress','nowsa','sanmateo']){
    await p.click('[data-client="'+org+'"]')
    await elegir(p,'pieza',[0,1,2,3])
    assert.match(await p.innerText('.lab-fin'),/repetida/i)
    await close()
  }
  await p.goto(site+'/andres-barriga')
  const img=p.locator('.album img[aria-hidden=false]')
  const first=await img.getAttribute('src')
  await p.click('.album button')
  assert.notEqual(await img.getAttribute('src'),first)
  await p.goto(site+'/privacidad')
  await p.click('#clear-data')
  assert.equal(await p.evaluate(()=>sessionStorage.getItem('ab:piloto')),null)
  console.log('Variantes de casos, testimonios, seis empresas, álbum y borrado local OK')
}
async function run(){
  const b=await chromium.launch({channel:'chrome',headless:true})
  let local
  try {
    // Los archivos descargados por Chrome requieren un origen real.
    if(!site) {
      process.env.PORT='0'
      local=(await import('../src/serve.mjs')).server
      if(!local.listening)await require('node:events').once(local,'listening')
      site='http://127.0.0.1:'+local.address().port
    }
    // ANCHO=375 o ANCHO=1366 permite repartir la prueba en dos procesos.
    for(const width of process.env.ANCHO?[Number(process.env.ANCHO)]:[375,1366]){
      const p=await visit(b,width,{reducedMotion:width<500?'reduce':'no-preference'})
      try{ await comprobar(p,width); await escenas(p,width); await variantes(p) }
      catch(e){
        console.log(p.url(),(await p.locator('dialog[open]').last().innerText({timeout:600}).catch(()=>'' )).slice(-340))
        throw e
      }finally{await p.close()}
    }
    assert.deepEqual(errors,[])
  }finally{await b.close();local?.close()}
}
run().catch(e=>{console.error(e,errors);process.exitCode=1})
