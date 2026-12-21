import blocks from './relieve.js'

// Cartografía OSM del continuo urbano. Cada punto indica una zona aproximada.
// x e y del mapa se expresan en unidades de una textura de 2.000 × 2.000.
const zones = [
  [-79.86451,-2.13361],[-79.81003,-2.20738],[-79.895,-2.19],[-79.88709,-2.15859]
]
export function ciudad(canvas,pins,selected,quiet){
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const map=new Image()
  const scene=canvas.parentElement
  const spin=document.querySelector('[data-spin]')
  const heading=document.querySelector('[data-bearing]')
  let angle=-.26, moving=!quiet.matches, visible=false, last=0, frame=0, drag=null
  let zoom=1, fx=0, fy=0, zt=1, tx=0, ty=0, nace=0, vuelta=0
  const lugar=i=>[(zones[i][0]+79.855)*2000/.216,-(zones[i][1]+2.174)*2000/.216]
  const dentro=(a,b)=>((a-500)/427)**2+((b-505)/297)**2<1
  function project(x,y,c,s){
    x=(x-fx)*zoom;y=(y-fy)*zoom
    return [(x*c-y*s)*.429+500,(x*s+y*c)*.298+505]
  }
  function refresh(){
    if(!frame && visible && !canvas.hidden && map.naturalWidth)frame=requestAnimationFrame(draw)
  }
  function draw(t){
    frame=0
    if(!visible||canvas.hidden)return
    if(t-last<40 && moving && !drag)return refresh()
    if(!nace)nace=t
    const viaja=Math.abs(zt-zoom)>.002||Math.abs(tx-fx)+Math.abs(ty-fy)>.4
    if(quiet.matches){zoom=zt;fx=tx;fy=ty}
    else if(viaja){const k=1-Math.pow(.9965,Math.min(60,t-last||16));zoom+=(zt-zoom)*k;fx+=(tx-fx)*k;fy+=(ty-fy)*k}
    if(moving&&!drag)angle+=Math.min(t-last,65)*.000128
    last=t
    const c=Math.cos(angle),s=Math.sin(angle)
    const dim=Math.min(Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)),1800)
    if(!dim)return
    if(canvas.width!==dim){canvas.width=dim;canvas.height=Math.round(dim*.83)}
    ctx.setTransform(dim/1000,0,0,dim/1000,0,0)
    ctx.clearRect(0,0,1000,830)
    ctx.save()
    ctx.translate(500,505)
    ctx.scale(1,.695)
    ctx.fillStyle='#181818'
    ctx.beginPath();ctx.arc(0,18,427,0,Math.PI*2);ctx.fill()
    ctx.rotate(angle)
    ctx.beginPath();ctx.arc(0,0,427,0,Math.PI*2);ctx.clip()
    ctx.scale(zoom,zoom);ctx.translate(-fx*.429,-fy*.429)
    ctx.drawImage(map,-429,-429,858,858)
    ctx.restore()
    // Volúmenes de maqueta, sin atribuir alturas a edificios reales.
    const [ox,oy]=lugar(selected()), onda=quiet.matches?-999:(t%5200)/5200*1500, esc=Math.sqrt(zoom)
    for(const [x,y,h] of blocks){
      const [a,b]=project(x,y,c,s)
      if(!dentro(a,b))continue
      const d=Math.hypot(x-ox,y-oy), crece=quiet.matches?1:Math.min(1,Math.max(0,(t-nace-d*1.1)/700))
      const w=(4+h*.035)*esc, height=h*.34*esc*crece*(1+1.5*Math.exp(-(((d-onda)/70)**2)))
      ctx.fillStyle='#626262';ctx.fillRect(a,b-height,w,height)
      ctx.fillStyle='#aaa';ctx.fillRect(a,b-height,w*.52,height)
      ctx.fillStyle='#fff';ctx.fillRect(a,b-height,w,2.4)
    }
    if(onda>0){
      const [a,b]=project(ox,oy,c,s)
      ctx.save();ctx.beginPath();ctx.ellipse(500,505,427,297,0,0,Math.PI*2);ctx.clip()
      ctx.beginPath();ctx.ellipse(a,b,onda*.429*zoom,onda*.298*zoom,0,0,Math.PI*2)
      ctx.strokeStyle='rgba(17,17,17,'+Math.max(0,.55-onda/1500*.55)+')';ctx.lineWidth=2.4;ctx.stroke();ctx.restore()
    }
    ctx.beginPath()
    ctx.ellipse(500,505,444,310,0,0,Math.PI*2)
    ctx.strokeStyle='#777';ctx.lineWidth=1;ctx.stroke()
    for(let j=0;j<72;j++){
      const theta=angle+j*Math.PI/36
      const r=j%9===0?462:451
      ctx.beginPath();ctx.moveTo(500+Math.sin(theta)*444,505-Math.cos(theta)*310)
      ctx.lineTo(500+Math.sin(theta)*r,505-Math.cos(theta)*r*.698);ctx.stroke()
    }
    const [nx,ny]=project(0,-1098,c,s)
    ctx.font='600 19px DM, Arial';ctx.fillStyle='#111';ctx.textAlign='center'
    const scale=1000/scene.clientWidth
    // El norte se oculta mientras pasa por detrás de un logo.
    const tapado=pins.some(p=>Math.abs((p.offsetLeft+p.offsetWidth/2)*scale-nx)<p.offsetWidth*scale/2+16&&Math.abs((p.offsetTop+p.offsetHeight/2)*scale-ny)<p.offsetHeight*scale/2+16)
    if(!tapado)ctx.fillText('N',nx,ny+6)
    for(const i of [0,1,2,3].sort((a,b)=>Number(a===selected())-Number(b===selected()))){
      const [x,y]=project(...lugar(i),c,s)
      if(!dentro(x,y))continue
      const pin=pins[i], main=i===selected()
      const a=(pin.offsetLeft+pin.offsetWidth/2)*scale,b=(pin.offsetTop+pin.offsetHeight/2)*scale
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-40);ctx.lineTo(a,b)
      ctx.strokeStyle='#fff';ctx.lineWidth=main?7:4;ctx.stroke()
      ctx.strokeStyle=main?'#060606':'#626262';ctx.lineWidth=main?3:1.6;ctx.stroke()
      ctx.beginPath();ctx.arc(x,y,main?11:7,0,Math.PI*2);ctx.fillStyle='#111';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()
      if(main){ctx.beginPath();ctx.arc(x,y,20,0,Math.PI*2);ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke()}
    }
    heading.textContent=String((Math.round(360+angle*180/Math.PI)%360+360)%360).padStart(3,'0')+'°'
    if(moving||viaja||(!quiet.matches&&t-nace<2600))refresh()
  }
  function setMotion(on){
    moving=on
    spin.textContent=on?'Ⅱ  Pausar':'▷  Girar'
    spin.setAttribute('aria-label',on?'Pausar rotación':'Girar mapa')
    refresh()
  }
  setMotion(moving)
  spin.onclick=()=>setMotion(!moving)
  quiet.addEventListener('change',()=>setMotion(!quiet.matches))
  document.querySelectorAll('[data-yaw]').forEach(b=>b.onclick=()=>{
    setMotion(false);angle+=Number(b.dataset.yaw)*Math.PI/6;refresh()
  })
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return
    drag={x:e.clientX,angle,id:e.pointerId}
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    setMotion(false);angle=drag.angle+(e.clientX-drag.x)*5/canvas.clientWidth;refresh()
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null;refresh()})
  new ResizeObserver(refresh).observe(scene)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(scene)
  map.onload=()=>{canvas.classList.add('loaded');refresh()}
  map.src='/media/guayas.webp'
  // Al elegir una empresa la cámara baja a su zona y luego vuelve a mostrar la ciudad.
  refresh.volar=i=>{
    clearTimeout(vuelta)
    ;[tx,ty]=lugar(i).map(v=>v*.86);zt=2.3;refresh()
    vuelta=setTimeout(()=>{zt=1;tx=ty=0;refresh()},6500)
  }
  return refresh
}
