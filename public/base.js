const find = (s,root=document)=>root.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const menu = find('.mobile-menu')
const nav = find('#main-menu')
const toggle = (on)=>{
 menu.setAttribute('aria-expanded',String(on))
 menu.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú')
 nav.classList.toggle('is-open',on)
}
menu.addEventListener('click',()=>{
 const open=menu.getAttribute('aria-expanded')!=='true'
 toggle(open)
 if(open) nav.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) toggle(false) })
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('is-open')){toggle(false);menu.focus()}
})
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))toggle(false)})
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
const logro=detail=>document.dispatchEvent(new CustomEvent('ab:logro',{detail}))
find('#clear-data')?.addEventListener('click',()=>{
 try{sessionStorage.removeItem('ab:reto');find('#cleared').textContent='El avance local se ha borrado.'}
 catch{find('#cleared').textContent='El almacenamiento no está disponible en este navegador.'}
})
for(const el of all('.ab-quiz [data-copy], #draft [data-copy]')){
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
   find('.ab-eyebrow',quiz).textContent='Reto de evidencia · paso '+Math.min(phase+1,2)+' de 2 · +30 XP al terminar'
   if(phase===1){
    message.textContent='Bien. Son horas anualizadas a partir del tiempo medido durante el piloto.'
    review.hidden=false
    find('button',review).focus({preventScroll:true})
   } else {
    message.textContent='Exacto. Tu resumen está listo para compartir.'
    logro({id:'evidencia:eureka',xp:30,texto:'Leíste la evidencia como gerente',origen:btn,ruta:'equipo'})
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
  const topic=reason.selectedOptions[0].textContent
  find('#draft-text').textContent='Hola, Andrés. Me interesa '+topic.charAt(0).toLocaleLowerCase('es')+topic.slice(1)+'.\n\n'+note.value.trim()
  form.hidden=true;find('#draft').hidden=false;find('#draft h2').focus()
 })
 find('#edit').onclick=()=>{form.hidden=false;find('#draft').hidden=true;note.focus()}
}
