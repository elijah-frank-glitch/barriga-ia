import {ciudad} from './guayas.js'
import land from './continentes.js'

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
const pins = [...document.querySelectorAll('[data-org]')]
const cards = [...document.querySelectorAll('.resultado')]
const reset = document.querySelector('[data-reset]')
const hint = document.querySelector('.geo-hint')
const canvas = document.querySelector('.esfera canvas')
const city=document.querySelector('canvas.local')
const tools=document.querySelector('.map-tools')
const view=document.querySelector('.vistas')
const refresh=ciudad(city,pins,()=>current,quiet)
let current = 0
let centerMap = () => {}
function show(index, recenter = true) {
  current = (index + pins.length) % pins.length
  cards.forEach((card, i) => {
    card.hidden = current !== i
    pins[i].setAttribute('aria-pressed', String(current === i))
  })
  document.querySelector('[data-position]').textContent = '0' + (current+1) + ' / 0' + pins.length
  document.querySelectorAll('.zona a').forEach((a,i)=>a.hidden=i!==current)
  if (recenter && !canvas.hidden) centerMap()
  if (recenter) refresh?.volar(current)
  refresh?.()
}
pins.forEach((a,i) => {
  a.setAttribute('role','button')
  a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    show(i)
    const footer=document.querySelector('.pie-mapa')
    if(footer.getBoundingClientRect().bottom>innerHeight){
      footer.scrollIntoView({block:'end',behavior:quiet.matches?'instant':'smooth'})
    }
  })
  a.addEventListener('keydown',e=>{
    if (e.key === ' ') { e.preventDefault(); show(i) }
    const dir = {ArrowLeft:-1,ArrowRight:1}[e.key]
    if (dir) { e.preventDefault(); show(i+dir); pins[current].focus() }
  })
})
document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => show(current + Number(b.dataset.step)))
document.querySelector('.turn').hidden = false
show(0,false)

