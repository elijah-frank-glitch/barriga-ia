import { casos, campos, flecha, icono, recuperar, iniciales, salida, tablaValidada } from '../public/reto.js'

function elegir(ruta, titulo, texto) {
  const opciones = Object.entries(casos).filter(([, caso]) => caso.ruta === ruta)
  return `<div class="rt-via">
    <span class="rt-symbol">${icono(ruta)}</span>
    <h2>${titulo}</h2><p>${texto}</p>
    <div class="rt-lista">
      ${opciones.map(([key, caso]) => `<a href="#solucion-${key}" data-elegir="${key}">${caso.nombre}${flecha}</a>`).join('')}
    </div>
  </div>`
}

function simulador() {
  return `<section class="rt-sim" id="simulador" aria-labelledby="titulo-simulador" hidden>
    <div class="rt-sim-head">
      <p class="rt-meta">Simulador de recuperación de inversión</p>
      <h2 id="titulo-simulador" tabindex="-1">¿En cuánto tiempo se <em>recupera?</em></h2>
      <p data-hipotesis></p>
    </div>
    <div class="rt-sim-grid">
      <div class="rt-inputs">
        <div class="rt-band">
          <span class="rt-meta">Ajusta los supuestos</span>
          <button class="rt-link" data-reset type="button">Restablecer</button>
        </div>
        <div class="rt-fields">
          ${Object.entries(campos).map(([key, campo]) => `<div>
            <label for="rt-${key}">${campo.label}<span class="rt-sr"> (${campo.unit})</span></label>
            <div class="rt-input">
              <input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="18" id="rt-${key}" aria-describedby="rt-error-${key}" data-campo="${key}">
              <span aria-hidden="true">${campo.unit}</span>
            </div>
            <small id="rt-error-${key}" hidden></small>
          </div>`).join('')}
        </div>
        <p class="rt-small">Usa coma o punto decimal y hasta dos decimales. Elige qué porcentaje del tiempo liberado puedes dedicar a otra tarea útil.</p>
      </div>
      <div class="rt-balance">
        <div data-balance role="status" aria-live="polite" aria-atomic="true"></div>
        <div class="rt-sim-ctas">
          <button class="rt-light" type="button" data-copiar="estimacion">${icono('copiar')} Copiar estimación</button>
          <a class="rt-link" data-consulta href="/contacto?motivo=diagnostico">Pedir diagnóstico${flecha}</a>
        </div>
        <p class="rt-small" data-estado role="status"></p>
      </div>
    </div>
    <p class="rt-small rt-nota">Es una estimación del valor del tiempo disponible. El ahorro de caja exige que bajen los gastos reales. El plazo supone un beneficio estable desde el primer mes.</p>
    <a class="rt-link" href="#rt-tablero">Volver a la práctica${flecha}</a>
  </section>`
}

// Las soluciones son texto público legible sin ejecutar el reto ni activar JavaScript.
function resuelto(key, caso) {
  const equipo = caso.ruta === 'equipo'
  const calc = equipo ? recuperar(iniciales(caso)) : null
  return `<details>
    <summary>${caso.pregunta}</summary>
    <div id="solucion-${key}">
      <p>${caso.respuesta}</p>
      ${equipo ? '' : tablaValidada(caso)}
      <h3>${equipo ? 'Piloto de ejemplo' : caso.recurso}</h3>
      <p class="rt-ejemplo">${salida(caso, calc)}</p>
      ${equipo ? '' : `<p>${caso.detalle}</p>`}
      <a class="rt-link" href="${caso.href}">${caso.accion}${flecha}</a>
    </div>
  </details>`
}

export function reto() {
  return `<div class="reto" data-reto>
    <div class="rt-wrap">
      <div class="rt-cabeza">
        <div>
          <p class="rt-meta">Práctica con Andrés Barriga <span aria-hidden="true">/</span> 3 min</p>
          <h1>Aplica IA a <em>tu trabajo</em></h1>
        </div>
        <div class="rt-switch" hidden>
          <label for="rt-caso">Cambiar de práctica</label>
          <select id="rt-caso">
            ${['aprender','equipo'].map((ruta, i) => `<optgroup label="${i ? 'Dirijo un equipo' : 'Quiero hacerlo yo'}">
              ${Object.entries(casos).filter(([, caso]) => caso.ruta === ruta)
                .map(([key, caso]) => `<option value="${key}">${caso.nombre}</option>`).join('')}
            </optgroup>`).join('')}
          </select>
          ${icono('abajo')}
        </div>
      </div>
      <div data-portada>
        <p class="rt-intro">Elige una tarea. Prueba dos decisiones con datos ficticios y llévate una herramienta para tu próximo proyecto.</p>
        <div class="rt-retomar" hidden></div>
        <div class="rt-vias">
          ${elegir('aprender', 'Quiero hacerlo yo', 'Practica con notas de reunión o prepara una fórmula para tu hoja de cálculo.')}
          ${elegir('equipo', 'Dirijo un equipo', 'Estima el tiempo que podrías liberar y prepara una prueba para tu área.')}
        </div>
        <noscript><p>Con JavaScript desactivado puedes consultar todos los ejercicios y sus soluciones más abajo.</p></noscript>
      </div>
      <div id="rt-tablero" data-juego tabindex="-1" hidden></div>
      <div class="rt-atajos">
        <a class="rt-link" href="/casos/eureka">Ver resultados de Eureka${flecha}</a>
        <a class="rt-link" href="/webinar">Explorar el webinar gratuito${flecha}</a>
        <a class="rt-link" data-ir-sim href="/reto?ruta=equipo#simulador">Calcular el plazo de recuperación${flecha}</a>
      </div>
      ${simulador()}
      <section class="rt-faq" aria-labelledby="rt-archivo">
        <div>
          <p class="rt-meta">Guía de consulta</p>
          <h2 id="rt-archivo">Ejercicios <em>resueltos</em></h2>
          <p>Revisa la solución de cada ejemplo de automatización con IA. Puedes llevarla a tu hoja de cálculo o usarla para planificar un piloto.</p>
        </div>
        <div>
          ${Object.entries(casos).map(([key, caso]) => resuelto(key, caso)).join('')}
          <details>
            <summary>¿Cómo se calcula el plazo de recuperación de una capacitación en IA?</summary>
            <div>
              <p>Multiplica las horas liberadas al mes por el valor de una hora y la fracción de tiempo que realmente podrás aprovechar. Resta los costos mensuales adicionales. Divide la inversión inicial entre ese beneficio mensual neto.</p>
              <p>Por ejemplo, 20 horas a USD 20 con un uso del 75 % y sin costos extra representan USD 300 de capacidad al mes. Una inversión de USD 900 equivale a tres meses en ese escenario. Si el beneficio es cero o negativo, el modelo no permite recuperar una inversión positiva.</p>
              <a class="rt-link" href="/servicios/aceleracion">Conocer la aceleración por áreas${flecha}</a>
            </div>
          </details>
        </div>
      </section>
    </div>
  </div>`
}

