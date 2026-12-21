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

const kit = `KIT DE 5 INSTRUCCIONES PARA TU ASISTENTE DE IA
Ruta AI Champion · Andrés Barriga · IA aplicada en Ecuador

Regla de oro: usa datos ficticios o anonimizados y revisa siempre la respuesta.

1. De notas de reunión a tareas
Convierte estas notas en una tabla con una fila por tarea y las columnas Tarea, Responsable y Fecha. Si falta un dato, escribe «Por confirmar». No infieras responsables ni plazos. Al final, enumera las preguntas pendientes.
[Notas]

2. Duplicados sin borrar nada
Revisa esta tabla. Marca como «REVISAR» las filas que compartan proveedor y número de factura. No elimines filas. Explica en una línea por qué marcaste cada una.
[Tabla]

3. Informe semanal en cinco líneas
Resume este informe en cinco líneas: tres hallazgos con su cifra, un riesgo y una pregunta para la próxima reunión. Si una cifra no aparece en el texto, no la calcules.
[Informe]

4. Clasificar solicitudes
Clasifica cada solicitud en una de estas categorías: [lista]. Si dudas entre dos, escribe «Revisar» y la razón. Devuelve una tabla con Solicitud, Categoría y Razón.
[Solicitudes]

5. De procedimiento a checklist
Convierte este procedimiento en una lista de verificación numerada. Cada paso debe empezar con un verbo y poder comprobarse con «sí» o «no». Señala los pasos que requieren aprobación de una persona.
[Procedimiento]
`

const ficha = `FICHA DE PILOTO EN UNA PÁGINA
Ruta AI Champion · Andrés Barriga

Tarea que se repite: ______________________
Área y responsable: ______________________
Frecuencia: ____ veces al mes
Tiempo actual por vez: ____ min (mide 5 repeticiones, no estimes)
Meta: ____ min por vez
Indicador verificable: ______________________
Cómo se reconoce un resultado correcto: ______________________
Excepción que siempre revisa una persona: ______________________
Duración del piloto: 4 semanas
Decisión al cierre: escalar / ajustar / detener

EJEMPLO ILUSTRATIVO
Operaciones prepara 30 informes al mes. Pasar de 60 a 20 minutos por informe libera 20 horas mensuales.
A USD 20/h y 75 % de tiempo aprovechable, se estiman USD 300/mes de capacidad.
Una inversión de USD 900 se recuperaría en tres meses si no hay otros gastos.
Es un escenario ilustrativo: valídalo con tus propias mediciones.
`

const formulas = `FÓRMULAS Y FUNCIONES PARA TU HOJA DE CÁLCULO
Ruta AI Champion · Andrés Barriga

1. Excel en español · marcar facturas repetidas sin borrar
Proveedor en A, factura en B. Pega en D2 y copia hacia abajo:
=SI(O(A2="";B2="");"FALTA DATO";SI(CONTAR.SI.CONJUNTO($A$2:$A$500;A2;$B$2:$B$500;B2)>1;"REVISAR";""))

2. Excel en español · códigos repetidos en una columna
=SI(A2="";"";SI(CONTAR.SI($A$2:$A$500;A2)>1;"Revisar";"Único"))

3. Google Sheets · función personalizada de avance (Extensiones → Apps Script)
/** @customfunction */
function AVANCE(estados) {
  const celdas = Array.isArray(estados) ? estados.flat() : [estados];
  const tareas = celdas.map(x => String(x).trim().toLowerCase()).filter(Boolean);
  const listas = tareas.filter(x => x === "lista");
  return listas.length + " de " + tareas.length;
}
Uso: =AVANCE(B2:B20)

Si tu Excel usa comas como separador de argumentos, cambia los puntos y coma por comas.
`

