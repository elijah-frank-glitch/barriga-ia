// Escenas de las páginas. Cada sección responde de una forma distinta al scroll, al puntero o a lo que se escribe.
// Nada de esto añade información nueva: si no se ejecuta, la página se lee igual.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (s, r = document) => r.querySelector(s)
const crear = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e }
const decorar = e => { e.setAttribute('aria-hidden', 'true'); return e }

// ---------- Nube de puntos que adopta formas ----------
function nube(lienzo, { cantidad, tam = 2, color = '#111', radio = 70 }) {
  const ctx = lienzo.getContext('2d')
  let w = 0, h = 0, visible = false, id = 0, mx = -999, my = -999, forma = null, k = 1
  const p = Array.from({ length: cantidad }, () => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, ox: Math.random() * 2 - 1, oy: Math.random() * 2 - 1, r: Math.random() }))
  function colocar(golpe) {
    if (!forma || !w) return
    const pts = forma(w, h)
    if (!pts.length) return
    p.forEach((q, i) => {
      const [x, y] = pts[Math.floor(i * pts.length / cantidad)]
      q.tx = x; q.ty = y
      if (golpe) { q.vx += q.ox * golpe; q.vy += q.oy * golpe }
    })
  }
  function medir() {
    const d = Math.min(2, devicePixelRatio || 1), nuevo = lienzo.clientWidth
    if (!nuevo || nuevo === w && lienzo.clientHeight === h) return
    const primero = !w
    w = nuevo; h = lienzo.clientHeight
    lienzo.width = w * d; lienzo.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0)
    colocar(0)
    if (primero) p.forEach(q => { q.x = w / 2 + q.ox * w * .6; q.y = h / 2 + q.oy * h * .6 })
    pedir()
  }
  function pintar(t) {
    id = 0
    if (!visible) return
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = color
    for (const q of p) {
      const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy)
      if (d < radio) { const f = (1 - d / radio) * 2.6; q.vx += dx / (d || 1) * f; q.vy += dy / (d || 1) * f }
      const X = q.tx + q.ox * w * .55 * (1 - k) + Math.sin(t * .0011 + q.r * 9) * 1.1, Y = q.ty + q.oy * h * .7 * (1 - k) + Math.cos(t * .0013 + q.r * 7) * 1.1
      q.vx = (q.vx + (X - q.x) * .045) * .82; q.vy = (q.vy + (Y - q.y) * .045) * .82
      q.x += q.vx; q.y += q.vy
      const s = tam * (.65 + q.r * .7)
      ctx.fillRect(q.x - s / 2, q.y - s / 2, s, s)
    }
    pedir()
  }
  function pedir() { if (!id && visible) id = requestAnimationFrame(pintar) }
  new ResizeObserver(medir).observe(lienzo)
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; pedir() }).observe(lienzo)
  const zona = lienzo.parentElement
  zona.addEventListener('pointermove', e => { const r = lienzo.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top }, { passive: true })
  zona.addEventListener('pointerleave', () => { mx = my = -999 })
  medir()
  return { forma(f, golpe = 14) { forma = f; colocar(golpe) }, reunir(v) { k = v } }
}
function muestrear(w, h, dibujar, salto) {
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h))
  const x = c.getContext('2d', { willReadFrequently: true }); dibujar(x, c.width, c.height)
  const d = x.getImageData(0, 0, c.width, c.height).data, pts = []
  for (let j = 0; j < c.height; j += salto) for (let i = 0; i < c.width; i += salto) if (d[(j * c.width + i) * 4 + 3] > 110) pts.push([i, j])
  // Orden estable y disperso: las partículas viajan cruzadas de una forma a otra.
  return pts.map((q, i) => [Math.sin(i * 91.7) * 1e4 % 1, q]).sort((a, b) => a[0] - b[0]).map(q => q[1])
}

// Scroll compartido: cada escena recibe un aviso por cuadro.
const alMover = []
let espera = false
const avisar = () => { if (!espera) { espera = true; requestAnimationFrame(() => { espera = false; alMover.forEach(f => f()) }) } }
addEventListener('scroll', avisar, { passive: true }); addEventListener('resize', avisar)
const recorrido = el => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))) }

// ---------- Andrés acompaña la lectura ----------
const heroe = $('.identidad')
if (heroe) {
  const secciones = [['.gaceta', 'En prensa'], ['.cronica', 'Hitos'], ['.mesa', 'Casos'], ['.voces', 'Testimonios'], ['.juego', 'Juega'], ['.vitrina', 'Cursos']].map(([s, n]) => [$(s), n]).filter(s => s[0])
  const guia = crear('button', 'compa', '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><circle class="compa-p" cx="50" cy="50" r="47" pathLength="100"/></svg><img src="/media/andres-grande.webp" alt=""><i aria-hidden="true"><b></b><b></b><b></b><b></b></i><span></span>')
  guia.type = 'button'; guia.setAttribute('aria-label', 'Escuchar a Andrés'); guia.inert = true
  guia.onclick = () => $('.escuchar').click()
  document.body.append(guia)
  const rotulo = guia.lastChild
  alMover.push(() => {
    const alto = heroe.offsetHeight, max = document.documentElement.scrollHeight - innerHeight
    const fuera = scrollY > alto * .72 && scrollY < max - 260
    guia.classList.toggle('is-on', fuera); guia.inert = !fuera
    guia.style.setProperty('--lee', Math.round(scrollY / max * 100))
    let actual = ''
    for (const [el, n] of secciones) if (el.getBoundingClientRect().top < innerHeight * .55) actual = n
    if (rotulo.textContent !== actual) { rotulo.textContent = actual; guia.classList.remove('is-cambio'); void guia.offsetWidth; guia.classList.add('is-cambio') }
    const osc = secciones.some(([el]) => el.matches('.cronica,.juego') && el.getBoundingClientRect().top < innerHeight - 70 && el.getBoundingClientRect().bottom > innerHeight - 70)
    guia.classList.toggle('en-oscuro', osc)
  })
  if (!quieto) heroe.addEventListener('pointermove', e => {
    const r = heroe.getBoundingClientRect()
    heroe.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5).toFixed(3)); heroe.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5).toFixed(3))
  }, { passive: true })
}

