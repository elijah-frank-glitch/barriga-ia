// Movimiento de la interfaz. Todo el contenido ya está en el HTML: este módulo solo lo anima.
// Respeta «reducir movimiento» y no secuestra el scroll del navegador.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
const fino = matchMedia('(hover:hover) and (pointer:fine)').matches
document.documentElement.classList.add('mov')

// Aparición al entrar en pantalla.
const vista = new IntersectionObserver(entradas => {
  for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('is-in'); vista.unobserve(e.target) }
}, { rootMargin: '0px 0px -8% 0px' })
document.querySelectorAll('[data-reveal]').forEach(el => quieto ? el.classList.add('is-in') : vista.observe(el))

// Contadores: el número final está en el HTML; aquí solo se anima desde cero.
const formato = new Intl.NumberFormat('es-EC')
const contar = new IntersectionObserver(entradas => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue
    contar.unobserve(e.target)
    const el = e.target, fin = Number(el.dataset.count), t0 = performance.now(), dur = 1400
    ;(function paso(t) {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(fin * (1 - Math.pow(1 - k, 4)))
      el.textContent = formato.format(v)
      if (k < 1) requestAnimationFrame(paso)
    })(t0)
  }
}, { threshold: .6 })
if (!quieto) document.querySelectorAll('[data-count]').forEach(el => contar.observe(el))