const checklist = `CHECKLIST DEL AI CHAMPION
Ruta AI Champion · Andrés Barriga

Antes
[ ] Elegí una tarea frecuente, fácil de comprobar y con margen para corregir errores.
[ ] Medí el tiempo actual en al menos 5 repeticiones.
[ ] Anoté cuántos errores aparecen hoy.

Durante
[ ] Probé la solución con datos ficticios antes de usar datos reales.
[ ] Documenté una excepción que siempre revisa una persona.
[ ] Registré tiempo y errores de cada repetición.

Después
[ ] Un compañero repitió la tarea solo con mis instrucciones.
[ ] Separé lo medido (horas observadas) de lo proyectado (expansión).
[ ] No sumé escenarios que se superponen.
[ ] Decidí: escalar, ajustar o detener.

Referencia: en Quick Wins de Eureka (UEES, 2026) el equipo estimó 1.525 horas anuales
a partir de mediciones. Las 3.905 horas potenciales describen expansión y no se suman.
`

export const recompensas = {
  2: { id: 'kit', titulo: 'Kit de 5 instrucciones', texto: 'Cinco instrucciones probadas para reuniones, Excel, informes, solicitudes y procedimientos.', archivo: 'kit-instrucciones-ia.txt', contenido: kit },
  3: { id: 'ficha', titulo: 'Ficha de piloto', texto: 'Una página para proponer un piloto con un indicador que se pueda verificar.', archivo: 'ficha-piloto.txt', contenido: ficha },
  4: { id: 'formulas', titulo: 'Fórmulas y Apps Script', texto: 'Las fórmulas de Excel y la función de Google Sheets de los minicursos, en un solo archivo.', archivo: 'formulas-ia.txt', contenido: formulas },
  5: { id: 'checklist', titulo: 'Checklist AI Champion', texto: 'La lista para medir un piloto como en Quick Wins de Eureka.', archivo: 'checklist-ai-champion.txt', contenido: checklist },
  6: { id: 'pase', titulo: 'Pase AI Champion', texto: 'Tu insignia de práctica y una selección de minicursos para continuar.' }
}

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
  try { localStorage.removeItem(CLAVE) } catch { /* Opcional. */ }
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
function descargar(nombre, texto, tipo = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }))
  const a = document.createElement('a')
  a.href = url
  a.download = nombre
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}
async function copiar(texto, aviso) {
  try { await navigator.clipboard.writeText(texto); aviso.textContent = 'Copiado al portapapeles.' }
  catch { aviso.textContent = 'Tu navegador bloqueó el portapapeles. Usa la descarga.' }
}

