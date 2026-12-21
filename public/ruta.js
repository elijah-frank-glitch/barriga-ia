// Ruta AI Champion · progreso común a todo el sitio.
// Todo ocurre en el navegador: sin cuentas, sin red y sin datos personales.
// Las páginas avisan con el evento «ab:logro» ({ id, xp, texto, origen }) y este
// módulo suma la experiencia una sola vez por id, anima el avance y entrega recompensas.

const CLAVE = 'ab:ruta'
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

export const niveles = [
  { n: 1, nombre: 'Detectar', xp: 0, frase: 'Ya identificaste una tarea que se repite.' },
  { n: 2, nombre: 'Priorizar', xp: 30, frase: 'Sabes elegir qué automatizar primero.' },
  { n: 3, nombre: 'Diseñar', xp: 70, frase: 'Defines cómo se ve un resultado correcto.' },
  { n: 4, nombre: 'Construir', xp: 120, frase: 'Tienes herramientas listas para tu hoja de cálculo.' },
  { n: 5, nombre: 'Medir', xp: 180, frase: 'Separas lo medido de lo proyectado.' },
  { n: 6, nombre: 'AI Champion', xp: 250, frase: 'Completaste la ruta práctica.' }
]

export const recompensas = {
  2:{titulo:'Elegir qué automatizar',texto:'Distingue una regla, una tarea de interpretación y una decisión humana.'},
  3:{titulo:'Diseñar un piloto',texto:'Dibuja las entradas, las excepciones y el punto de revisión.'},
  4:{titulo:'Conectar datos y reglas',texto:'Normaliza datos y detecta repeticiones en Excel.'},
  5:{titulo:'Medir el ahorro',texto:'Compara tiempo y calidad sin sumar proyecciones.'},
  6:{titulo:'Transferir el flujo',texto:'Documenta cómo probar, detener y traspasar la solución.'}
}
export function descuento(xp){return Math.max(0,(nivelDe(xp).n-1)*5)}

// Acciones sugeridas en el pasaporte, en orden de recomendación.
const sugerencias = [
  ['reto:reuniones:validar', 'Reto · Notas de reunión', '/reto?ruta=aprender&tema=reuniones', 40, 'aprender'],
  ['reto:excel:validar', 'Reto · Duplicados en Excel', '/reto?ruta=aprender&tema=excel', 40, 'aprender'],
  ['reto:operaciones:validar', 'Reto · Piloto en Operaciones', '/reto?ruta=equipo&area=operaciones', 40, 'equipo'],
  ['juego:quien', 'Juego · ¿Quién hace esta tarea?', '/#juego-t', 30, 'aprender'],
  ['evidencia:eureka', 'Evidencia · Caso Eureka', '/casos/eureka#evidencia', 30, 'equipo'],
  ['simulador', 'Simulador de recuperación', '/reto?ruta=equipo#simulador', 20, 'equipo'],
  ['leccion:reuniones:quiz', 'Lección · De reunión a plan', '/cursos/reuniones#practica', 25, 'aprender'],
  ['leccion:excel:quiz', 'Lección · Duplicados en Excel', '/cursos/excel#practica', 25, 'aprender'],
  ['leccion:proyectos:quiz', 'Lección · Proyectos con Apps Script', '/cursos/proyectos#practica', 25, 'aprender'],
  ['reto:rrhh:validar', 'Reto · Recursos Humanos', '/reto?ruta=equipo&area=rrhh', 40, 'equipo'],
  ['reto:innovacion:validar', 'Reto · TI e innovación', '/reto?ruta=equipo&area=innovacion', 40, 'equipo'],
  ['webinar', 'Ejercicio del webinar', '/webinar', 15, 'aprender'],
  ['reto:reuniones:herramienta', 'Plantilla de reuniones', '/reto?ruta=aprender&tema=reuniones', 10, 'aprender']
]

export const temas = ['reuniones', 'excel', 'proyectos']