// ---------- Casos: los puntos dibujan el proceso elegido ----------
const plano = $('.mini-plano')
if (plano && !quieto) {
  const svgs = [...plano.querySelectorAll('svg')]
  Promise.all(svgs.map(s => new Promise((ok, no) => {
    const c = s.cloneNode(true); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', 1040); c.setAttribute('height', 416)
    c.setAttribute('stroke-width', '3.4'); c.querySelector('.flujo')?.remove()
    const i = new Image(); i.onload = () => ok(i); i.onerror = no
    i.src = 'data:image/svg+xml,' + encodeURIComponent(c.outerHTML.replaceAll('currentColor', '#111').replaceAll('fill="white"', 'fill="none"'))
  }))).then(imgs => {
    const lienzo = decorar(crear('canvas', 'plano-vivo')); plano.append(lienzo); plano.classList.add('vivo')
    const n = nube(lienzo, { cantidad: 1700, tam: 2.5, radio: 64 })
    const poner = golpe => n.forma((w, h) => muestrear(w, h, (x, W, H) => { const e = Math.min(W / 260, H / 104) * .97; x.drawImage(imgs[Number(plano.dataset.show || 0)], (W - 260 * e) / 2, (H - 104 * e) / 2, 260 * e, 104 * e) }, 2), golpe)
    poner(0)
    new MutationObserver(() => poner(22)).observe(plano, { attributes: true, attributeFilter: ['data-show'] })
  }).catch(() => {})
}

// ---------- Sobre Andrés: 495 puntos, uno por participante ----------
const hito = $('.marca-hito strong')
if (hito && !quieto) {
  const lienzo = decorar(crear('canvas', 'hito-vivo'))
  hito.classList.add('vivo'); hito.append(lienzo)
  const n = nube(lienzo, { cantidad: 495, tam: Math.max(3.6, hito.offsetWidth / 74), radio: 90 })
  document.fonts.ready.then(() => n.forma((w, h) => muestrear(w, h, (x, W, H) => {
    x.font = `600 ${H * .92}px DM, Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'
    const e = Math.min(1, W * .96 / x.measureText('495').width); x.translate(W / 2, H * .53); x.scale(e, e); x.fillText('495', 0, 0)
  }, 6), 0))
  alMover.push(() => n.reunir(Math.min(1, recorrido(hito) * 2.6)))
}

// ---------- Datos: las cifras cruzan la pantalla con el scroll ----------
const cabecera = $('[data-pagina="datos"] .geo-head') || (location.pathname.replace('.html', '') === '/datos' && $('.geo-head'))
if (cabecera) {
  const cifras = [['495', 'participantes'], ['1.525 h', 'al año, estimadas'], ['17', 'soluciones internas'], ['100', 'emprendedores'], ['9 h', 'de formación']]
  const fila = cifras.map(([n, t]) => `<span><b>${n}</b>${t}</span>`).join('')
  const cinta = decorar(crear('div', 'cinta', `<div>${fila + fila}</div><div>${fila + fila}</div>`))
  cabecera.after(cinta)
  if (!quieto) alMover.push(() => cinta.style.setProperty('--v', recorrido(cinta).toFixed(4)))
}

// ---------- Servicios: una ventana muestra la situación elegida ----------
const directorio = $('.ab-directory.ab-index')
if (directorio && matchMedia('(min-width:941px)').matches) {
  const filas = [...directorio.querySelectorAll('.ab-list a')], ventana = decorar(crear('div', 'ventana'))
  ventana.innerHTML = filas.map((a, i) => `<img src="${$('img', a).getAttribute('src').replace('-sm', '')}" alt="" style="--i:${i}">`).join('')
  directorio.firstElementChild.append(ventana)
  const ver = i => [...ventana.children].forEach((im, j) => im.classList.toggle('is-on', j <= i))
  ver(0)
  filas.forEach((a, i) => { a.addEventListener('pointerenter', () => ver(i)); a.addEventListener('focus', () => ver(i)) })
}

// ---------- Contacto: el mensaje se pliega en un avión mientras se escribe ----------
const necesidad = $('#consulta #need')
if (necesidad) {
  const avion = decorar(crear('div', 'avion', '<svg viewBox="0 0 420 210"><path class="ruta" pathLength="100" d="M8 186C70 120 120 206 176 150S250 70 330 78"/><g><path pathLength="100" d="M300 96L404 34L352 132L334 100Z"/><path pathLength="100" d="M404 34L334 100L330 128L346 110"/></g></svg>'))
  $('.contact-grid>div').append(avion)
  const dibujar = () => avion.style.setProperty('--k', Math.min(1, .12 + necesidad.value.trim().length / 90))
  necesidad.addEventListener('input', dibujar); dibujar()
  $('#consulta').addEventListener('submit', () => { if (necesidad.value.trim()) avion.classList.add('sale') })
}

avisar()
