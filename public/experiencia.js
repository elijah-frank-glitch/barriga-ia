const quiet=matchMedia('(prefers-reduced-motion: reduce)')
const wide=matchMedia('(min-width:941px)')
function carousel(type, selector){
 const list=document.querySelector(selector)
 if(!list)return
 const nodes=[...list.children], vertical=type==='voices', count=nodes.length
 const controls=document.querySelector('[data-arrows="'+type+'"]')
 controls.hidden=false
 let active=vertical?0:wide.matches?1:0
 let viaje=0
 const llegar=()=>{clearTimeout(viaje);viaje=0}
 const circular=()=>!vertical&&wide.matches
 const show=()=>{
   list.classList.toggle('enhanced',circular())
   nodes.forEach((node,i)=>{
     const slot=(i-active+count+2)%count-2
     node.style.setProperty('--slot',slot)
     node.style.setProperty('--dist',Math.abs(slot))
     node.style.setProperty('--front',4-Math.abs(slot))
     node.inert=circular()&&Math.abs(slot)>1
     node.classList.toggle('selected',active===i)
     if(node.inert)node.querySelector('details')?.removeAttribute('open')
   })
   if(vertical){
     document.querySelector('[data-voice-counter]').textContent='0'+(active+1)+' / 0'+count
     const btn=document.querySelector('.vertical [data-lab]')
     btn.dataset.speaker=nodes[active].querySelector('[data-video]').dataset.video
     btn.querySelector('span').textContent=['Definir el reto','Probar el robot','Comparar rutas'][active]
   }
 }
 function move(dir){
   active=(active+dir+count)%count
   if(!circular()){
     const n=nodes[active], r=list.getBoundingClientRect(), target=n.getBoundingClientRect()
     // Posición absoluta: scrollBy se detiene en cada tarjeta y no permite pasar de la primera a la última.
     llegar();viaje=setTimeout(llegar,1000)
     list.scrollTo({left:vertical?0:list.scrollLeft+target.left-r.left-(list.clientWidth-target.width)/2,top:vertical?list.scrollTop+target.top-r.top:0,behavior:quiet.matches?'instant':'smooth'})
   }
   show()
 }
 controls.querySelectorAll('button').forEach(b=>b.onclick=()=>move(Number(b.dataset.dir)))
 list.addEventListener('scroll',()=>{
   if(circular()||viaje)return
   const r=list.getBoundingClientRect()
   let d=Infinity
   nodes.forEach((n,i)=>{
     const t=n.getBoundingClientRect()
     const dx=Math.abs(vertical?t.top-r.top:t.left-r.left+(t.width-list.clientWidth)/2)
     if(dx<d){active=i;d=dx}
   })
   show()
 },{passive:true})
 list.addEventListener('scrollend',llegar)
 for(const gesto of ['wheel','touchstart'])list.addEventListener(gesto,llegar,{passive:true})
 list.addEventListener('keydown',e=>{
   const dir=vertical?{ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1}
   if(dir[e.key]){e.preventDefault();move(dir[e.key]);nodes[active].querySelector('summary,a')?.focus({preventScroll:true})}
 })
 list.addEventListener('click',e=>{
   if(!circular()||e.target.closest('a,summary'))return
   const idx=nodes.indexOf(e.target.closest('article'))
   if(idx>=0)move(idx-active)
 })
 wide.addEventListener('change',()=>move(0))
 show()
}
carousel('press','.titulares')
carousel('voices','.pelicula')

const scenarios=[...document.querySelectorAll('.mesa [data-uso]')]
const playUse=document.querySelector('.mesa [data-lab]')
scenarios.forEach((el,i)=>el.addEventListener('toggle',()=>{
  if(!el.open)return
  playUse.dataset.scenario=i
  playUse.querySelector('span').textContent=['Detectar duplicados','Revisar envíos','Revisar la flota','Buscar líderes'][i]
  document.querySelector('.mini-plano').dataset.show=i
}))

const album=document.querySelector('.album')
if(album){
  const photos=[...album.querySelectorAll('img')]
  const turn=album.querySelector('button')
  let actual=0
  function choose(i){
    actual=i
    photos.forEach((p,j)=>{
      const pos=(j-i+photos.length)%photos.length
      p.style.setProperty('--orden',pos)
      p.setAttribute('aria-hidden',String(pos!==0))
    })
    turn.setAttribute('aria-label',photos[i].alt+'. Ver foto siguiente')
  }
  choose(0)
  turn.hidden=false
  turn.onclick=()=>choose((actual+1)%photos.length)
  document.querySelectorAll('.facetas details').forEach((d,i)=>d.ontoggle=()=>{if(d.open)choose(i)})
}
const moving=[...document.querySelectorAll('.mini-plano,.caso-arte,.ab-story-img,.ab-list a,.ac-art,.geo-galeria figure,.ab-numbers details,.ab-sources,.marca-hito,.ac-session,.ab-next,.ac-navline,.contact-grid>div,.ab-practice,.ac-lab,.geo-respuesta,.ab-privacy h2')]
if(!quiet.matches && moving.length){
 const obs=new IntersectionObserver(es=>{
   for(const entry of es)if(entry.isIntersecting){
     entry.target.classList.add('entra')
     obs.unobserve(entry.target)
   }
 },{threshold:.12})
 moving.forEach(e=>obs.observe(e))
}
document.querySelectorAll('.ab-story-img,.caso-arte,.ac-art').forEach(el=>{
 if(quiet.matches||!matchMedia('(pointer:fine)').matches)return
 el.onpointermove=e=>{
  const r=el.getBoundingClientRect()
  el.style.setProperty('--x',((e.clientX-r.left)/r.width-.5).toFixed(2))
  el.style.setProperty('--y',((e.clientY-r.top)/r.height-.5).toFixed(2))
 }
 el.onpointerleave=()=>{el.style.setProperty('--x',0);el.style.setProperty('--y',0)}
})