// ---------- HUD en la barra superior ----------
const R = 17, C = 2 * Math.PI * R
function hud() {
  const zona = document.querySelector('.ab-actions')
  if (!zona || document.querySelector('.atlas')) return null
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
  const colores = ['#c6ac8f', '#2f4752', '#eae0d5', '#c98945', '#22333b']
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

// ---------- Insignia ----------
function insignia() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="Insignia Ruta AI Champion">
  <rect width="320" height="320" rx="40" fill="#22333b"/>
  <g fill="#c6ac8f">${Array.from({ length: 24 }, (_, i) => `<path d="M157 44h6l-1 24h-4z" transform="rotate(${15 * i} 160 160)"/>`).join('')}</g>
  <circle cx="160" cy="160" r="86" fill="#eae0d5"/>
  <circle cx="160" cy="160" r="78" fill="none" stroke="#2f4752" stroke-width="2" stroke-dasharray="4 6"/>
  <text x="160" y="140" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#2f4752">Ruta</text>
  <text x="160" y="172" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="27" fill="#0a0908" letter-spacing="-1">AI Champion</text>
  <text x="160" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#5e503f" letter-spacing="2">PRÁCTICA COMPLETADA</text>
  <text x="160" y="300" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#eae0d5" letter-spacing="1">Andrés Barriga · IA aplicada en Ecuador</text>
</svg>`
}

// ---------- Recompensa con tarjeta que gira ----------
const premio = h('dialog', 'ru-premio')
premio.setAttribute('aria-labelledby', 'ru-premio-t')
document.body.append(premio)
premio.addEventListener('click', e => { if (e.target === premio) premio.close() })

function mostrarPremio(n, celebrar = false) {
  const r = recompensas[n]
  if (!r) return
  const final = r.id === 'pase'
  const url = location.origin + '/'
  premio.innerHTML = `<button type="button" class="ru-x" aria-label="Cerrar">${svg(ic.cerrar)}</button>
  <div class="ru-carta${quieto ? ' is-vuelta' : ''}">
    <div class="ru-cara ru-frente" aria-hidden="true"><span class="ru-candado">${svg(ic.regalo, 40)}</span><small>Nivel ${n} · ${niveles[n - 1].nombre}</small><strong>Recompensa desbloqueada</strong></div>
    <div class="ru-cara ru-dorso">
      ${final ? `<div class="ru-insignia">${insignia()}</div>` : `<span class="ru-icono">${svg(ic.regalo, 30)}</span>`}
      <small>Nivel ${n} · ${niveles[n - 1].nombre}</small>
      <h2 id="ru-premio-t">${r.titulo}</h2>
      <p>${r.texto}</p>
      <div class="ru-acciones">
        ${final
          ? `<a class="ru-btn" href="/cursos#opciones">Explorar los minicursos ${svg(ic.flecha, 18)}</a>
             <button type="button" class="ru-btn ru-claro" data-svg>${svg(ic.bajar, 18)} Insignia .svg</button>
             <a class="ru-btn ru-claro" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}">Compartir en LinkedIn</a>`
          : `<button type="button" class="ru-btn" data-bajar>${svg(ic.bajar, 18)} Descargar .txt</button>
             <button type="button" class="ru-btn ru-claro" data-copiar>${svg(ic.copiar, 18)} Copiar</button>`}
      </div>
      ${final ? '<p class="ru-nota">La insignia reconoce una práctica guiada, no es una certificación. El beneficio del catálogo lo confirma Andrés al consultar.</p>' : ''}
      <p class="ru-nota" role="status" data-aviso></p>
    </div>
  </div>`
  const aviso = premio.querySelector('[data-aviso]')
  premio.querySelector('.ru-x').onclick = () => premio.close()
  premio.querySelector('[data-bajar]')?.addEventListener('click', () => { descargar(r.archivo, r.contenido); aviso.textContent = 'Descargado: ' + r.archivo })
  premio.querySelector('[data-copiar]')?.addEventListener('click', () => copiar(r.contenido, aviso))
  premio.querySelector('[data-svg]')?.addEventListener('click', () => descargar('insignia-ai-champion.svg', insignia(), 'image/svg+xml'))
  if (!premio.open) premio.showModal()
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
  const ver = !document.querySelector('.atlas') && !dockCerrado && estado.xp > 0 && scrollY > innerHeight * .6 && !tapado && !location.pathname.startsWith('/contacto')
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
  if (nota) nota.textContent = practicados >= 2 ? `Ya practicaste ${practicados} de 3 temas: el catálogo completo te deja seguir con los tres.` : practicados ? 'Practica un tema más y te mostramos qué opción te conviene.' : 'Propuesta piloto de acceso por un mes.'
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
      const [, t, href] = pendientes(1)[0] || [null, 'Usar mi pase', '/cursos#opciones']
      cta.href = href
      cta.querySelector('span').textContent = r.siguiente ? 'Seguir: ' + t : 'Usar mi pase'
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
    ? (hechos >= 2 ? `Ya practicaste ${hechos} de 3 temas. Con el catálogo completo sigues donde lo dejaste, sin pagar tema por tema.` : `Practicaste ${hechos} de 3 temas. Cada reto o lección suma XP y desbloquea material de la clase.`)
    : 'Practica gratis: cada reto o lección suma XP y desbloquea material de la clase. Al llegar a AI Champion obtienes tu pase al catálogo.'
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
    cat.click()
    cat.classList.add('ru-recomendado')
  }
  if (recomendar) {
    if (!cinta) { cinta = h('p', 'ru-cinta'); oferta.querySelector('.ac-plans')?.prepend(cinta) }
    cinta.innerHTML = r.actual.n === 6
      ? `${svg(ic.regalo, 17)} Ruta AI Champion completa. Puedes descargar tu insignia en el pasaporte.`
      : `${svg(ic.bien, 17)} Recomendado para ti: ya practicaste ${hechos} de 3 temas.`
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