// Prácticas que cuentan como avance de cada minicurso (efecto de progreso ya ganado).
export const cursos = {
  reuniones: { nombre: 'Reuniones', titulo: 'De notas de reunión a plan de tareas', pasos: ['reto:reuniones:resolver', 'reto:reuniones:validar', 'reto:reuniones:herramienta', 'leccion:reuniones:pasos', 'leccion:reuniones:quiz', 'leccion:reuniones:copiar'] },
  excel: { nombre: 'Excel', titulo: 'Duplicados y conciliación con CONTAR.SI', pasos: ['reto:excel:resolver', 'reto:excel:validar', 'reto:excel:herramienta', 'leccion:excel:pasos', 'leccion:excel:quiz', 'leccion:excel:copiar', 'webinar'] },
  proyectos: { nombre: 'Apps Script', titulo: 'Avance de proyectos en Google Sheets', pasos: ['leccion:proyectos:pasos', 'leccion:proyectos:quiz', 'leccion:proyectos:copiar'] }
}
export function avanceCursos() {
  return Object.fromEntries(Object.entries(cursos).map(([id, c]) => {
    const hechos = c.pasos.filter(p => estado.hechos[p]).length
    return [id, { ...c, id, hechos, total: c.pasos.length, p: hechos / c.pasos.length }]
  }))
}
function recomendado() {
  const lista = Object.values(avanceCursos())
  return lista.filter(c => c.p < 1).sort((a, b) => b.p - a.p)[0] || lista[0]
}

// ---------- Estado ----------
function leer() {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE))
    if (d && typeof d.xp === 'number' && d.hechos && typeof d.hechos === 'object') {
      return { xp: d.xp, hechos: d.hechos, vistos: Array.isArray(d.vistos) ? d.vistos : [], temas: Array.isArray(d.temas) ? d.temas.filter(t => temas.includes(t)) : [], ruta: d.ruta === 'equipo' ? 'equipo' : d.ruta === 'aprender' ? 'aprender' : '' }
    }
  } catch { /* Sin almacenamiento: el avance vive solo en esta página. */ }
  return { xp: 0, hechos: {}, vistos: [], temas: [], ruta: '' }
}
let estado = leer()
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)) } catch { /* Opcional. */ }
  document.dispatchEvent(new CustomEvent('ab:ruta', { detail: resumen() }))
}
export function nivelDe(xp) { return [...niveles].reverse().find(l => xp >= l.xp) }
export function resumen() {
  const actual = nivelDe(estado.xp)
  const siguiente = niveles.find(l => l.xp > estado.xp) || null
  const base = actual.xp
  const tope = siguiente ? siguiente.xp : actual.xp
  const avance = siguiente ? (estado.xp - base) / (tope - base) : 1
  return { ...estado, actual, siguiente, avance }
}
export function reiniciar() {
  estado = { xp: 0, hechos: {}, vistos: [], temas: [], ruta: '' }
  try { localStorage.removeItem(CLAVE);sessionStorage.removeItem('ab:piloto') } catch { /* Opcional. */ }
  guardar()
}

