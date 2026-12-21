// El espacio detrás de cada práctica. Cinco escenas distintas en un solo lienzo.
// Es decorativo: la evidencia, el ejercicio y sus textos están en el HTML del diálogo.
const quieto = matchMedia('(prefers-reduced-motion: reduce)')
const TAU = Math.PI * 2
const mezcla = (a, b, k) => a + (b - a) * k
const suave = k => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3)
const azar = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }

export function universo(dialogo) {
  const lienzo = document.createElement('canvas')
  lienzo.className = 'universo'
  lienzo.setAttribute('aria-hidden', 'true')
  const ctx = lienzo.getContext('2d')
  let W = 0, H = 0, escena = '', cuadro = 0, inicio = 0, antes = 0
  let mx = 0, my = 0, px = 0, py = 0, avance = 0, meta = 0, golpe = 0, letras = []
  let audio, analizador, muestras, contexto
  const estrellas = Array.from({ length: 260 }, (_, i) => ({ a: azar(i) * TAU, r: azar(i + 400), v: .4 + azar(i + 900) }))
  const medios = 'EL UNIVERSO LA REPÚBLICA PUNTO DE VISTA UEES GUINNESS 495 BEYOND LIMITS GUAYAQUIL'.split(' ')
  const codigos = ['A17', 'B09', 'C04', 'D23', 'A17', 'E31', 'F08', 'B21']

  function medir() {
    const d = Math.min(1.75, devicePixelRatio || 1)
    W = innerWidth; H = innerHeight
    lienzo.width = Math.round(W * d); lienzo.height = Math.round(H * d)
    ctx.setTransform(d, 0, 0, d, 0, 0)
  }

  // 1. Empresa: la información recorre cuatro estaciones que se encienden con cada acierto.
  function flujo(t) {
    const y0 = H * .5, x = i => W * (.08 + i * .28)
    const curva = (u, c) => y0 + Math.sin(u * 5.2 + c * .5 + t * .00035) * H * .23 + (c - 9) * H * .019 + py * 26
    for (let c = 0; c < 19; c++) {
      ctx.beginPath()
      for (let j = 0; j <= 46; j++) { const u = j / 46; j ? ctx.lineTo(u * W, curva(u, c)) : ctx.moveTo(0, curva(0, c)) }
      ctx.strokeStyle = 'rgba(255,255,255,.085)'; ctx.lineWidth = 1; ctx.stroke()
      for (let k = 0; k < 7; k++) {
        const u = (azar(c * 9 + k) + t * .000045 * (1 + azar(c + k * 7) * 2)) % 1
        const vivo = u < avance + .04
        ctx.fillStyle = vivo ? '#fff' : 'rgba(255,255,255,.3)'
        const s = vivo ? 3.4 : 2
        ctx.fillRect(u * W, curva(u, c) - s / 2, s * (vivo ? 4 : 1.6), s)
      }
    }
    for (let i = 0; i < 4; i++) {
      const on = avance * 4 > i + .5, r = Math.min(W, H) * .16 * (1 + (on ? golpe * .25 : 0))
      ctx.save(); ctx.translate(x(i), curva(x(i) / W, 9)); ctx.scale(.36, 1)
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(k * 16, 0, r + k * 9, 0, TAU); ctx.strokeStyle = `rgba(255,255,255,${(on ? .85 : .2) / (k + 1)})`; ctx.lineWidth = on ? 3 : 1.4; ctx.stroke() }
      ctx.restore()
    }
  }

  // 2. Prensa: los titulares vuelan hacia el lector como hojas recién impresas.
  function imprenta(t) {
    if (!letras.length) letras = Array.from({ length: 46 }, (_, i) => ({ s: medios[i % medios.length], a: azar(i + 3) * TAU, r: .25 + azar(i + 77) * .8, z: azar(i + 31), g: (azar(i + 9) - .5) * .9 }))
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    const orden = letras.map(l => ({ ...l, z: (l.z + t * .000055 + avance * .5) % 1 })).sort((a, b) => a.z - b.z)
    for (const l of orden) {
      const e = 1 / (1.06 - l.z), x = W / 2 + Math.cos(l.a) * l.r * W * .1 * e - px * 40 * l.z, y = H / 2 + Math.sin(l.a) * l.r * H * .13 * e - py * 40 * l.z
      const tam = Math.min(210, 9 * e + 4)
      ctx.save(); ctx.translate(x, y); ctx.rotate(l.g + golpe * .5 * Math.sin(l.a))
      ctx.globalAlpha = Math.min(1, l.z * 1.5) * (l.z > .93 ? (1 - l.z) / .07 : 1) * .62
      ctx.font = `700 ${tam}px Georgia, serif`
      const w = ctx.measureText(l.s).width
      ctx.fillStyle = '#f2f2f2'; ctx.fillRect(-w / 2 - tam * .28, -tam * .66, w + tam * .56, tam * 1.3)
      ctx.fillStyle = '#0a0a0a'; ctx.fillText(l.s, 0, 0)
      ctx.restore()
    }
    ctx.globalAlpha = 1
  }

  // 3. Publicación: un relieve de datos que crece con el valor elegido.
  function relieve(t) {
    const N = 58, F = 34, giro = px * .16
    for (let f = F; f > 0; f--) {
      const z = f / F, e = 1 / (.16 + z), y = H * .3 + H * .16 * e
      ctx.beginPath()
      for (let i = 0; i <= N; i++) {
        const u = i / N - .5 + giro * z
        const onda = Math.sin(i * .42 + t * .0009) * Math.cos(f * .38 - t * .0006) + Math.sin(i * .17 - f * .3) * .7
        const pico = Math.exp(-Math.pow((i - 34) / 7, 2) - Math.pow((f - 12) / 6, 2)) * avance * 4.6
        const X = W / 2 + u * W * .62 * e, Y = y - (onda * .5 + pico + golpe * onda) * H * .045 * e + py * 20
        i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)
        if (i % 2 === 0) { const s = Math.min(4, .8 * e); ctx.fillStyle = `rgba(255,255,255,${Math.min(.95, .16 + pico * .3 + (1 - z) * .4)})`; ctx.fillRect(X - s / 2, Y - s / 2, s, s) }
      }
      ctx.strokeStyle = `rgba(255,255,255,${.05 + (1 - z) * .15})`; ctx.lineWidth = 1; ctx.stroke()
    }
  }

  // 4. Uso: una hoja infinita. El haz y el puntero revelan los códigos repetidos.
  function hoja(t) {
    const c = Math.max(74, W / 17), f = 40, haz = (t * .00016 % 1.3 - .15) * W, corr = t * .012 % (f * 8)
    ctx.font = '600 15px ui-monospace, Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    const X0 = (px + 1) / 2 * W, Y0 = (py + 1) / 2 * H
    for (let y = -f * 8, j = 0; y < H + f; y += f, j++) for (let x = 0, i = 0; x < W + c; x += c, i++) {
      const yy = y + corr, s = codigos[(i * 5 + (j % 8) * 3) % codigos.length], doble = s === 'A17'
      const luz = Math.max(0, 1 - Math.abs(x - haz) / 170), cerca = Math.max(0, 1 - Math.hypot(x + c / 2 - X0, yy + f / 2 - Y0) / 210)
      const v = Math.max(luz, cerca)
      if (doble && (v > .25 || golpe > .1)) { ctx.fillStyle = `rgba(255,255,255,${Math.min(1, v + golpe)})`; ctx.fillRect(x + 2, yy + 2, c - 4, f - 4); ctx.fillStyle = '#080808' }
      else { ctx.strokeStyle = `rgba(255,255,255,${.06 + v * .3})`; ctx.strokeRect(x, yy, c, f); ctx.fillStyle = `rgba(255,255,255,${.14 + v * .75})` }
      ctx.fillText(s, x + c / 2, yy + f / 2)
    }
  }

  // 5. Voz: ondas circulares. Si suena el testimonio, siguen su volumen real.
  function eco(t) {
    let nivel = null
    if (analizador && audio && !audio.paused) { analizador.getByteFrequencyData(muestras); nivel = muestras }
    const cx = W * (W > 840 ? .21 : .5), cy = H * (W > 840 ? .46 : .2), base = Math.min(W, H) * .17
    for (let k = 0; k < 13; k++) {
      const r = base + ((k / 13 + t * .00005) % 1) * Math.max(W, H) * .92, a = 1 - (r - base) / (Math.max(W, H) * .92)
      ctx.beginPath()
      for (let j = 0; j <= 120; j++) {
        const g = j / 120 * TAU, n = nivel ? nivel[Math.abs(60 - j) % 60] / 255 : .18 + .14 * Math.sin(t * .002 + k)
        const R = r + Math.sin(g * (6 + k % 4) + t * .0013 + k) * (6 + n * 60 + golpe * 42)
        const x = cx + Math.cos(g) * R + px * 14, y = cy + Math.sin(g) * R + py * 14
        j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      ctx.strokeStyle = `rgba(255,255,255,${a * .42})`; ctx.lineWidth = 1 + a * 1.8; ctx.stroke()
    }
    for (let j = 0; j < 90; j++) {
      const g = j / 90 * TAU, n = nivel ? nivel[Math.abs(45 - j) % 45] / 255 : .22 + .18 * Math.sin(j * .7 + t * .003)
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(g) * base * 1.04, cy + Math.sin(g) * base * 1.04)
      ctx.lineTo(cx + Math.cos(g) * base * (1.06 + n * .55), cy + Math.sin(g) * base * (1.06 + n * .55))
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.stroke()
    }
  }
  const escenas = { empresa: flujo, prensa: imprenta, publicacion: relieve, uso: hoja, voz: eco }

  // El túnel que une la página con la práctica, y una práctica con la siguiente.
  function tunel(k) {
    const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2, f = 1 - k
    for (const s of estrellas) {
      const r = ((s.r + k * s.v * 1.5) % 1) * R, largo = r * .5 * f
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(s.a) * r, cy + Math.sin(s.a) * r)
      ctx.lineTo(cx + Math.cos(s.a) * (r + largo), cy + Math.sin(s.a) * (r + largo))
      ctx.strokeStyle = `rgba(255,255,255,${f * .85})`; ctx.lineWidth = 1 + r / R * 2.4; ctx.stroke()
    }
  }

  function pintar(t) {
    cuadro = 0
    if (!dialogo.open || document.hidden) return
    const paso = Math.min(60, t - antes); antes = t
    px = mezcla(px, mx, .07); py = mezcla(py, my, .07)
    avance = quieto.matches ? meta : mezcla(avance, meta, .08); golpe *= Math.pow(.994, paso)
    const k = quieto.matches ? 1 : suave((t - inicio) / 1100)
    ctx.globalAlpha = 1; ctx.fillStyle = '#070707'; ctx.fillRect(0, 0, W, H)
    ctx.save()
    if (k < 1) { const e = mezcla(.35, 1, k); ctx.translate(W / 2 * (1 - e), H / 2 * (1 - e)); ctx.scale(e, e) }
    escenas[escena]?.(quieto.matches ? 4000 : t)
    ctx.restore()
    if (k < 1) tunel(k)
    if (!quieto.matches) pedir()
  }
  function pedir() { if (!cuadro) cuadro = requestAnimationFrame(pintar) }

  addEventListener('resize', () => { if (dialogo.open) { medir(); pedir() } })
  document.addEventListener('visibilitychange', pedir)
  dialogo.addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1 }, { passive: true })

  return {
    abrir(clave) {
      escena = clave; avance = meta = golpe = 0; inicio = antes = performance.now()
      dialogo.prepend(lienzo); medir(); pedir()
    },
    // Cada acierto cambia el espacio: p va de 0 a 1.
    avanzar(p, fuerza = 1) { meta = p; golpe = Math.max(golpe, fuerza); pedir() },
    escuchar(el) {
      audio = el; analizador = null
      el.addEventListener('play', () => {
        try {
          contexto ||= new AudioContext()
          if (contexto.state === 'suspended') contexto.resume()
          if (analizador) return
          analizador = contexto.createAnalyser(); analizador.fftSize = 256; muestras = new Uint8Array(analizador.frequencyBinCount)
          contexto.createMediaElementSource(el).connect(analizador); analizador.connect(contexto.destination)
        } catch { analizador = null }
      })
    }
  }
}
