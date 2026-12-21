const find = (s,root=document)=>root.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const menu = find('.mobile-menu')
const nav = find('#main-menu')
const toggle = (on)=>{
 menu.setAttribute('aria-expanded',String(on))
 menu.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú')
 nav.classList.toggle('is-open',on)
}
menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) toggle(false) })
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('is-open')){toggle(false);menu.focus()}
})
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))toggle(false)})
if (matchMedia('(hover:hover) and (pointer:fine)').matches) for(const el of all('[data-preview]')){
 const hero=find('.home-hero')
 el.addEventListener('mouseenter',()=>{hero.dataset.show=el.dataset.preview})
 el.addEventListener('mouseleave',()=>{delete hero.dataset.show})
}
for(const link of all('[data-video]')){
 const dialog=find('#video-'+link.dataset.video)
 const video=find('video',dialog)
 link.addEventListener('click',e=>{
   if (!dialog.showModal) return
   e.preventDefault()
   dialog.showModal()
   video.play().catch(()=>{video.controls=true})
 })
 find('.ab-close',dialog).addEventListener('click',()=>dialog.close())
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()})
 dialog.addEventListener('close',()=>{video.pause();video.currentTime=0})
}
function progress(){
 let d
 try{d=JSON.parse(sessionStorage.getItem('ab:reto'))}catch{}
 const el=find('.ab-progress')
 el.hidden=![10,20,30].includes(d?.puntos)
 if(!el.hidden){
   el.textContent=d.puntos+'/30'
   el.setAttribute('aria-label',d.puntos+' de 30 puntos. Volver al reto')
 }
}
window.addEventListener('pageshow',progress)
document.addEventListener('ab:reto',progress)
find('#clear-data')?.addEventListener('click',()=>{
 try{sessionStorage.removeItem('ab:reto');progress();find('#cleared').textContent='El avance local se ha borrado.'}
 catch{find('#cleared').textContent='El almacenamiento no está disponible en este navegador.'}
})
for(const el of all('[data-copy]')){
 el.addEventListener('click',async()=>{
 const original=el.textContent
 const node=find(el.dataset.copy)
 try{await navigator.clipboard.writeText(node.innerText);el.textContent='Copiado'}
 catch{const r=document.createRange();r.selectNodeContents(node);window.getSelection().removeAllRanges();window.getSelection().addRange(r);el.textContent='Usa la opción Copiar'}
 el.disabled=true
 setTimeout(()=>{el.textContent=original;el.disabled=false},2200)
 })
}
const quiz=find('.ab-quiz')
if(quiz){
 let phase=0
 const message=find('.quiz-feedback')
 const review=find('.quiz-review')
 const show = (step,choices)=>{
  choices.forEach((btn,i)=>btn.addEventListener('click',()=>{
   if(phase!==step)return
   if(i===0){
    message.textContent=phase?'Esa cifra ya incluye el punto de partida. Vuelve a intentarlo.':'La expansión es una proyección. Busca la cifra que midió el equipo.'
    btn.setAttribute('aria-pressed','true')
    return
   }
   phase++
   choices.forEach(el=>{el.disabled=true;el.setAttribute('aria-pressed',String(el===btn))})
   find('.ab-eyebrow',quiz).textContent='Reto de evidencia · '+(phase+1)*10+'/30 puntos'
   if(phase===1){
    message.textContent='Bien. Son horas anualizadas a partir del tiempo medido durante el piloto.'
    review.hidden=false
    find('button',review).focus({preventScroll:true})
   } else {
    message.textContent='Exacto. Tu resumen está listo para compartir.'
    find('.quiz-summary').hidden=false
    find('[data-copy]',quiz).focus({preventScroll:true})
   }
  }))
 }
 show(0,all('.quiz-options button'));show(1,all('.quiz-review button'))
}
const form=find('#consulta')
if(form){
 const params=new URLSearchParams(location.search)
 const reason=find('#motivo'), note=find('#need')
 if([...reason.options].some(opt=>opt.value===params.get('motivo')))reason.value=params.get('motivo')
 const course=new Map([['excel','revisar duplicados en Excel'],['reuniones','convertir reuniones en tareas'],['proyectos','seguir proyectos con Apps Script']]).get(params.get('tema'))
 if(reason.value==='curso'){
 if(params.get('acceso')==='catalogo')note.value='Quisiera conocer el precio y la disponibilidad del catálogo completo por un mes, con pago único.'
 else if(course)note.value='Quisiera conocer el precio y la disponibilidad del minicurso para '+course+' con acceso individual por un mes.'
 }else if(reason.value==='webinar')note.value='Me gustaría conocer la fecha y el enlace del próximo webinar de IA y Excel.'
 else if(reason.value==='diagnostico'){
   note.value=new Map([['operaciones','Quisiera probar la preparación de informes en Operaciones y medir el tiempo de revisión.'],['rrhh','Quisiera preparar guías de bienvenida en Talento Humano y comprobar su calidad.'],['innovacion','Quisiera formar AI Champions para clasificar incidencias y revisar los errores.']]).get(params.get('area'))||''
 }
 const prefill=note.value
 reason.addEventListener('change',()=>{if(note.value===prefill)note.value=''})
 note.addEventListener('input',()=>note.setCustomValidity(''))
 form.addEventListener('submit',e=>{
  e.preventDefault()
  if(!note.value.trim()){note.setCustomValidity('Describe qué te gustaría conseguir.');note.reportValidity();return}
  find('#draft-text').textContent='Hola, Andrés. Mi interés es '+reason.selectedOptions[0].textContent.toLocaleLowerCase('es')+'.\n\n'+note.value.trim()
  form.hidden=true;find('#draft').hidden=false;find('#draft h2').focus()
 })
 find('#edit').onclick=()=>{form.hidden=false;find('#draft').hidden=true;note.focus()}
}
