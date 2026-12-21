import {ganar,resumen,mostrarPremio,descuento,cursos} from './ruta.js'
import {universo} from './universo.js'

const stages = [
  ['empresa','Conecta el proceso',30,'El primer paso es decidir qué dato entra y quién valida lo que sale.','/casos/empresas','biomar-sm'],
  ['prensa','La mesa de edición',40,'Separa el hecho publicado de la conclusión que alguien sacó.','https://www.guinnessworldrecords.com/world-records/781376-largest-ai-assistant-creation-workshop','guinness-sm'],
  ['publicacion','Lee la diferencia',50,'El informe GEM compara lo que perciben los expertos sobre las competencias de IA de los empleados.','https://uees.edu.ec/wp-content/uploads/2026/05/GEM-2025.pdf#page=67','gem-sm'],
  ['uso','Filtra el informe',60,'Una fórmula marca coincidencias. La decisión de borrar o conservar una fila requiere revisión.','/casos/empresas#biomar','equipo-sm'],
  ['voz','Supervisa el robot',70,'Anthony explica un prototipo para cargar notas. Aquí tú decides qué puede pasar a la revisión final.','/#testimonio','anthony']
]
const companies={
 uees:['Eureka · Certificados','Lista de alumnos','Validar los nombres','Generar borradores','Aprobación del área','cierre-sm','/casos/eureka'],
 biomar:['BioMar · Horas por área','Recibir la tabla','Unificar las horas','Calcular promedios','Revisar el gráfico','biomar-sm','/casos/empresas#biomar'],
 chilenita:['La Chilenita · Bot de prueba','Recibir pregunta','Buscar fuente interna','Proponer respuesta','Revisión del equipo','logo-chilenita','/casos/empresas#chilenita'],
 expoplaza:['Expoplaza · Taller de IA','Elegir una tarea','Reunir ejemplos','Crear un borrador','Comprobar los datos','expoplaza-sm','/casos/empresas#expoplaza'],
 metroexpress:['Metroexpress · Inventario','Registrar el bus','Verificar su código','Consultar inventario','Revisión del responsable','metroexpress-grafico','/casos/empresas#metroexpress'],
 nowsa:['Nowsa · Formación','Identificar una tarea','Acordar una métrica','Construir una prueba','Validar con el área','nowsa-grafico','/casos/empresas#nowsa'],
 sanmateo:['SanMateo · Liderazgo','Elegir un proceso','Crear una solución','Medir el resultado','Enseñar al equipo','sanmateo-grafico','/casos/empresas#sanmateo']
}
const idFor = key=>'escena:'+key
const earned = key=>!!resumen().hechos[idFor(key)]
const dialog=document.createElement('dialog')
dialog.className='laboratorio'
dialog.setAttribute('aria-labelledby','lab-title')
document.body.append(dialog)
const espacio=universo(dialog)
const dolares=c=>new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(c/100)
// Mismos precios ficticios de piloto.js, en centavos.
const rebajado=base=>base-Math.round(base*descuento(resumen().xp)/100)
let org='uees', scenario=0, speaker='anthony'
const filters=[
 {question:'Marca las dos filas con el mismo código.',prompt:'Pedidos ficticios · Compara los códigos, no los importes.',rows:[['A17','$12'],['B09','$23'],['C04','$15'],['A17','$19'],['D23','$23']],solution:'0,3',hint:'Revisa dónde aparece A17.',source:'/casos/empresas#biomar',image:'equipo-sm',lesson:'Compara fechas e importes antes de eliminar una fila marcada.'},
 {question:'¿Qué certificados apartarías?',prompt:'Cada envío necesita nombre completo y correo. Datos ficticios.',rows:[['Ana P.','Falta el correo'],['Luz Díaz','Listo'],['Sin nombre','Hay correo'],['Sara Paz','Listo']],solution:'0,2',hint:'Busca los campos que faltan en las filas 01 y 03.',source:'/casos/eureka',image:'cierre-sm',lesson:'Aísla las fichas incompletas. Prepara los borradores y pide al responsable que los revise antes de enviar.'},
 {question:'Encuentra el bus en dos rutas.',prompt:'Flota ficticia · Cada código admite una sola ruta en este turno.',rows:[['B-14','Norte'],['B-21','Sur'],['B-15','Sur'],['B-19','Este'],['B-21','Oeste']],solution:'1,4',hint:'Compara las asignaciones del bus B-21.',source:'/casos/empresas#metroexpress',image:'metroexpress-grafico',label:'Metroexpress',lesson:'El registro B-21 presenta un conflicto. Un responsable confirma la asignación antes de actualizar el inventario.'},
 {question:'¿Quién cumple el criterio?',prompt:'Ejemplo ficticio · Selecciona a quienes crearon al menos dos soluciones.',rows:[['Ana','1 solución'],['Teo','3 soluciones'],['Luz','2 soluciones'],['Juan','1 solución']],solution:'1,2',hint:'Las filas 02 y 03 cumplen el mínimo de dos.',source:'/casos/empresas#sanmateo',image:'sanmateo-grafico',label:'SanMateo',lesson:'Teo y Luz cumplen el criterio cuantitativo. Revisa sus soluciones antes de pedirles que enseñen al equipo.'}
]
const voices={
  jose:['Define el reto','José cuenta cómo trabajaban con problemas de empresas reales. En este ejemplo ficticio, prepara una tarea para el equipo.','Un objetivo útil define la entrada, el resultado y cómo verificarlo.'],
  anthony:[stages[4][1],stages[4][3],'El robot aparta las excepciones y un docente autoriza la carga. Ninguna nota se envió.'],
  jinkun:['Compara dos rutas','Jinkun habla de buscar la mejor forma de resolver un problema. Compara dos pilotos ficticios antes de elegir.','La solución más rápida pierde su ventaja si exige tantas correcciones. Mide el tiempo completo.']
}
const $=s=>dialog.querySelector(s)
const $$=s=>[...dialog.querySelectorAll(s)]
const flat=n=>String(n).padStart(2,'0')
const button=(label,attr='')=>'<button type="button" '+attr+'>'+label+'</button>'
function refresh(){
  const {xp}=resumen()
  document.querySelectorAll('[data-lab]').forEach(b=>{
    b.classList.toggle('hecho',earned(b.dataset.lab))
    b.title=earned(b.dataset.lab)?'Práctica completada. Puedes repetirla.':'Abrir práctica'
  })
  document.querySelectorAll('.vitrina-lista .v-titulo').forEach(t=>{
    let tag=t.querySelector('.v-oferta')
    if(!tag){tag=document.createElement('span');tag.className='v-oferta';t.append(tag)}
    tag.hidden=!descuento(xp)
    tag.innerHTML='<s>'+dolares(1200)+'</s> '+dolares(rebajado(1200))+' <small>precio ficticio</small>'
  })
  document.querySelectorAll('[data-ganado]').forEach(b=>{
    b.textContent=xp?xp+' XP · '+descuento(xp)+' % de descuento simulado':'Prueba una lección o simula tu compra'
  })
}
function recommendedCourses(){
  return '<div class="lab-cursos"><b>Tu catálogo, con '+descuento(resumen().xp)+' % menos</b>'+Object.entries(cursos).map(([id,c])=>
     '<a href="/cursos?tema='+id+'#opciones"><i class="arte-'+id+'" aria-hidden="true"></i><em>'+c.nombre+'</em><span><s>'+dolares(1200)+'</s> '+dolares(rebajado(1200))+'</span></a>'
   ).join('')+'<small>Precios ficticios. No se realiza ningún cobro.</small></div>'
}
function finish(key){
  const [,,xp]=stages.find(s=>s[0]===key), before=resumen(), done=earned(key)
  ganar({id:idFor(key),xp,texto:'Práctica completada',origen:$('.lab-juego'),ruta:'aprender'})
  const after=resumen()
  const next=stages.find(s=>!earned(s[0]))
  const pass=after.actual.n
  espacio.avanzar(1,2.4)
  dialog.classList.toggle('es-final',!next)
  $('.lab-juego').innerHTML=`<div class="lab-fin"><small>${done?'Práctica repetida':'¡Resuelto! +'+xp+' XP'}</small>
   <div class="marcador"><strong>${after.xp} XP</strong>
    <img src="/guias-pdf/Insignia-AB-${pass}.png" width="82" height="82" alt="Nivel ${pass} · ${after.actual.nombre}"></div>
   <meter aria-label="Progreso de la ruta" min="0" max="250" value="${Math.min(250,after.xp)}"></meter>
   <p>${key==='uso'?filters[scenario].lesson:key==='voz'?voices[speaker][2]:lessons[key]}</p>
   ${pass>1?button((pass>before.actual.n?'Descargar':'Ver')+' guía PDF e insignia PNG ↓','data-unlock'):''}
   ${next?button('Continuar · '+next[1]+' →','data-continue'):recommendedCourses()}
   <a href="/cursos#opciones">Ver catálogo · ${descuento(after.xp)} % de descuento simulado ↗</a>
   ${button('Repetir sin sumar XP','data-again')}</div>`
  $('[data-unlock]')?.addEventListener('click',()=>mostrarPremio(pass))
  $('[data-continue]')?.addEventListener('click',()=>openStage(next[0]))
  $('[data-again]').onclick=()=>openStage(key)
  $('.lab-fin button, .lab-fin a').focus({preventScroll:true})
  dialog.scrollTop=0
  dialog.querySelectorAll('[data-select-stage]').forEach((b,i)=>b.classList.toggle('hecho',earned(stages[i][0])))
}
const lessons={
 empresa:'Ya tienes una secuencia que puedes probar con un ejemplo pequeño. Conserva la validación humana.',
 prensa:'El récord pertenece a la UEES. El artículo de Andrés explica su papel de cofacilitador.',
 publicacion:'La diferencia es de 0,50 puntos. La encuesta mide percepciones de expertos, no una mejora de productividad.',

}
function message(s){$('.lab-status').textContent=s}
function startCompany(){
  const items=companies[org].slice(1,5),order=[2,0,3,1]
  let n=0
  $('.lab-juego').innerHTML=`<h3>${companies[org][0]}</h3><p>Arma el flujo en orden. Empieza con la entrada.</p>
  <ol class="cables">${items.map((_,i)=>'<li>'+flat(i+1)+'</li>').join('')}</ol>
  <div class="piezas">${order.map(i=>button(items[i],'data-pieza="'+i+'"')).join('')}</div><p class="lab-status" role="status"></p>`
  $$('[data-pieza]').forEach(b=>b.onclick=()=>{
    if(+b.dataset.pieza!==n)return message(['Primero necesitas la entrada.','Prepara o verifica los datos antes de usarlos.','Elige la operación que produce el resultado.','Cierra con la revisión.'][n])
    const cell=$$('.cables li')[n]
    cell.textContent=items[n++];cell.classList.add('on');b.disabled=true;message('')
    espacio.avanzar(n/items.length)
    if(n===items.length)finish('empresa')
  })
}
function startPress(){
  const claims=[
   ['El taller reunió a 495 participantes.',true,'Guinness documenta esa cifra.'],
   ['Andrés obtuvo el récord a título personal.',false,'La institución reconocida fue la UEES.'],
   ['Las 495 personas obtuvieron certificaciones de IA.',false,'La asistencia al taller no demuestra una certificación.'],
   ['Andrés y Juan Simón Isidro facilitaron el taller.',true,'Andrés lo relata en Punto de Vista.']
  ]
  let i=0
  const render=()=>{
    $('.lab-juego').innerHTML=`<div class="recorte"><small>Verificación / ${i+1} de 4</small><h3>${claims[i][0]}</h3></div>
      <div class="prensa-voto">${button('Descartar','data-truth="0"')}${button('Publicar','data-truth="1"')}</div><p role="status" class="lab-status"></p>`
    $$('[data-truth]').forEach(b=>b.onclick=()=>{
      if(Boolean(Number(b.dataset.truth))!==claims[i][1])return message(claims[i][2]+' Intenta de nuevo.')
      const note=claims[i][2]
      espacio.avanzar((i+1)/claims.length)
      if(++i===claims.length)return finish('prensa')
      render();message('Bien. '+note)
      $('.prensa-voto button').focus({preventScroll:true})
    })
  }
  render()
}
function startReport(){
  $('.lab-juego').innerHTML=`<h3>GEM Ecuador 2025</h3><p>Competencias en IA · Tabla 13</p>
    <div class="medicion"><span>Ecuador <b>5,04</b></span><i style="width:84%"></i>
    <span>Promedio regional <b>4,54</b></span><i style="width:75.67%"></i></div>
    <label>¿Cuántos puntos separan ambas barras?
    <input aria-label="Diferencia en puntos" type="range" min="0" max="100" step="5" value="0"></label>
    <output>0,00 puntos</output>${button('Verificar diferencia','data-verify')}<p role="status" class="lab-status"></p>`
  const input=$('input')
  input.oninput=()=>{espacio.avanzar(Number(input.value)/100,.15);$('output').textContent=(Number(input.value)/100).toFixed(2).replace('.',',')+' puntos'}
  $('[data-verify]').onclick=()=>input.value==='50'?finish('publicacion'):message('Resta 4,54 a 5,04. Mueve el control '+(+input.value<50?'a la derecha.':'a la izquierda.'))
}
function startFilter(){
  const f=filters[scenario]
  $('.lab-juego').innerHTML=`<h3>${f.question}</h3><p>${f.prompt}</p>
  <div class="filas">${f.rows.map(([id,v],i)=>button('<span>'+flat(i+1)+'</span><b>'+id+'</b><span>'+v+'</span>','aria-pressed="false" data-row-id="'+i+'"')).join('')}</div>
  ${button('Verificar selección','data-filter')}<p role="status" class="lab-status"></p>`
  $$('[data-row-id]').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));espacio.avanzar($$('.filas [aria-pressed=true]').length/f.rows.length,.5)})
  $('[data-filter]').onclick=()=>$$('.filas [aria-pressed=true]').map(b=>b.dataset.rowId).join()===f.solution?finish('uso'):message(f.hint)
}
function startBrief(){
  const choices=[
    ['Entrada','Notas de la reunión','Una oficina',0],
    ['Resultado','Ser más ágil','Lista de tareas',1],
    ['Control','Revisar las fechas','Confiar en el texto',0]
  ]
  $('.lab-juego').innerHTML=`<h3>De la reunión al trabajo</h3><p>Elige una opción de cada fila.</p>
    <div class="brief">${choices.map(([label,a,b])=>'<fieldset><legend>'+label+'</legend>'+[a,b].map((v,i)=>button(v,'aria-pressed="false" data-part="'+i+'"')).join('')+'</fieldset>').join('')}</div>
    ${button('Revisar el encargo','data-brief')}<p role="status" class="lab-status"></p>`
  const rows=$$('fieldset')
  rows.forEach(row=>row.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    row.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',String(k===b)))
  }))
  $('[data-brief]').onclick=()=>{
    const error=rows.findIndex((r,i)=>r.querySelector('[aria-pressed=true]')?.dataset.part!==String(choices[i][3]))
    if(error===-1)return finish('voz')
    message(['¿Qué material recibe el equipo?','Elige un resultado que puedas entregar.','Comprueba las fechas con las notas originales.'][error])
  }
}
function startCompare(){
  $('.lab-juego').innerHTML=`<h3>¿Qué piloto toma menos tiempo?</h3>
    <p>Activa la revisión para comparar el tiempo total por informe.</p>
    <div class="carreras"><div><b>A</b><i></i><span>4 min</span></div><div><b>B</b><i></i><span>7 min</span></div></div>
    ${button('Incluir correcciones','aria-pressed="false" data-times')}
    <div class="prensa-voto">${button('Elegir A','data-path="a"')}${button('Elegir B','data-path="b"')}</div><p class="lab-status" role="status"></p>`
  const times=$('[data-times]')
  times.onclick=()=>{
    const on=times.getAttribute('aria-pressed')!=='true'
    times.setAttribute('aria-pressed',String(on))
    $('.carreras').classList.toggle('sumar',on)
    $$('.carreras span').forEach((t,i)=>t.textContent=(on?['12','9']:['4','7'])[i]+' min')
    message(on?'Revisión añadida. A suma 8 minutos y B suma 2.':'Solo ves el tiempo de preparación.')
  }
  $$('[data-path]').forEach(b=>b.onclick=()=>{
    if(times.getAttribute('aria-pressed')!=='true')return message('Incluye primero las correcciones.')
    if(b.dataset.path==='b')return finish('voz')
    message('Compara los totales de ambas barras.')
  })
}
function startVoice(){
  ;({anthony:startRobot,jose:startBrief,jinkun:startCompare})[speaker]()
}
function startRobot(){
  const batch=[['A01',8],['A02',12],['A03','—'],['A04',9]]
  let n=0
  $('.lab-juego').innerHTML=`<h3>Carga de notas</h3><p>Solo pasan a la bandeja del docente notas entre 0 y 10. Datos ficticios.</p>
    <div class="robot"></div><div class="prensa-voto">${button('Apartar','data-bot="0"')}${button('Pasar al docente','data-bot="1"')}</div><p class="lab-status" role="status"></p>`
  function row(){
    $('.robot').innerHTML='<small>Registro '+batch[n][0]+'</small><strong>'+batch[n][1]+'</strong><span>'+flat(n+1)+' / 04</span>'
  }
  row()
  $$('[data-bot]').forEach(b=>b.onclick=()=>{
    const v=batch[n][1], correct=Number.isFinite(v)&&v>=0&&v<=10
    if(Boolean(+b.dataset.bot)!==correct)return message(correct?'Esta nota está dentro de la escala.':'Una nota vacía o fuera de escala se aparta.')
    if(++n===batch.length)return finish('voz')
    espacio.avanzar(n/batch.length)
    message(correct?'Lista para revisión.':'Excepción apartada.');row()
  })
}
function openStage(key){
  const stage=stages.find(s=>s[0]===key)
  if(!stage)return
  let [,title,xp,desc,source,image]=stage
  if(key==='empresa'){image=companies[org][5];source=companies[org][6]}
  if(key==='uso'){
    image=filters[scenario].image
    source=filters[scenario].source
    if(scenario>0)desc='Una regla detecta excepciones. Comprueba el resultado antes de confiar en la selección.'
  }
  if(key==='voz'){
    title=voices[speaker][0]
    desc=voices[speaker][1]
    image=speaker
  }
  $('audio')?.pause()
  dialog.dataset.stage=key
  dialog.classList.remove('es-final')
  dialog.innerHTML=`<div class="lab-bar"><strong>AB / Práctica guiada</strong>
   <button class="lab-close" aria-label="Cerrar práctica">×</button></div>
   <div class="lab-body">
    <div class="lab-evidencia">${image.endsWith('-grafico')?'<div class="fondo-grafico">'+(key==='uso'?filters[scenario].label:companies[org][0].split(' · ')[0])+'</div>':'<img src="/media/'+image+'.webp" alt="">'}
     <div><small>${earned(key)?'Completada':xp+' XP'} · ${key==='empresa'?'Simulación':key==='publicacion'?'Investigación':'Lección'}</small>
     <h2 id="lab-title">${title}</h2><p>${desc}</p><a href="${source}" ${source.startsWith('https:')?'target="_blank" rel="noopener"':''}>Consultar evidencia ↗</a>
     ${key==='voz'?'<audio aria-label="Escuchar testimonio" controls preload="metadata" src="/media/'+speaker+'.mp4"></audio>':''}</div></div>
    <div class="lab-juego"></div></div>
    <nav aria-label="Prácticas de evidencia">${stages.map(([k,label],i)=>button(flat(i+1)+' '+(k==='voz'?voices[speaker][0]:label),'data-select-stage="'+k+'" class="'+(earned(k)?'hecho':'')+'" aria-pressed="'+(k===key)+'"')).join('')}</nav>`
  $('.lab-close').onclick=()=>dialog.close()
  $$('.lab-evidencia a').forEach(a=>a.onclick=()=>{if(!a.target)dialog.close()})
  $$('[data-select-stage]').forEach(b=>b.onclick=()=>openStage(b.dataset.selectStage))
  ;({empresa:startCompany,prensa:startPress,publicacion:startReport,uso:startFilter,voz:startVoice})[key]()
  if(!dialog.open)dialog.showModal()
  espacio.abrir(key)
  if($('audio'))espacio.escuchar($('audio'))
  const nav=$('nav'),active=$('nav [aria-pressed=true]')
  nav.scrollLeft=active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.offsetWidth)/2
  $('.lab-close').focus({preventScroll:true})
  dialog.scrollTop=0
}
dialog.addEventListener('close',()=>{$('audio')?.pause()})
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
document.querySelectorAll('[data-lab]').forEach(b=>{
  b.hidden=false
  b.onclick=()=>{
    // El portal se abre desde el botón que se pulsó.
    const r=b.getBoundingClientRect()
    dialog.style.setProperty('--px',Math.round(r.left+r.width/2)+'px')
    dialog.style.setProperty('--py',Math.round(r.top+r.height/2)+'px')
    const pin=document.querySelector('[data-org][aria-pressed=true]')
    const client=b.dataset.client||['uees','biomar','chilenita','expoplaza'][pin?.dataset.org]
    org=Object.hasOwn(companies,client)?client:'uees'
    speaker=Object.hasOwn(voices,b.dataset.speaker)?b.dataset.speaker:'anthony'
    scenario=filters[Number(b.dataset.scenario)]?Number(b.dataset.scenario):0
    openStage(b.dataset.lab)
  }
})
refresh()
document.addEventListener('ab:ruta',refresh)
window.addEventListener('pageshow',refresh)

