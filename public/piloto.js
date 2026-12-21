import {resumen,descuento} from './ruta.js'
// Precios de demostración en centavos, sin procesador de pago.
const dinero=centavos=>new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(centavos/100)
const clave='ab:piloto'
function lectura(){
 try{return JSON.parse(sessionStorage.getItem(clave))||{}}catch{return {}}
}
export function piloto(offer){
 const select=offer.querySelector('select')
 const demo=document.createElement('button')
 demo.type='button'
 demo.className='simular'
 demo.textContent='Simular compra →'
 const note=document.createElement('p')
 note.className='precio-demo'
 offer.querySelector('[data-contact]').before(note,demo)
 const box=document.createElement('dialog')
 box.setAttribute('aria-labelledby','compra-title')
 box.className='caja-demo'
 document.body.append(box)
 const boleto=document.createElement('div')
 boleto.className='boleto'
 boleto.setAttribute('aria-hidden','true')
 boleto.innerHTML='<strong></strong><span>descuento de prueba</span><div>'+'<i></i>'.repeat(5)+'</div>'
 offer.firstElementChild.append(boleto)
 const get=()=>{
   const all=offer.querySelector('[data-plan=catalogo]').getAttribute('aria-pressed')==='true'
   const name=all?'Catálogo de tres minicursos':select.selectedOptions[0].textContent
   const base=all?2700:1200
   const xp=resumen().xp
   const pct=descuento(xp)
   const savings=Math.round(base*pct/100)
   return {all,name,xp,pct,base,savings,total:base-savings}
 }
 function update(){
   const {xp,pct,total}=get()
   boleto.firstChild.textContent=pct+' %'
   boleto.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i<pct/5))
   note.textContent='Precio ficticio '+dinero(total)+' · '+(pct?xp+' XP · '+pct+' % de descuento':'Desde 30 XP tienes un descuento de prueba')
 }
 offer.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',update))
 select.addEventListener('change',update)
 document.addEventListener('ab:ruta',update)
 window.addEventListener('pageshow',update)
 update()
 const closeButton='<button type="button" class="lab-close" aria-label="Cerrar simulación">×</button>'
 const close=()=>{box.querySelector('.lab-close').onclick=()=>box.close()}
 box.onclick=e=>{if(e.target===box)box.close()}
 demo.onclick=()=>{
   const {all,name,xp,pct,base,savings,total}=get()
   const initial=select.value
   box.innerHTML=`${closeButton}<span class="etiqueta-demo">01 / 02 · Simulación</span>
    <h2 id="compra-title">Revisa tu pedido</h2>
    <p>${name}</p><small>Un mes · Pago único · Valores ficticios</small>
    <dl><div><dt>Precio de prueba</dt><dd>${dinero(base)}</dd></div>
    <div><dt>${xp} XP · ${pct} % menos</dt><dd>−${dinero(savings)}</dd></div>
    <div><dt>Total simulado</dt><dd>${dinero(total)}</dd></div></dl>
    <p>Esta demostración no cobra dinero ni solicita datos de pago.</p>
    <button data-comprar type="button">Confirmar compra simulada</button>
    <button type="button" data-volver>Cambiar opción</button>`
   close()
   box.querySelector('[data-volver]').onclick=()=>box.close()
   box.querySelector('[data-comprar]').onclick=()=>{
     const items=[...select.options].filter(o=>all||o.value===initial)
     const state=lectura()
     items.forEach(o=>state[o.value]=true)
     try{sessionStorage.setItem(clave,JSON.stringify(state))}catch{}
     box.innerHTML=`${closeButton}<span class="etiqueta-demo">02 / 02 · Simulación</span>
      <h2 id="compra-title">Tu piloto está listo</h2>
      <p>Pedido de prueba por ${dinero(total)}. No se realizó ningún cobro.</p>
      ${items.map(o=>'<a class="abrir-clase" href="/cursos/'+o.value+'?piloto=1#leccion">'+o.textContent+' ↗</a>').join('')}
      <small>Prueba los tres pasos y completa el ejercicio. No necesitas una cuenta.</small>`
     close()
     box.querySelector('a').focus()
   }
   box.showModal()
 }
}
const lesson=document.querySelector('[data-lesson]')
if(lesson){
 const id=lesson.dataset.lesson
 if(lectura()[id]||new URLSearchParams(location.search).get('piloto')==='1'){
   document.querySelector('.ac-byline').textContent='Piloto simulado · Practica los tres pasos'
   const panel=document.createElement('div')
   panel.className='aviso-piloto'
   panel.setAttribute('role','status')
   lesson.prepend(panel)
   const update=()=>{
     const done=resumen().hechos
     const first=done['leccion:'+id+':pasos'],last=done['leccion:'+id+':quiz']
     panel.textContent=first&&last?'✓ Piloto completado · Revisa tus recompensas en Mi ruta':first?'Paso 2 de 2 · Resuelve el ejercicio':'Paso 1 de 2 · Explora el ejemplo'
     panel.classList.toggle('completo',!!first&&!!last)
   }
   update()
   document.addEventListener('ab:ruta',update)
 }
}
document.querySelector('#clear-data')?.addEventListener('click',()=>{try{sessionStorage.removeItem(clave)}catch{}})