// ---------- Utilidades ----------
const h = (tag, cls, html) => { const el = document.createElement(tag); if (cls) el.className = cls; if (html != null) el.innerHTML = html; return el }
const svg = (d, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const ic = {
  candado: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
  regalo: 'M3 10h18v4H3zM5 14h14v7H5zM12 10v11M12 10S9 3 6.5 5.5 12 10 12 10Zm0 0s3-7 5.5-4.5S12 10 12 10Z',
  bajar: 'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
  copiar: 'M9 8h11v13H9zM5 16H3V3h11v2',
  flecha: 'M4 12h16m-6-6 6 6-6 6',
  cerrar: 'M5 5l14 14M5 19 19 5',
  bien: 'm4 12 5 5 11-11'
}
// ---------- HUD en la barra superior ----------
const R = 17, C = 2 * Math.PI * R
function hud() {
  const zona = document.querySelector('.ab-actions')
  if (!zona) return null
  zona.querySelector('.ab-progress')?.remove()
  const b = h('button', 'ru-hud')
  b.type = 'button'
  b.setAttribute('aria-haspopup', 'dialog')
  b.innerHTML = `<span class="ru-ring"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="${R}" class="ru-ring-bg"/><circle cx="20" cy="20" r="${R}" class="ru-ring-fg" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><b data-hud-n>1</b></span><span class="ru-hud-txt"><small data-hud-nombre>Detectar</small><span data-hud-xp>0 XP</span></span>`
  zona.prepend(b)
  b.addEventListener('click', abrirPasaporte)
  return b
}
const boton = hud()
function pintarHud(animar = false) {
  if (!boton) return
  const r = resumen()
  boton.hidden = !!document.querySelector('.atlas') && !r.xp
  boton.querySelector('[data-hud-n]').textContent = r.actual.n
  boton.querySelector('[data-hud-nombre]').textContent = r.xp ? r.actual.nombre : 'Tu ruta'
  boton.querySelector('[data-hud-xp]').textContent = r.xp ? r.xp + ' XP' : 'Empieza'
  boton.querySelector('.ru-ring-fg').style.strokeDashoffset = String(C * (1 - r.avance))
  boton.classList.toggle('is-nuevo', !r.xp)
  boton.setAttribute('aria-label', r.xp ? `Ruta AI Champion: nivel ${r.actual.n}, ${r.actual.nombre}, ${r.xp} puntos de experiencia. Abrir pasaporte` : 'Abrir la ruta AI Champion')
  if (animar && !quieto) { boton.classList.remove('is-pulso'); void boton.offsetWidth; boton.classList.add('is-pulso') }
}

// ---------- Efectos ----------
const capa = h('div', 'ru-capa')
capa.setAttribute('aria-hidden', 'true')
document.body.append(capa)
const vivo = h('p', 'ru-sr')
vivo.setAttribute('role', 'status')
document.body.append(vivo)

function chispas(origen) {
  if (quieto) return
  const box = origen?.getBoundingClientRect?.()
  const x = box ? box.left + box.width / 2 : innerWidth - 90
  const y = box ? box.top + box.height / 2 : 60
  for (let i = 0; i < 16; i++) {
    const p = h('i', 'ru-chispa')
    const ang = (Math.PI * 2 * i) / 16 + Math.random() * .4
    const dist = 46 + Math.random() * 54
    p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;--r:${Math.random() * 360}deg;--d:${.55 + Math.random() * .35}s`
    if (i % 3 === 0) p.classList.add('is-pino')
    capa.append(p)
    p.addEventListener('animationend', () => p.remove())
  }
}

function brindis(xp, texto, origen) {
  const t = h('div', 'ru-toast', `<b>+${xp} XP</b><span>${texto}</span>`)
  capa.append(t)
  if (!quieto && origen && boton) {
    // Una moneda viaja desde el botón pulsado hasta el anillo de la barra.
    const a = origen.getBoundingClientRect(), b = boton.getBoundingClientRect()
    const m = h('i', 'ru-moneda', `+${xp}`)
    m.style.cssText = `left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px;--tx:${b.left + 20 - (a.left + a.width / 2)}px;--ty:${b.top + b.height / 2 - (a.top + a.height / 2)}px`
    capa.append(m)
    m.addEventListener('animationend', () => m.remove())
  }
  setTimeout(() => t.classList.add('is-fuera'), 2300)
  setTimeout(() => t.remove(), 2900)
}

function telon(nivel) {
  return new Promise(listo => {
    if (quieto) return listo()
    const el = h('div', 'ru-telon', `<div><span>Nivel ${nivel.n} de 6</span><strong>${nivel.nombre}</strong><p>${nivel.frase}</p></div>`)
    document.body.append(el)
    requestAnimationFrame(() => el.classList.add('is-in'))
    setTimeout(() => el.classList.add('is-out'), 1500)
    setTimeout(() => { el.remove(); listo() }, 2250)
  })
}

function confeti() {
  if (quieto) return
  const cv = h('canvas', 'ru-confeti')
  document.body.append(cv)
  const ctx = cv.getContext('2d')
  const dpr = Math.min(2, devicePixelRatio || 1)
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr
  ctx.scale(dpr, dpr)
  const colores = ['#e8e8e8', '#181818', '#999', '#555', '#fff']
  const piezas = Array.from({ length: 170 }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .42,
    vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 4,
    w: 5 + Math.random() * 7, h: 8 + Math.random() * 10, a: Math.random() * 6, va: (Math.random() - .5) * .3,
    c: colores[Math.floor(Math.random() * colores.length)]
  }))
  const t0 = performance.now()
  ;(function cuadro(t) {
    const k = (t - t0) / 3200
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const p of piezas) {
      p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ctx.translate(p.x, p.y); ctx.rotate(p.a)
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.a * 2))); ctx.restore()
    }
    if (k < 1) requestAnimationFrame(cuadro); else cv.remove()
  })(t0)
}

// ---------- Recompensa con tarjeta que gira ----------
const premio = h('dialog', 'ru-premio')
premio.setAttribute('aria-labelledby', 'ru-premio-t')
document.body.append(premio)
premio.addEventListener('click', e => { if (e.target === premio) premio.close() })

export function mostrarPremio(n, celebrar=false) {
  const r=recompensas[n]
  if(!r||n>resumen().actual.n)return
  const img='/guias-pdf/Insignia-AB-'+n+'.png', pdf='/guias-pdf/Guia-AB-'+n+'.pdf'
  premio.innerHTML=`<button type="button" class="ru-x" aria-label="Cerrar">${svg(ic.cerrar)}</button>
    <div class="ru-carta${quieto?' is-vuelta':''}">
    <div class="ru-cara ru-frente" aria-hidden="true"><small>Nivel ${n}</small><strong>¡Recompensa desbloqueada!</strong></div>
    <div class="ru-cara ru-dorso">
     <img src="${img}" width="174" height="174" alt="Insignia de práctica · ${niveles[n-1].nombre}">
     <small>Nivel ${n} / ${niveles[n-1].xp} XP</small>
     <h2 id="ru-premio-t">${r.titulo}</h2><p>${r.texto}</p>
     <div class="ru-acciones">
      <a class="ru-btn" data-pdf download="Guia-AB-${n}.pdf" href="${pdf}">${svg(ic.bajar,17)} Guía PDF</a>
      <a class="ru-btn ru-claro" data-png download="Insignia-AB-${n}.png" href="${img}">${svg(ic.bajar,17)} Insignia PNG</a>
      <button type="button" class="ru-btn ru-claro" data-compartir>Compartir imagen</button>
     </div>
     <p role="status" class="ru-nota">Puedes adjuntar el PNG en LinkedIn. Es una insignia de práctica.</p>
     <a class="ru-link" href="/cursos#opciones">Ver oferta simulada · ${descuento(estado.xp)} % menos ↗</a>
    </div></div>`
  premio.querySelector('.ru-x').onclick=()=>premio.close()
  const share=premio.querySelector('[data-compartir]'), note=premio.querySelector('[role=status]')
  share.onclick=async()=>{
    try{
      const response=await fetch(img)
      if(!response.ok)throw Error()
      const file=new File([await response.blob()],'Insignia-AB-'+n+'.png',{type:'image/png'})
      if(!navigator.canShare?.({files:[file]}))throw Error()
      await navigator.share({files:[file],title:'Mi ruta de IA con Andrés Barriga'})
    }catch(e){
      if(e.name==='AbortError')return
      note.textContent='Este navegador no permite compartir archivos. Descarga el PNG y adjúntalo a tu publicación.'
    }
  }
  if (!premio.open) premio.showModal()
  premio.scrollTop=0
  if (!quieto) setTimeout(() => premio.querySelector('.ru-carta')?.classList.add('is-vuelta'), 650)
  if (celebrar) confeti()
  premio.querySelector('.ru-x').focus()
  if (!estado.vistos.includes(n)) { estado.vistos.push(n); guardar() }
}

// ---------- Pasaporte ----------
const pasaporte = h('dialog', 'ru-pasaporte')
pasaporte.setAttribute('aria-labelledby', 'ru-pas-t')
document.body.append(pasaporte)
pasaporte.addEventListener('click', e => { if (e.target === pasaporte) pasaporte.close() })

function pendientes(max = 3) {
  const pref = estado.ruta
  const lista = sugerencias.filter(([id]) => !estado.hechos[id])
  lista.sort((a, b) => (pref && a[4] === pref ? -1 : 0) - (pref && b[4] === pref ? -1 : 0))
  return lista.slice(0, max)
}

function planHtml() {
  const av = avanceCursos(), practicados = Object.values(av).filter(c => c.hechos).length
  return `<section class="ru-plan" id="ru-plan" aria-labelledby="ru-plan-t"><h3 id="ru-plan-t">Tus minicursos</h3>
  <ul>${Object.values(av).map(c => `<li><a href="/cursos/${c.id}"><span><b>${c.nombre}</b><small>${c.titulo}</small></span><span class="ru-plan-p"><i style="--p:${c.p}"></i><small>${c.hechos ? `${c.hechos} de ${c.total} prácticas` : 'Sin empezar'}</small></span></a></li>`).join('')}</ul>
  <p>${practicados >= 2 ? `Ya practicaste ${practicados} de 3 temas. Con el catálogo completo sigues con los tres, sin elegir tema por tema.` : 'Lo que practicas gratis aquí cuenta como avance en el minicurso.'}</p>
  <a class="ru-btn" href="/cursos#opciones">${practicados >= 2 ? 'Ver el catálogo completo' : 'Ver opciones de acceso'} ${svg(ic.flecha, 18)}</a></section>`
}

// ---------- Barra «Tu plan»: aparece cuando ya hay avance y lleva a la oferta ----------
const dock = h('div', 'ru-dock')
dock.setAttribute('role', 'region')
dock.setAttribute('aria-label', 'Tu plan de minicursos')
dock.hidden = true
document.body.append(dock)
let dockCerrado = false
try { dockCerrado = sessionStorage.getItem('ab:dock') === '0' } catch { /* Opcional. */ }
function pintarDock() {
  const r = resumen()
  const c = recomendado()
  dock.innerHTML = `<span class="ru-dock-n">${r.actual.n}</span>
  <p><b>${c.hechos ? `${c.nombre}: ${Math.round(c.p * 100)} % practicado` : `Nivel ${r.actual.n} · ${r.xp} XP`}</b><small>${c.hechos ? 'Tu avance cuenta en el minicurso' : 'Mira qué minicurso encaja con tu ruta'}</small></p>
  <button type="button" class="ru-dock-ir" data-cursor="Abrir">Ver mi plan ${svg(ic.flecha, 16)}</button>
  <button type="button" class="ru-dock-x" aria-label="Ocultar la barra de mi plan">${svg(ic.cerrar, 16)}</button>`
  dock.querySelector('.ru-dock-ir').onclick = () => { abrirPasaporte(); pasaporte.querySelector('#ru-plan')?.scrollIntoView({ block: 'start' }) }
  dock.querySelector('.ru-dock-x').onclick = () => { dockCerrado = true; dock.classList.remove('is-on'); try { sessionStorage.setItem('ab:dock', '0') } catch { /* Opcional. */ } }
}
let tapado = false
const ofertas = document.querySelectorAll('.ac-offer,.vitrina,.juego,.ab-foot,footer')
const vigia = new IntersectionObserver(es => { for (const e of es) e.target.ruVisible = e.isIntersecting; tapado = [...ofertas].some(o => o.ruVisible); mirarDock() })
ofertas.forEach(o => vigia.observe(o))
function mirarDock() {
  const ver = !document.querySelector('.atlas,.academia,.ab-story,.archivo') && !dockCerrado && estado.xp > 0 && scrollY > innerHeight * .6 && !tapado && !location.pathname.startsWith('/contacto')
  if (ver && dock.hidden) { pintarDock(); dock.hidden = false; requestAnimationFrame(() => dock.classList.add('is-on')) }
  else if (!ver && dock.classList.contains('is-on')) dock.classList.remove('is-on')
  else if (ver) dock.classList.add('is-on')
}
addEventListener('scroll', mirarDock, { passive: true })
document.addEventListener('ab:ruta', () => { if (!dock.hidden) pintarDock(); mirarDock() })

// ---------- Vitrina de minicursos en la portada ----------
function pintarVitrina() {
  const av = avanceCursos()
  document.querySelectorAll('[data-avance]').forEach(el => {
    const c = av[el.dataset.avance]
    if (!c) return
    el.style.setProperty('--p', c.p)
    el.classList.toggle('is-empezado', c.hechos > 0)
    el.querySelector('small').textContent = c.hechos ? `${c.hechos} de ${c.total} prácticas hechas` : 'Gratis: prueba la primera lección'
  })
  const practicados = Object.values(av).filter(c => c.hechos).length
  const nota = document.querySelector('[data-vitrina-nota]')
  if (nota) nota.textContent = practicados ? `Has practicado ${practicados} de 3 temas.` : 'Prueba gratuita · 15 minutos por clase'
  const cta = document.querySelector('[data-vitrina-cta] span')
  if (cta && practicados >= 2) cta.textContent = 'Ver el catálogo completo'
}

function abrirPasaporte() {
  const r = resumen()
  const falta = r.siguiente ? r.siguiente.xp - r.xp : 0
  pasaporte.innerHTML = `<button type="button" class="ru-x" aria-label="Cerrar">${svg(ic.cerrar)}</button>
  <p class="ru-eyebrow">Pasaporte · Ruta AI Champion</p>
  <h2 id="ru-pas-t">Nivel ${r.actual.n} · <em>${r.actual.nombre}</em></h2>
  <div class="ru-barra"><i style="width:${Math.round(r.avance * 100)}%"></i></div>
  <p class="ru-meta">${r.xp} XP${r.siguiente ? ` · te faltan <b>${falta} XP</b> para <b>${r.siguiente.nombre}</b> y su recompensa` : ' · ruta completada'}</p>
  <ol class="ru-niveles">${niveles.map(l => {
    const hecho = r.xp >= l.xp
    const rec = recompensas[l.n]
    return `<li class="${hecho ? 'is-hecho' : ''}${l.n === r.actual.n ? ' is-actual' : ''}">
      <span class="ru-nodo">${hecho ? svg(ic.bien, 16) : l.n}</span>
      <div><b>${l.nombre}</b><small>${l.xp} XP</small></div>
      ${rec ? (hecho ? `<button type="button" class="ru-mini" data-premio="${l.n}">${svg(ic.regalo, 16)} ${rec.titulo}</button>` : `<span class="ru-mini is-bloq">${svg(ic.candado, 16)} ${rec.titulo}</span>`) : '<span class="ru-mini is-bloq">Punto de partida</span>'}
    </li>`
  }).join('')}</ol>
  ${planHtml()}
  ${r.siguiente ? `<h3>Siguiente paso</h3><div class="ru-sig">${pendientes().map(([, t, href, xp]) => `<a href="${href}"><span>${t}</span><b>+${xp} XP</b></a>`).join('')}</div>` : `<a class="ru-btn" href="/cursos#opciones">Explorar el catálogo ${svg(ic.flecha, 18)}</a>`}
  <p class="ru-nota">Tu avance se guarda solo en este navegador. <a href="/privacidad">Borrar o saber más</a></p>`
  pasaporte.querySelector('.ru-x').onclick = () => pasaporte.close()
  pasaporte.querySelectorAll('[data-premio]').forEach(b => b.addEventListener('click', () => { pasaporte.close(); mostrarPremio(Number(b.dataset.premio)) }))
  pasaporte.showModal()
  pasaporte.querySelector('.ru-x').focus()
}

// ---------- Ganar experiencia ----------
let cola = Promise.resolve()
export function ganar({ id, xp, texto, origen, tema, ruta }) {
  if (!id || !(xp > 0)) return
  if (tema && temas.includes(tema) && !estado.temas.includes(tema)) { estado.temas.push(tema); guardar() }
  if (ruta && !estado.ruta) { estado.ruta = ruta; guardar() }
  if (estado.hechos[id]) return
  const antes = nivelDe(estado.xp)
  estado.hechos[id] = xp
  estado.xp += xp
  const despues = nivelDe(estado.xp)
  guardar()
  chispas(origen)
  brindis(xp, texto || 'Avance registrado', origen)
  vivo.textContent = `Ganaste ${xp} puntos de experiencia. Total ${estado.xp}.`
  setTimeout(() => pintarHud(true), quieto ? 0 : 750)
  if(id.startsWith('escena:')) {
    if(despues.n>antes.n)confeti()
    return
  }
  if (despues.n > antes.n) {
    // Varios niveles de golpe se celebran uno a uno, sin solaparse.
    for (let n = antes.n + 1; n <= despues.n; n++) {
      cola = cola.then(() => new Promise(r => setTimeout(r, quieto ? 0 : 900)))
        .then(() => telon(niveles[n - 1]))
        .then(() => { vivo.textContent = `Subiste al nivel ${n}: ${niveles[n - 1].nombre}.`; mostrarPremio(n, n === 6) })
        .then(() => new Promise(r => premio.addEventListener('close', r, { once: true })))
    }
  }
}

document.addEventListener('ab:logro', e => ganar(e.detail || {}))

// El reto ya emite «ab:reto»: se traduce a logros.
document.addEventListener('ab:reto', e => {
  const d = e.detail || {}
  const key = d.tema || d.area
  if (!key) return
  const origen = document.querySelector('.rt-fase') || document.querySelector('.rt-board')
  if (d.accion === 'elegir' && !estado.ruta) { estado.ruta = d.ruta; guardar() }
  if (d.accion === 'resolver') ganar({ id: `reto:${key}:resolver`, xp: 15, texto: 'Primera decisión correcta', origen, ruta: d.ruta })
  if (d.accion === 'validar') ganar({ id: `reto:${key}:validar`, xp: 25, texto: 'Resultado validado', origen, tema: temas.includes(key) ? key : '', ruta: d.ruta })
  if (d.accion === 'copiar' || d.accion === 'descargar') ganar({ id: `reto:${key}:herramienta`, xp: 10, texto: 'Te llevaste la herramienta', origen: document.activeElement })
})

// Simulador: usarlo con cifras propias cuenta una vez.
document.addEventListener('input', e => {
  if (e.target.matches?.('[data-campo]')) {
    clearTimeout(document.ruSim)
    document.ruSim = setTimeout(() => ganar({ id: 'simulador', xp: 20, texto: 'Probaste el simulador con tus cifras', origen: document.querySelector('[data-balance]') }), 900)
  }
})

// Videos de testimonio y presentación.
document.addEventListener('play', e => {
  const v = e.target
  if (!(v instanceof HTMLVideoElement)) return
  const key = v.closest('dialog')?.id?.replace('video-', '')
  if (key && !document.querySelector('.atlas')) ganar({ id: 'video:' + key, xp: 10, texto: key === 'andres' ? 'Conociste a Andrés' : 'Escuchaste un testimonio', origen: boton })
}, true)

// ---------- Mapa de la ruta en la portada y en cursos ----------
function pintarMapas() {
  const r = resumen()
  for (const mapa of document.querySelectorAll('[data-ruta-mapa]')) {
    mapa.style.setProperty('--ruta-avance', String(Math.min(1, r.xp / niveles[5].xp)))
    mapa.querySelectorAll('[data-nivel]').forEach(li => {
      const n = Number(li.dataset.nivel)
      li.classList.toggle('is-hecho', r.xp >= niveles[n - 1].xp && r.xp > 0)
      li.classList.toggle('is-actual', r.xp > 0 && n === r.actual.n)
    })
    const estadoTxt = mapa.querySelector('[data-ruta-estado]')
    if (estadoTxt) estadoTxt.textContent = r.xp ? `Vas en el nivel ${r.actual.n} · ${r.actual.nombre} · ${r.xp} XP` : 'Aún no empiezas. El primer reto toma 3 minutos.'
    const cta = mapa.querySelector('[data-ruta-cta]')
    if (cta && r.xp) {
      const [, t, href] = pendientes(1)[0] || [null, 'Probar el catálogo', '/cursos#opciones']
      cta.href = href
      cta.querySelector('span').textContent = r.siguiente ? 'Seguir: ' + t : 'Probar el catálogo'
    }
  }
}

function pintarCursos() {
  const zona = document.querySelector('[data-ruta-cursos]')
  if (!zona) return
  const r = resumen()
  const hechos = estado.temas.length
  zona.querySelector('[data-temas]').innerHTML = temas.map(t => `<li class="${estado.temas.includes(t) ? 'is-hecho' : ''}">${estado.temas.includes(t) ? svg(ic.bien, 15) : ''}${{ reuniones: 'Reuniones', excel: 'Excel', proyectos: 'Apps Script' }[t]}</li>`).join('')
  zona.querySelector('[data-cursos-txt]').textContent = r.xp
    ? `${r.xp} XP · ${descuento(r.xp)} % de descuento en la simulación`
    : 'Cada nivel desbloquea una guía PDF y una insignia.'
  zona.querySelector('[data-premios]').innerHTML = [2, 3, 4, 5, 6].map(n => {
    const abierto = r.xp >= niveles[n - 1].xp && r.xp > 0
    return `<li class="${abierto ? 'is-abierto' : ''}">${abierto ? `<button type="button" data-premio="${n}">` : '<div>'}<span>${svg(abierto ? ic.regalo : ic.candado, 18)}</span><b>${recompensas[n].titulo}</b><small>${abierto ? 'Abrir' : niveles[n - 1].nombre + ' · ' + niveles[n - 1].xp + ' XP'}</small>${abierto ? '</button>' : '</div>'}</li>`
  }).join('')
  zona.querySelectorAll('[data-premio]').forEach(b => b.addEventListener('click', () => mostrarPremio(Number(b.dataset.premio))))
  zona.hidden = false
  // Recomendación de oferta: con 2 temas o más, el catálogo aparece elegido y señalado.
  const oferta = document.querySelector('.ac-offer')
  if (!oferta) return
  const cat = oferta.querySelector('button[data-plan="catalogo"]')
  let cinta = oferta.querySelector('.ru-cinta')
  const recomendar = hechos >= 2 || r.actual.n >= 5
  if (cat && recomendar && !oferta.dataset.ruRecomendado) {
    oferta.dataset.ruRecomendado = '1'
    if (!new URLSearchParams(location.search).has('tema') && !oferta.dataset.manual) cat.click()
    cat.classList.add('ru-recomendado')
  }
  if (recomendar) {
    if (!cinta) { cinta = h('p', 'ru-cinta'); oferta.querySelector('.ac-plans')?.prepend(cinta) }
    cinta.innerHTML = r.actual.n === 6
      ? `${svg(ic.regalo, 17)} Ruta completada · Insignia disponible`
      : `${svg(ic.bien, 17)} Tu ruta · ${r.xp} XP`
  }
}

document.addEventListener('ab:ruta', () => { pintarMapas(); pintarCursos(); pintarVitrina() })
window.addEventListener('pageshow', () => { estado = leer(); pintarHud(); pintarMapas(); pintarCursos(); pintarVitrina(); mirarDock() })
window.addEventListener('storage', e => { if (e.key === CLAVE) { estado = leer(); pintarHud(); pintarMapas(); pintarCursos() } })
document.querySelector('#clear-data')?.addEventListener('click', () => { reiniciar(); pintarHud() })
document.querySelectorAll('[data-abrir-ruta]').forEach(b => { b.hidden = false; b.addEventListener('click', abrirPasaporte) })
pintarHud()
pintarMapas()
pintarCursos()
pintarVitrina()