// Botones magnéticos.
if (fino && !quieto) for (const el of document.querySelectorAll('[data-magnet]')) {
  const f = Number(el.dataset.magnet) || .3
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect()
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * f}px, ${(e.clientY - r.top - r.height / 2) * f}px)`
  })
  el.addEventListener('pointerleave', () => { el.style.transform = '' })
}

// ---------- Escena: intro, cursor, titulares, imágenes que siguen al cursor ----------

// Intro de la portada, una vez por sesión: 495 partículas, una por cada participante
// del taller Guinness, se reúnen en el monograma AB y la cortina se levanta.
const intro = document.querySelector('.intro')
try { if (intro && !location.hash) sessionStorage.setItem('ab:intro', '1') } catch { /* Sin sesión. */ }
if (intro && !document.documentElement.classList.contains('intro-on')) intro.remove()
else if (intro) {
  document.documentElement.classList.add('con-intro')
  const lienzo = intro.querySelector('canvas'), ctx = lienzo.getContext('2d')
  const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight
  lienzo.width = W * dpr; lienzo.height = H * dpr; ctx.scale(dpr, dpr)
  // Puntos del monograma, muestreados de un texto dibujado fuera de pantalla.
  const m = document.createElement('canvas'), mc = m.getContext('2d'), tam = Math.min(W * .42, 360)
  m.width = tam * 1.6; m.height = tam
  mc.font = `700 ${tam * .9}px DM, Arial, sans-serif`; mc.textAlign = 'center'; mc.textBaseline = 'middle'
  mc.fillText('AB', m.width / 2, m.height / 2)
  const px = mc.getImageData(0, 0, m.width, m.height).data, pts = []
  for (let y = 0; y < m.height; y += 2) for (let x = 0; x < m.width; x += 2) if (px[(y * m.width + x) * 4 + 3] > 128) pts.push([x - m.width / 2 + W / 2, y - m.height / 2 + H / 2])
  const N = 495, part = Array.from({ length: N }, (_, k) => {
    const [tx, ty] = pts[Math.floor(k * pts.length / N)] || [W / 2, H / 2], ang = Math.random() * Math.PI * 2, r = Math.max(W, H) * (.6 + Math.random() * .5)
    return { x: W / 2 + Math.cos(ang) * r, y: H / 2 + Math.sin(ang) * r, tx, ty, d: Math.random() * 380, s: 1.8 + Math.random() * 2.2 }
  })
  const cuenta = intro.querySelector('.intro-cuenta span'), t0 = performance.now(), DUR = 1500
  ;(function cuadro(t) {
    const e = t - t0
    ctx.clearRect(0, 0, W, H)
    for (const p of part) {
      const k = Math.min(1, Math.max(0, (e - p.d) / (DUR - 420))), q = 1 - Math.pow(1 - k, 3)
      const x = p.x + (p.tx - p.x) * q, y = p.y + (p.ty - p.y) * q
      ctx.fillStyle = k >= 1 ? '#c98945' : '#c6ac8f'
      ctx.globalAlpha = .35 + .65 * q
      ctx.fillRect(x, y, p.s, p.s)
    }
    cuenta.textContent = Math.min(100, Math.round(e / DUR * 100))
    if (e < DUR + 250) requestAnimationFrame(cuadro)
    else {
      intro.classList.add('is-fuera')
      document.documentElement.classList.remove('con-intro')
      setTimeout(() => intro.remove(), 1100)
    }
  })(t0)
  const salir = () => { intro.classList.add('is-fuera'); document.documentElement.classList.remove('con-intro') }
  intro.addEventListener('click', salir)
  // Seguro: si el navegador pausa la animación (pestaña en segundo plano), la intro igual se retira.
  setTimeout(salir, DUR + 1500)
}

// Titulares que entran palabra por palabra. El texto no cambia: solo se envuelve.
const titulares = document.querySelectorAll('[data-split]')
if (!quieto) for (const h of titulares) {
  let n = 0
  const partir = nodo => {
    for (const hijo of [...nodo.childNodes]) {
      if (hijo.nodeType === 3) {
        const frag = document.createDocumentFragment()
        for (const pieza of hijo.textContent.split(/(\s+)/)) {
          if (!pieza) continue
          if (/^\s+$/.test(pieza)) { frag.append(pieza); continue }
          const w = document.createElement('span'); w.className = 'w'
          const i = document.createElement('span'); i.textContent = pieza; i.style.setProperty('--n', n++)
          w.append(i); frag.append(w)
        }
        hijo.replaceWith(frag)
      } else if (hijo.nodeType === 1 && hijo.tagName !== 'BR') partir(hijo)
    }
  }
  partir(h)
  h.classList.add('is-partido')
  vista.observe(h)
}

// Cursor: un anillo que sigue al puntero y muestra una palabra sobre lo que se puede usar.
if (fino && !quieto) {
  const anillo = document.createElement('div'); anillo.className = 'cursor'; anillo.setAttribute('aria-hidden', 'true')
  anillo.innerHTML = '<span></span>'
  document.body.append(anillo)
  let x = -100, y = -100, cx = x, cy = y
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; anillo.classList.add('is-vivo') }, { passive: true })
  document.addEventListener('pointerleave', () => anillo.classList.remove('is-vivo'))
  document.addEventListener('pointerover', e => {
    const t = e.target.closest?.('a,button,[data-cursor],summary,label,input,select,textarea')
    const palabra = t?.closest('[data-cursor]')?.dataset.cursor || ''
    anillo.classList.toggle('is-sobre', !!t)
    anillo.classList.toggle('is-palabra', !!palabra)
    anillo.firstChild.textContent = palabra
  })
  let siguiendo = false
  function seguir() {
    cx += (x - cx) * .2; cy += (y - cy) * .2
    anillo.style.transform = `translate3d(${cx}px,${cy}px,0)`
    siguiendo = Math.abs(cx-x) + Math.abs(cy-y) > .15
    if (siguiendo) requestAnimationFrame(seguir)
  }
  addEventListener('pointermove',()=>{ if (!siguiendo) seguir() }, {passive:true})
}

// Listas con imagen flotante: la foto sigue al cursor con un poco de inercia.
const listas = document.querySelectorAll('[data-hover-img]')
if (fino && !quieto && listas.length) {
  const flot = document.createElement('div'); flot.className = 'flota'; flot.setAttribute('aria-hidden', 'true')
  flot.innerHTML = '<img alt="">'
  document.body.append(flot)
  const img = flot.firstChild
  let x = 0, y = 0, fx = 0, fy = 0, vel = 0, corriendo = false
  const mover = () => {
    const dx = x - fx; fx += dx * .14; fy += (y - fy) * .14
    vel += (dx * .04 - vel) * .2
    flot.style.transform = `translate3d(${fx}px,${fy}px,0) rotate(${Math.max(-12, Math.min(12, vel))}deg)`
    if (corriendo) requestAnimationFrame(mover)
  }
  for (const a of listas) {
    a.addEventListener('pointerenter', e => {
      img.src = a.dataset.hoverImg
      if (!corriendo) { fx = x = e.clientX; fy = y = e.clientY; corriendo = true; mover() }
      flot.classList.add('is-on')
    })
    a.addEventListener('pointermove', e => { x = e.clientX > innerWidth*.62 ? e.clientX - flot.offsetWidth - 70 : e.clientX; y = Math.min(innerHeight-flot.offsetHeight+105,Math.max(145,e.clientY)) })
    a.addEventListener('pointerleave', () => { flot.classList.remove('is-on'); setTimeout(() => { if (!flot.classList.contains('is-on')) corriendo = false }, 400) })
  }
}

// El juego de la portada se carga solo donde existe.
if (document.querySelector('[data-juego]')) import('/juego.js')
