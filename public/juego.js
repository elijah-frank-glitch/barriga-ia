import {resumen,descuento} from './ruta.js'
// Juego «¿Quién hace esta tarea?». El HTML trae las ocho tareas con su respuesta;
// este módulo las convierte en un mazo que se arrastra o se elige con botones y teclado.
const seccion = document.querySelector('[data-juego]')
const mesa = seccion?.querySelector('[data-mesa]')
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

if (mesa) {
  const tareas = [...mesa.querySelectorAll('li')].map(li => ({ texto: li.querySelector('b').textContent, r: li.dataset.r, por: li.dataset.por }))
  const destinos = [
    ['ia', 'La IA', 'Redacta, resume, clasifica', 'M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4L12 3zM18 15l.9 2.1L21 18l-2.1.8L18 21l-.9-2.2L15 18l2.1-.9L18 15z'],
    ['formula', 'Una fórmula', 'Cuenta, suma, valida', 'M4 6h16M4 12h16M4 18h10M17 16l4 4m0-4l-4 4'],
    ['persona', 'Una persona', 'Decide y aprueba', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0']
  ]
  const ico = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
  const pistaInicial = matchMedia('(pointer:fine)').matches ? 'Arrastra la tarjeta a su lugar o elige abajo (también con las teclas 1, 2 y 3).' : 'Arrastra la tarjeta a su caja o toca una opción.'
  const orden = [...tareas.keys()]
  let i = 0, aciertos = 0, racha = 0, mejor = 0, ocupado = false
  const repasar = new Set()
  const cuenta = { ia: 0, formula: 0, persona: 0 }

  mesa.innerHTML = `
    <div class="jg-marcador"><span data-paso>Tarea 1 de ${tareas.length}</span><span class="jg-racha" data-racha></span></div>
    <div class="jg-mazo" data-mazo></div>
    <p class="jg-pista" data-pista role="status" aria-live="polite">${pistaInicial}</p>
    <div class="jg-cajas" role="group" aria-label="¿Quién hace esta tarea?">
      ${destinos.map(([k, t, s, d], n) => `<button type="button" class="jg-caja" data-caja="${k}" data-cursor="Elegir"><span class="jg-ico">${ico(d)}</span><b>${t}</b><small>${s}</small><kbd>${n + 1}</kbd><span class="jg-cuenta" data-cuenta>0</span></button>`).join('')}
    </div>`
  const mazo = mesa.querySelector('[data-mazo]')
  const pista = mesa.querySelector('[data-pista]')
  const cajas = Object.fromEntries([...mesa.querySelectorAll('[data-caja]')].map(b => [b.dataset.caja, b]))

  const carta = n => {
    const t = tareas[orden[n]]
    const c = document.createElement('div')
    c.className = 'jg-carta'
    c.innerHTML = `<span class="jg-num">${String(n + 1).padStart(2, '0')}</span><p>${t.texto}</p><span class="jg-mano" aria-hidden="true">Arrastra</span>`
    return c
  }
  function pintarMazo() {
    mazo.innerHTML = ''
    for (let k = Math.min(i + 2, tareas.length - 1); k >= i; k--) {
      const c = carta(k)
      c.style.setProperty('--d', k - i)
      if (k === i) { c.classList.add('is-arriba'); arrastrable(c) }
      mazo.append(c)
    }
    mesa.querySelector('[data-paso]').textContent = `Tarea ${Math.min(i + 1, tareas.length)} de ${tareas.length}`
  }

  // Arrastre: la tarjeta sigue al puntero y se suelta sobre una de las tres cajas.
  function arrastrable(c) {
    let x0 = 0, y0 = 0, activo = false
    c.addEventListener('pointerdown', e => {
      if (ocupado) return
      activo = true; x0 = e.clientX; y0 = e.clientY
      c.setPointerCapture(e.pointerId); c.classList.add('is-agarrada')
    })
    c.addEventListener('pointermove', e => {
      if (!activo) return
      const dx = e.clientX - x0, dy = e.clientY - y0
      c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx * .05}deg)`
      const sobre = cajaEn(e.clientX, e.clientY)
      for (const b of Object.values(cajas)) b.classList.toggle('is-sobre', b === sobre)
    })
    const soltar = e => {
      if (!activo) return
      activo = false; c.classList.remove('is-agarrada')
      const sobre = cajaEn(e.clientX, e.clientY)
      for (const b of Object.values(cajas)) b.classList.remove('is-sobre')
      if (sobre) elegir(sobre.dataset.caja)
      else c.style.transform = ''
    }
    c.addEventListener('pointerup', soltar)
    c.addEventListener('pointercancel', soltar)
  }
  const cajaEn = (x, y) => Object.values(cajas).find(b => { const r = b.getBoundingClientRect(); return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 40 && y <= r.bottom + 12 })

  const volar = (c, caja) => new Promise(res => {
    const a = c.getBoundingClientRect(), b = caja.getBoundingClientRect()
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
    if (quieto) return res()
    c.animate([{ transform: getComputedStyle(c).transform === 'none' ? 'none' : getComputedStyle(c).transform, opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) scale(.18) rotate(${dx > 0 ? 14 : -14}deg)`, opacity: 0 }],
      { duration: 520, easing: 'cubic-bezier(.6,-0.2,.7,1)', fill: 'forwards' }).finished.then(res)
  })
  const destello = (caja, ok) => {
    caja.classList.remove('is-bien', 'is-mal'); void caja.offsetWidth
    caja.classList.add(ok ? 'is-bien' : 'is-mal')
  }

  async function elegir(k) {
    if (ocupado || i >= tareas.length) return
    ocupado = true
    const t = tareas[orden[i]], c = mazo.querySelector('.is-arriba'), ok = k === t.r
    if (ok) { aciertos++; racha++; mejor = Math.max(mejor, racha) } else racha = 0
    const racheTxt = mesa.querySelector('[data-racha]')
    racheTxt.textContent = racha >= 2 ? `Racha ×${racha}` : ''
    racheTxt.classList.toggle('is-viva', racha >= 2)
    if (!ok) {
      repasar.add(t.r)
      destello(cajas[k], false)
      c.classList.add('is-error')
      pista.innerHTML = `<b>No exactamente.</b> ${destinos.find(d => d[0] === t.r)[1]}: ${t.por}`
      await new Promise(r => setTimeout(r, quieto ? 600 : 1500))
    } else pista.innerHTML = `<b>Correcto.</b> ${t.por}`
    await volar(c, cajas[t.r])
    destello(cajas[t.r], true)
    cuenta[t.r]++
    cajas[t.r].querySelector('[data-cuenta]').textContent = cuenta[t.r]
    i++
    ocupado = false
    if (i < tareas.length) pintarMazo()
    else final()
  }

  function final() {
    const [slug, titulo, razon] = repasar.has('formula')
      ? ['excel', 'Practicar en Excel', 'Prueba una fórmula para detectar facturas repetidas y deja la revisión final en manos del equipo.']
      : repasar.size
        ? ['reuniones', 'Practicar con reuniones', 'Prueba cómo extraer tareas con IA y decidir tú qué acuerdos necesitan confirmación.']
        : ['proyectos', 'Practicar con Apps Script', 'Ya distingues las ocho tareas. Ahora programa una función que calcule el avance de un proyecto.']
    mazo.innerHTML = `<div class="jg-final">
      <p class="jg-nota"><strong>${aciertos}</strong><span>de ${tareas.length}</span></p>
      <h3>${aciertos===8 ? '¡Ocho aciertos!' : 'Una tarea para seguir practicando'}</h3>
      <p>${razon}</p>
      <div class="jg-acciones"><a class="pill ink" data-sugerencia href="/cursos/${slug}">${titulo}</a><button type="button" class="pill outline" data-otra>Jugar otra vez</button></div>
      <a class="text-link" href="#catalogo">Comparar los tres minicursos ↓</a>
      <a class="text-link" data-simular href="/cursos?tema=${slug}#opciones"></a>
    </div>`
    pista.textContent = mejor >= 3 ? `Tu mejor racha: ${mejor} seguidas.` : ''
    mesa.querySelector('[data-paso]').textContent = 'Resultado'
    mazo.querySelector('[data-otra]').addEventListener('click', reiniciar)
    mazo.querySelector('.jg-final').tabIndex=-1
    mazo.querySelector('.jg-final').focus({preventScroll:true})
    document.dispatchEvent(new CustomEvent('ab:logro', { detail: { id: 'juego:quien', xp: 30, texto: 'Separaste IA, fórmulas y personas', origen: mazo.querySelector('.jg-nota') } }))
    mazo.querySelector('[data-simular]').textContent='Simular compra con '+descuento(resumen().xp)+' % menos ↗'
  }
  function reiniciar() {
    repasar.clear()
    i = 0; aciertos = 0; racha = 0; mejor = 0
    for (const k in cuenta) { cuenta[k] = 0; cajas[k].querySelector('[data-cuenta]').textContent = 0 }
    orden.sort(() => Math.random() - .5)
    pista.textContent = pistaInicial
    pintarMazo()
    cajas.ia.focus({preventScroll:true})
  }

  for (const [k, b] of Object.entries(cajas)) b.addEventListener('click', () => elegir(k))
  mesa.addEventListener('keydown', e => {
    const k = { 1: 'ia', 2: 'formula', 3: 'persona' }[e.key]
    if (k) { e.preventDefault(); elegir(k) }
  })
  mesa.tabIndex = -1
  pintarMazo()
}