// En la vista mundial solo se marca Ecuador. La maqueta de Guayas usa cuatro referencias locales.
function globe(ctx) {
  const deg = Math.PI/180, raw = atob(land)
  const points = []
  let i = 0
  for(let lat=-89;lat<=89;lat++) {
    const c=Math.cos(lat*deg), count=Math.round(360*c)
    for(let k=0;k<count;k++,i++) {
      if(!(raw.charCodeAt(i>>3)&(1<<(i%8)))) continue
      const lon=((k+.5)*360/count-180)*deg
      points.push(c*Math.sin(lon),Math.sin(lat*deg),c*Math.cos(lon))
    }
  }
  const home=-64
  let lon=home, offset=0, active=false, frame=0, start, spin=0, last=0, down
  const r=268, cx=340, cy=340, tilt=10*deg
  const cos=Math.cos(tilt), sin=Math.sin(tilt)
  function paint(t) {
    frame=0
    if(!active) return
    if (!down && !quiet.matches && reset.hidden && t-last<32) return schedule()
    const elapsed=Math.min(45,t-last)
    last=t
    if(!quiet.matches && !down && reset.hidden) {
      spin+=elapsed*.00068
      offset=5*Math.sin(spin)
    }
    const rot=(lon+offset)*deg, a=Math.cos(rot), b=Math.sin(rot)
    const project=(x,y)=>{
      const l=x*deg-rot, p=y*deg, c=Math.cos(p), s=Math.sin(p), z=Math.cos(l)*c
      return [cx+r*Math.sin(l)*c,cy-r*(s*cos-z*sin),z*cos+s*sin]
    }
    ctx.clearRect(0,0,680,680)
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx,cy,r,0,Math.PI*2)
    const ocean=ctx.createRadialGradient(200,180,5,345,338,r+12)
    ocean.addColorStop(0,'#4d4d4d')
    ocean.addColorStop(.67,'#282828')
    ocean.addColorStop(.94,'#171717')
    ocean.addColorStop(1,'#686868')
    ctx.fillStyle=ocean
    ctx.fill()
    ctx.lineWidth=1
    ctx.strokeStyle='#d1d1d170'
    ctx.stroke()
    ctx.clip()
    ctx.beginPath()
    function meridian(x,y,k,l,n) {
      let drawing=false
      for(let j=0;j<=n;j++){
        const [u,v,z]=project(x+j*k,y+j*l)
        if(z>0) drawing?ctx.lineTo(u,v):ctx.moveTo(u,v)
        drawing=z>0
      }
    }
    for(let x=0;x<360;x+=15)meridian(x,-90,0,3,60)
    for(let y=-75;y<=75;y+=15)meridian(-180,y,3,0,120)
    ctx.strokeStyle='#e0e0e024';ctx.lineWidth=.7;ctx.stroke()
    ctx.fillStyle='#cccccc'
    for(let j=0;j<points.length;j+=3){
      const x=points[j], y=points[j+1], z=points[j+2], v=x*b+z*a
      const depth=v*cos+y*sin
      if(depth<=0)continue
      const size=1.1+depth*1.55
      ctx.globalAlpha=.24+.72*depth
      ctx.fillRect(cx+(x*a-z*b)*r-size/2,cy-(y*cos-v*sin)*r-size/2,size,size)
    }
    ctx.globalAlpha=1
    ctx.restore()
    const [u,v,z]=project(-78.5,-1.5)
    if(z>0) {
      if(reset.hidden) {
        const pin=pins[current], factor=680/canvas.clientWidth
        const x=(pin.offsetLeft+pin.offsetWidth/2)*factor, y=(pin.offsetTop+pin.offsetHeight/2)*factor
        ctx.save()
        ctx.strokeStyle='#d6d6d6'
        ctx.lineWidth=1.6
        ctx.setLineDash([4,5])
        ctx.lineDashOffset=quiet.matches ? 0 : -spin*32
        ctx.beginPath()
        ctx.moveTo(u,v)
        ctx.quadraticCurveTo(u+(x-u)*.7,v+(y-v)*.1-45,x,y)
        ctx.stroke()
        ctx.restore()
      }
      const mark=(radius,fill)=>{
        ctx.beginPath();ctx.arc(u,v,radius,0,Math.PI*2)
        ctx.fillStyle=fill;ctx.fill()
      }
      mark(21,'#b9b9b933');mark(13,'#b9b9b977');mark(7,'#b9b9b9');mark(3.5,'#fff')
      ctx.beginPath();ctx.moveTo(u-9,v);ctx.lineTo(u-35,v+22);ctx.lineTo(u-127,v+22)
      ctx.lineWidth=1.2;ctx.strokeStyle='#e0e0e0';ctx.stroke()
      ctx.font=canvas.clientWidth<440?'650 19px DM, sans-serif':'600 14px DM, sans-serif';ctx.fillStyle='#f4f4f4'
      ctx.fillText('ECUADOR',u-124,v+15)
    }
    if(!quiet.matches && !down && reset.hidden && spin<Math.PI) schedule()
  }
  function schedule(){ if(!frame && active) frame=requestAnimationFrame(paint) }
  function size(){
    const dim=Math.min(1500,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio)))
    if(dim>0 && canvas.width!==dim) {
      canvas.width=canvas.height=dim
      ctx.setTransform(dim/680,0,0,dim/680,0,0)
    }
    schedule()
  }
  new ResizeObserver(size).observe(canvas)
  new IntersectionObserver(([e])=>{active=e.isIntersecting;size()}).observe(canvas)
  quiet.addEventListener('change',schedule)
  centerMap=()=>{
    reset.hidden=true;hint.hidden=false
    lon=home;offset=spin=0;schedule()
  }
  reset.onclick=centerMap
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return
    start=lon+offset
    down={x:e.clientX,id:e.pointerId}
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(!down||down.id!==e.pointerId)return
    const dx=e.clientX-down.x
    if(Math.abs(dx)<3 && reset.hidden)return
    reset.hidden=false;hint.hidden=true
    lon=start-dx*200/canvas.clientWidth
    offset=0;schedule()
  })
  canvas.addEventListener('lostpointercapture',()=>{down=null;schedule()})
}
view.hidden=tools.hidden=false
view.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
  const local=btn.dataset.mapa==='local'
  document.querySelector('.map-head h2').textContent=local?'IA en Guayas':'Ecuador'
  canvas.hidden=local
  canvas.parentElement.classList.toggle('mundial',!local)
  city.hidden=tools.hidden=!local
  hint.parentElement.hidden=local
  view.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  if(local)refresh?.()
  else centerMap()
})
const ctx=canvas.getContext('2d')
if(ctx) {
  globe(ctx)
  hint.textContent="Gira el globo o elige un logo"
  canvas.classList.add('ready')
}

// The line moves with the reading position. All four captions remain in the document.
const story=document.querySelector('.historia')
const steps=[...story.querySelectorAll('li')]
const photos=[...story.querySelectorAll('.negativos img')]
let pending=false
function update(){
  pending=false
  const hero=document.querySelector('.identidad')
  if(!quiet.matches && scrollY < innerHeight*1.5)hero.style.setProperty('--avance',Math.min(1,scrollY/hero.offsetHeight))
  const bounds=story.getBoundingClientRect()
  if(bounds.top>innerHeight || bounds.bottom<0)return
  const mid=innerHeight*.5
  const rects=steps.map(s=>s.getBoundingClientRect())
  let index=0
  rects.forEach((r,i)=>{if(r.top<=mid)index=i})
  photos.forEach((img,i)=>img.classList.toggle('actual',index===i))
  steps.forEach((li,i)=>li.classList.toggle('actual',i===index))
  story.style.setProperty('--progress', Math.min(1,Math.max(0,(mid-bounds.top)/bounds.height)))
}
function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',queue)
update()


