// El generador HTML comparte estos casos con el reto. Solo se intercalan copias fijas
// y cifras ya validadas. Las opciones de URL y sesión pasan por una lista cerrada.
const iconos = {
  flecha: 'M4 12h16m-6-6 6 6-6 6',
  abajo: 'm6 9 6 6 6-6',
  copiar: 'M9 8h11v13H9zM5 16H3V3h11v2',
  bajar: 'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
  repetir: 'M4 9a8 8 0 1 1 0 6m0-12v6h6',
  bien: 'm4 12 5 5 11-11',
  aprender: 'M4 4h16v16H4zM8 9h8m-8 5h4',
  equipo: 'M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z',
}

export function icono(nombre) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${iconos[nombre]}"/></svg>`
}
export const flecha = icono('flecha')
const aprender = { ruta: 'aprender', accion: 'Ver el minicurso' }
const equipo = { ruta: 'equipo', accion: 'Preparar mi diagnóstico', recurso: 'Ficha del piloto' }
export const casos = {
  reuniones: {
    ...aprender,
    nombre: 'Notas de reunión',
    hallazgo: 'Ana revisa el viernes. El envío queda pendiente de asignación y fecha.',
    tabla: [
      ['Tarea', 'Responsable', 'Fecha'],
      ['Revisar el informe', 'Ana', 'Viernes'],
      ['Enviar al cliente', 'Por confirmar', 'Por confirmar']
    ],
    recomendacion: ['Sigue con el tablero de proyectos', '/cursos/proyectos'],
    repaso: ['Minicurso de notas de reunión', '/cursos/reuniones'],
    pasos: [
      ['¿Cómo convertirías las notas en tareas?',
        ['Pediría un resumen de una frase.', 'Separaría tareas, responsables y plazos. Marcaría los datos ausentes.', 'Asignaría todos los pendientes a la persona mencionada.'], 1,
        'Hay dos acciones distintas. Para poder darles seguimiento necesitas distinguir lo acordado de lo que sigue pendiente.'],
      ['¿Qué cambiarías en el borrador de la IA?',
        ['Mantendría a Ana en las dos tareas.', 'Usaría el viernes como plazo para el envío.', 'Marcaría el envío sin responsable ni fecha.'], 2,
        'Las notas dicen quién revisa el informe. ¿Dicen quién se lo envía al cliente?']
    ],
    acierto: 'Separaste dos tareas. Ahora contrasta el borrador con las notas.',
    pregunta: '¿Cómo pasar de notas de reunión a tareas con IA?',
    respuesta: 'Pide una fila por acuerdo y revisa los datos que falten. Si Ana revisará un informe el viernes y queda por enviarlo al cliente, solo la revisión tiene fecha y responsable confirmados.',
    recurso: 'Instrucción para tu próxima reunión',
    texto: 'Convierte estas notas en una tabla con una fila por tarea y las columnas Tarea, Responsable y Fecha. Si falta un dato, escribe «Por confirmar». No infieras responsables ni plazos. Al final, enumera las preguntas pendientes.\n\n[Inserta aquí tus notas sin datos sensibles.]',
    detalle: 'Copia la instrucción y sustituye el texto entre corchetes. Revisa los acuerdos antes de compartirlos.',
    href: '/cursos/reuniones'
  },
  excel: {
    ...aprender,
    nombre: 'Duplicados en Excel',
    hallazgo: 'Las filas 2 y 4 comparten proveedor y factura. Revisa sus comprobantes antes de decidir.',
    tabla: [
      ['Proveedor', 'Factura', 'USD', 'Estado'],
      ['Sol', 'A-12', '55', 'REVISAR'],
      ['Mar', 'A-12', '55', ''],
      ['Sol', 'A-12', '55', 'REVISAR']
    ],
    recomendacion: ['Practica en el webinar de Excel', '/webinar'],
    repaso: ['Minicurso de duplicados en Excel', '/cursos/excel'],
    problema: 'Dos proveedores pueden usar el mismo número de factura. La tabla incluye un registro repetido.',
    pasos: [
      ['¿Qué pedirías a la IA para detectar duplicados?',
        ['Marcar coincidencias de proveedor y factura sin borrar filas.', 'Borrar todas las filas con el mismo importe.', 'Conservar solo la primera factura de cada proveedor.'], 0,
        'El importe puede repetirse. Busca la combinación de datos que identifica una factura de un proveedor.'],
      ['¿Qué filas revisarías antes de pagar?',
        ['2 y 3', '2 y 4', '3 y 4'], 1,
        'Busca el mismo proveedor y el mismo número de factura. La fila 1 contiene los títulos.']
    ],
    acierto: 'Buena combinación. Comprueba las coincidencias en la tabla.',
    pregunta: '¿Cómo detectar facturas duplicadas en Excel sin borrar registros?',
    respuesta: 'Compara el proveedor de la columna A y la factura de la B. Con Sol, Mar y Sol en las filas 2 a 4 y A-12 en las tres facturas, solo las filas 2 y 4 comparten ambas claves. Revisa el documento original antes de descartar un registro.',
    recurso: 'Fórmula para Excel en español',
    texto: '=SI(O(A2="";B2="");"FALTA DATO";SI(CONTAR.SI.CONJUNTO($A$2:$A$500;A2;$B$2:$B$500;B2)>1;"REVISAR";""))',
    detalle: 'Pega la fórmula en D2 y copia hacia abajo hasta la fila 500. Usa A para proveedor y B para factura. Ajusta el separador de argumentos si tu Excel usa comas.',
    href: '/cursos/excel'
  },
  operaciones: {
    ...equipo,
    nombre: 'Operaciones',
    href: '/contacto?motivo=diagnostico&amp;area=operaciones',
    recomendacion: ['Aceleración por áreas', '/servicios/aceleracion'],
    repaso: ['Guía para calcular la recuperación', '/guias/calcular-retorno'],
    tarea: 'Preparar informes',
    unidad: 'informes',
    antes: 60, despues: 20, frecuencia: 30,
    problema: 'Tu equipo prepara cada informe a mano. Quieres comprobar si un borrador generado con IA reduce el tiempo total de preparación y revisión.',
    pasos: [
      ['¿Qué medirías para decidir si amplías la prueba?',
        ['La cantidad de instrucciones que envía el equipo.', 'El número de borradores que genera la IA.', 'Los minutos y las correcciones por informe antes y después.'], 2,
        'Más borradores también pueden significar más correcciones. Compara el trabajo terminado con y sin IA.'],
      ['Si la calidad se mantiene, ¿cuánto tiempo liberas al mes?',
        ['20 horas', '30 horas', '40 horas'], 0,
        'Resta 20 a 60 minutos por informe, multiplica por 30 informes y divide entre 60 para pasar a horas.']
    ],
    acierto: 'Ya tienes una medida de esfuerzo y otra de calidad. Ponlas a prueba.',
    persona: 'Responsable de Operaciones',
    accionPiloto: 'Producir un borrador del informe a partir de una tabla de ejemplo. Comprobar las cifras contra la fuente y registrar minutos y correcciones por entrega.',
    pregunta: '¿Cómo medir si vale la pena automatizar informes con IA?',
    respuesta: 'Cronometra una muestra comparable antes y después de usar IA, incluida la revisión. Bajar de 60 a 20 minutos en 30 informes libera 1.200 minutos, unas 20 horas al mes. Verifica que las correcciones no aumenten.'
  },
  rrhh: {
    ...equipo,
    nombre: 'Recursos Humanos',
    href: '/contacto?motivo=diagnostico&amp;area=rrhh',
    recomendacion: ['Capacitación para tu equipo', '/servicios/capacitacion'],
    repaso: ['Cómo formar al equipo', '/servicios/capacitacion'],
    tarea: 'Preparar guías de bienvenida',
    unidad: 'guías',
    antes: 30, despues: 15, frecuencia: 40,
    problema: 'Cada nueva incorporación necesita una guía de bienvenida. Hay documentos de referencia aprobados y un equipo que conoce el proceso.',
    pasos: [
      ['¿Con qué práctica empezarías?',
        ['Generar las políticas que falten y publicarlas.', 'Crear borradores con fuentes aprobadas y revisión del equipo.', 'Enviar cada guía en cuanto la IA termine.'], 1,
        'Una guía de bienvenida debe reflejar las políticas vigentes. ¿Quién comprueba que el borrador coincide con ellas?'],
      ['¿Qué demostraría que el equipo adoptó la práctica?',
        ['Todos asistieron a la capacitación.', 'El primer borrador fue más rápido.', 'Otra persona repite el proceso y valida cada guía en menos tiempo.'], 2,
        'Un buen primer intento es prometedor. Busca evidencia de que otras personas pueden repetirlo y conservar la calidad.']
    ],
    acierto: 'El equipo conserva la revisión. ¿Puede repetir el proceso?',
    persona: 'Coordinación de capacitación',
    accionPiloto: 'Preparar guías de bienvenida con documentos aprobados y ejemplos ficticios. Medir minutos, errores y cuántas personas repiten la tarea sin apoyo.',
    pregunta: '¿Cómo comprobar si Recursos Humanos adopta la IA?',
    respuesta: 'Pide a una segunda persona que prepare y compruebe una guía de bienvenida con fuentes aprobadas. Si puede repetirla sin ayuda y la revisión completa pasa de 30 a 15 minutos para 40 guías, se liberarían 10 horas al mes.'
  },
  innovacion: {
    ...equipo,
    nombre: 'TI e innovación',
    href: '/contacto?motivo=diagnostico&amp;area=innovacion',
    recomendacion: ['Método AI Champions', '/ai-champions'],
    repaso: ['Mentorías para tu equipo', '/servicios/mentorias'],
    tarea: 'Clasificar incidencias',
    unidad: 'incidencias',
    antes: 12, despues: 6, frecuencia: 120,
    problema: 'Una persona del área ya sabe clasificar incidencias con IA. Quiere convertirse en AI Champion y enseñar el proceso al equipo.',
    pasos: [
      ['¿Cómo harías transferible su experiencia?',
        ['Documentar ejemplos ficticios y practicar juntos la revisión.', 'Encargarle a esa persona todas las incidencias.', 'Enviar al equipo una lista de herramientas.'], 0,
        'Si la única persona que sabe hacerlo se ausenta, ¿cómo aprende el resto del equipo a resolver la tarea?'],
      ['¿Qué validarías antes de replicarlo en otra área?',
        ['El número de herramientas usadas.', 'Que un colega clasifique casos nuevos con igual precisión en menos tiempo.', 'Que la IA nunca pida aclaraciones.'], 1,
        'La transferencia se demuestra cuando otra persona puede resolver un caso nuevo y verificar la clasificación.']
    ],
    acierto: 'Ya hay una práctica compartida. Falta validar si se puede replicar.',
    persona: 'AI Champion del área y un segundo responsable',
    accionPiloto: 'Clasificar incidencias ficticias y revisar el criterio con un colega. Comparar minutos, errores de clasificación y casos que se resuelven sin asistencia.',
    pregunta: '¿Cómo formar AI Champions internos para automatizar tareas?',
    respuesta: 'Un AI Champion prueba una tarea, documenta el criterio y enseña a otra persona a repetirla. Por ejemplo, pasar de 12 a 6 minutos para clasificar 120 incidencias liberaría 12 horas al mes. Contrasta la calidad con una muestra revisada.'
  }
}

export function enlace(key) {
  return casos[key].ruta === 'equipo' ? '/reto?ruta=equipo&area=' + key : '/reto?ruta=aprender&tema=' + key
}

export const campos = {
  inversion: { label: 'Inversión inicial', unit: 'USD', max: 999999999 },
  horas: { label: 'Horas liberadas al mes', unit: 'h', max: 999999 },
  valor: { label: 'Valor de una hora', unit: 'USD', max: 999999 },
  uso: { label: 'Tiempo aprovechable', unit: '%', max: 100 },
  costo: { label: 'Costo adicional al mes', unit: 'USD', max: 999999999 }
}

const formato = new Intl.NumberFormat('es-EC', { maximumFractionDigits: 2 })
const n = valor => formato.format(valor)
const dinero = valor => 'USD ' + n(valor)
const libera = caso => (caso.antes - caso.despues) * caso.frecuencia / 60
export const iniciales = caso => ({ inversion: 900, horas: libera(caso), valor: 20, uso: 75, costo: 0 })

// Hasta dos decimales por importe, hora o porcentaje. Rechaza expresiones,
// miles ambiguos y notación científica. Redondea a centavos solo al final.
export function recuperar(entradas) {
  const errores = {}, valores = {}
  for (const [id, campo] of Object.entries(campos)) {
    const cadena = String(entradas[id] ?? '').trim().replace(',', '.')
    const valor = Number(cadena)
    if (!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(cadena) || valor > campo.max) {
      errores[id] = 'Ingresa un número de 0 a ' + campo.max + '.'
    } else {
      valores[id] = valor
    }
  }
  if (Object.keys(errores).length) return { errores }
  const { inversion, horas, valor, uso, costo } = valores
  const centesimas = num => BigInt(Math.round(num * 100))
  const bruto = centesimas(horas) * centesimas(valor) * centesimas(uso)
  const neto = Number((bruto + 500000n) / 1000000n - centesimas(costo)) / 100
  const meses = inversion === 0 ? 0 : neto <= 0 ? null : inversion / neto
  let plazo, nota
  if (!inversion) {
    plazo = 'Sin inversión inicial'
    nota = neto > 0 ? 'El valor mensual supera los costos desde el inicio.' : 'Revisa el costo mensual. El beneficio neto no es positivo.'
  } else if (meses === null) {
    plazo = 'Sin recuperación'
    nota = 'El valor del tiempo liberado no supera los costos mensuales.'
  } else {
    const redondeo = Math.round(meses * 100) / 100
    plazo = meses < 0.01 ? 'Menos de 0,01 meses'
      : redondeo === 3 && meses > 3 ? 'Más de 3 meses'
      : n(meses) + (redondeo === 1 ? ' mes' : ' meses')
    const faltante = Number(centesimas(inversion) - 3n * centesimas(neto)) / 100
    nota = faltante <= 0 ? 'A este ritmo cubrirías la inversión en los primeros tres meses.'
      : 'Al tercer mes aún faltarían ' + dinero(faltante) + ' para cubrir la inversión.'
  }
  return { valores, neto, meses, plazo, nota }
}

function informe(calc) {
  if (!calc || calc.errores) return ''
  const { inversion, horas, valor, uso, costo } = calc.valores
  return `Inversión inicial de ${dinero(inversion)}.\n${n(horas)} h/mes × ${dinero(valor)}/h × ${n(uso)} % de uso efectivo − ${dinero(costo)}/mes = ${dinero(calc.neto)} netos al mes.\nRecuperación estimada · ${calc.plazo}. ${calc.nota}\nLa capacidad liberada solo se convierte en ahorro de caja si bajan los gastos reales.`
}

export function salida(caso, calc) {
  if (caso.ruta === 'aprender') return caso.texto
  return `${caso.tarea} · Piloto de cuatro semanas\nResponsable sugerido · ${caso.persona}.\n\nSemana 1 · Medir el proceso actual.\nSemanas 2 y 3 · ${caso.accionPiloto}\nSemana 4 · Pedir a otra persona que repita la tarea. Ampliar solo si baja el tiempo sin aumentar los errores.\n\nSupuestos de trabajo\n${informe(calc)}`
}

function datos(caso) {
  return `${caso.frecuencia} ${caso.unidad} al mes. Pasar de ${caso.antes} a ${caso.despues} minutos por tarea liberaría ${libera(caso)} horas al mes.`
}

function hojaExcel(nivel) {
  return `<table class="rt-excel">
    <caption>Facturas de prueba</caption>
    <thead><tr><th scope="col">Fila</th><th scope="col">A · Proveedor</th><th scope="col">B · Factura</th><th scope="col">C · USD</th></tr></thead>
    <tbody>${['Sol', 'Mar', 'Sol'].map((nombre, idx) => `<tr><th scope="row">${idx + 2}</th>
      <td>${nombre}</td><td>A-12</td><td>55</td></tr>`).join('')}</tbody>
  </table>
  <p class="rt-pie">${nivel === 2 ? 'Verifica las columnas A y B.' : 'Tres registros · Un mismo importe'}</p>`
}

function hojaNotas(nivel) {
  return `<p class="rt-papel-tit">Notas de reunión</p>
    <p class="rt-cita">Ana <mark>revisará el informe</mark> el viernes. También hay que <mark>enviarlo al cliente.</mark></p>
    ${nivel === 2 ? `<table class="rt-tabla"><caption>Borrador de la IA</caption>
      <thead><tr><th scope="col">Tarea</th><th scope="col">Responsable</th><th scope="col">Plazo</th></tr></thead>
      <tbody><tr><th scope="row">Revisar</th><td>Ana</td><td>Viernes</td></tr>
      <tr><th scope="row">Enviar</th><td>Ana</td><td>Sin fecha</td></tr></tbody>
    </table>` : '<p class="rt-pie">Dos acciones por organizar</p>'}`
}

function hojaEquipo(caso, nivel) {
  return `<p class="rt-papel-tit">${caso.tarea}</p>
    ${nivel === 1 ? `<p class="rt-contexto">${caso.problema}</p>
      <p class="rt-pie">${caso.frecuencia} ${caso.unidad} al mes</p>` : `
      <div class="rt-grafico">
        <p>Antes <strong>${caso.antes} min</strong></p>
        <progress max="${caso.antes}" value="${caso.antes}" aria-label="Minutos antes"></progress>
        <p>Con IA y revisión <strong>${caso.despues} min</strong></p>
        <progress max="${caso.antes}" value="${caso.despues}" aria-label="Minutos después"></progress>
      </div>
      <p class="rt-pie">${caso.frecuencia} ${caso.unidad} al mes</p>`}
    `
}

export function tablaValidada(caso) {
  const [cabecera, ...filas] = caso.tabla
  return `<table class="rt-validada" aria-label="Tabla validada">
    <thead><tr>${cabecera.map(col => `<th scope="col">${col}</th>`).join('')}</tr></thead>
    <tbody>${filas.map(fila => `<tr>${fila.map(col => `<td>${col || '—'}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`
}

function hojaFinal(caso) {
  if (caso.ruta === 'aprender') return `<p class="rt-papel-tit">${caso.recurso}</p>
    <p class="rt-ejemplo">${caso.texto}</p>
    <details class="rt-ejercicio-resuelto">
      <summary>Ver tabla validada</summary>
      ${tablaValidada(caso)}
      <button class="rt-link" type="button" data-copiar="tabla">${icono('copiar')} Copiar tabla para Excel</button>
      <p class="rt-small" data-estado role="status"></p>
    </details>`
  return `<p class="rt-papel-tit">Piloto de cuatro semanas</p>
    <p class="rt-responsable">${caso.persona}</p>
    <ol class="rt-plan"><li>Medir el proceso actual.</li><li>${caso.accionPiloto}</li><li>Replicar solo si mejora el tiempo sin aumentar los errores.</li></ol>
    <p class="rt-pie" data-resultado></p>`
}

function muestra(key, caso, nivel) {
  const papel = nivel === 3 ? hojaFinal(caso) : key === 'excel' ? hojaExcel(nivel)
    : key === 'reuniones' ? hojaNotas(nivel) : hojaEquipo(caso, nivel)
  return `<div class="rt-muestra">
    <div class="rt-band">
      <span class="rt-meta">${nivel === 3 ? 'Tu herramienta' : 'Ejemplo ficticio'}</span>
      <span class="rt-meta">${nivel === 3 ? '03' : nivel === 2 ? '02' : '01'} / 03</span>
    </div>
    <div class="rt-escena">
      <div class="rt-hoja">${papel}</div>
    </div>
    <div class="rt-score">
      <progress aria-label="Avance de la práctica" max="3" value="${nivel}"></progress>
      <span>Paso ${nivel} de 3</span>
    </div>
  </div>`
}

function ejercicio(key, caso, nivel) {
  const [pregunta, opciones] = caso.pasos[nivel - 1]
  return `<div class="rt-eleccion">
    <p class="rt-fase">${icono('bien')} ${nivel === 1 ? 'Paso 1 · Elige la mejor instrucción' : 'Primera decisión correcta · +15 XP'}</p>
    <h2 id="rt-pregunta">${pregunta}</h2>
    ${nivel === 2 ? `<p>${caso.acierto}</p>` : key === 'excel' ? `<p>${caso.problema}</p>` : ''}
    <div class="rt-opciones" role="group" aria-labelledby="rt-pregunta">
      ${opciones.map((opcion, i) => `<button type="button" data-opcion="${i}"><span aria-hidden="true">${'ABC'[i]}</span>${opcion}</button>`).join('')}
    </div>
    <p class="rt-pista" role="status"></p>
  </div>`
}

function final(caso, conPista) {
  const gerente = caso.ruta === 'equipo'
  const [sugerencia, destino] = conPista ? caso.repaso : caso.recomendacion
  return `<div class="rt-eleccion rt-fin">
    <p class="rt-fase">${icono('bien')} Resultado validado · +25 XP</p>
    <h2 id="rt-pregunta">${gerente ? 'Tu piloto está listo' : 'Listo para usar'}</h2>
    <p>${gerente ? datos(caso) : caso.hallazgo}</p>
    ${gerente ? '<p>Tu ficha incluye los supuestos del simulador. <a class="rt-link" href="#simulador">Ajustar mis cifras</a></p>' : '<p>' + caso.detalle + '</p>'}
    <div class="rt-guardar">
      <button type="button" class="rt-action" data-copiar="recurso">${icono('copiar')} Copiar ${gerente ? 'ficha' : caso.nombre === 'Notas de reunión' ? 'instrucción' : 'fórmula'}</button>
      <button type="button" class="rt-download" data-descarga>${icono('bajar')} Descargar .txt</button>
    </div>
    <p class="rt-small" role="status" data-estado></p>
    ${destino !== caso.href ? `<p class="rt-seguir">${conPista ? 'Para reforzar la práctica' : 'Siguiente paso'} · <a href="${destino}">${sugerencia}</a></p>` : ''}
    <div class="rt-next">
      <a class="rt-link" href="${caso.href}">${destino === caso.href ? sugerencia : caso.accion}${flecha}</a>
      <button class="rt-link" data-repetir type="button">${icono('repetir')} Repetir</button>
    </div>
  </div>`
}

function resultado(calc) {
  if (calc.errores) return '<p class="rt-meta">Resultado pendiente</p><h3>Revisa los campos marcados</h3><p>El cálculo se actualizará cuando los valores sean válidos.</p>'
  const { inversion, horas, valor, uso, costo } = calc.valores
  return `<p class="rt-meta">Plazo de recuperación estimado</p>
    <h3>${calc.plazo}</h3>
    <p class="rt-neto">${dinero(calc.neto)} netos al mes</p>
    <p class="rt-formula">${n(horas)} h × ${dinero(valor)}/h × ${n(uso)} % − ${dinero(costo)}</p>
    ${inversion > 0 && calc.neto > 0 ? `<progress max="100" value="${Math.min(100, 300 * calc.neto / inversion)}" aria-label="Porcentaje de la inversión cubierto en tres meses"></progress>` : ''}
    <p>${calc.nota}</p>`
}




const esCaso = key => typeof key === 'string' && Object.hasOwn(casos, key)

export function leerRuta(url) {
  const tipo = url.searchParams.get('ruta')
  const tema = url.searchParams.get('tema')
  const area = url.searchParams.get('area')
  const porArea = esCaso(area) && casos[area].ruta === 'equipo'
  const porTema = esCaso(tema) && casos[tema].ruta === 'aprender'
  if (url.hash === '#simulador' || tipo === 'equipo' || (!tipo && porArea)) return porArea ? area : 'operaciones'
  if (tipo === 'aprender' || (!tipo && porTema)) return porTema ? tema : 'reuniones'
  return null
}

function progreso() {
  try {
    const dato = JSON.parse(sessionStorage.getItem('ab:reto'))
    const key = dato?.ruta === 'aprender' ? dato.tema : dato?.area
    if (esCaso(key) && dato.ruta === casos[key].ruta && [10, 20, 30].includes(dato.puntos)) {
      return { key, nivel: dato.puntos / 10 }
    }
  } catch { /* Funcionamiento en memoria si el navegador bloquea el almacenamiento. */ }
  return null
}

function descarga(texto, key) {
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'practica-' + key + '.txt'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}

function activar(root) {
  const $ = selector => root.querySelector(selector)
  const portada = $('[data-portada]')
  const cambio = $('.rt-switch')
  const selector = $('#rt-caso')
  const panel = $('[data-juego]')
  // Sin JavaScript, el enlace abre la fórmula explicada en la guía.
  const simulador = $('[data-simulador]')
  $('#simulador').removeAttribute('id')
  simulador.id = 'simulador'
  const camposSim = [...root.querySelectorAll('[data-campo]')]
  const avances = new Map()
  const pistas = new Set()
  const escenarios = new Map() // Cifras solo en memoria mientras se cambia de práctica.
  const anterior = progreso()
  if (anterior) avances.set(anterior.key, anterior.nivel)
  let key, nivel, calculo
  for (const link of portada.querySelectorAll('[data-elegir]')) {
    link.href = enlace(link.dataset.elegir)
  }

  function avisar(accion) {
    const ruta = casos[key].ruta
    const estado = { ruta, tema: ruta === 'aprender' ? key : '', area: ruta === 'equipo' ? key : '', puntos: 10 * nivel }
    try { sessionStorage.setItem('ab:reto', JSON.stringify(estado)) } catch { /* Opcional. */ }
    document.dispatchEvent(new CustomEvent('ab:reto', { detail: { ...estado, accion } }))
  }

  function recalcular() {
    calculo = recuperar(Object.fromEntries(camposSim.map(input => [input.dataset.campo, input.value])))
    for (const input of camposSim) {
      const mensaje = calculo.errores?.[input.dataset.campo]
      const error = $('#rt-error-' + input.dataset.campo)
      input.setAttribute('aria-invalid', mensaje ? 'true' : 'false')
      error.hidden = !mensaje
      error.textContent = mensaje || ''
    }
    $('[data-balance]').innerHTML = resultado(calculo)
    const inelegible = !!calculo.errores
    for (const btn of root.querySelectorAll('[data-copiar], [data-descarga]')) btn.disabled = inelegible
    if ($('[data-resultado]')) {
      $('[data-resultado]').textContent = inelegible ? 'Revisa los supuestos del simulador' : 'Recuperación estimada · ' + calculo.plazo
    }
    for (const msg of root.querySelectorAll('[data-estado]')) msg.replaceChildren()
  }

  function cargarCifras(base) {
    for (const input of camposSim) input.value = base[input.dataset.campo]
    recalcular()
  }

  function pintar(accion, enfocar = false) {
    const caso = casos[key]
    avances.set(key, nivel)
    panel.innerHTML = `<section class="rt-board rt-step-${nivel}" aria-labelledby="rt-pregunta" tabindex="-1">
      ${muestra(key, caso, nivel)}
      ${nivel === 3 ? final(caso, pistas.has(key)) : ejercicio(key, caso, nivel)}
    </section>`
    if (caso.ruta === 'equipo' && nivel === 3) recalcular()
    if (enfocar) {
      const board = $('.rt-board')
      board.focus({ preventScroll: true })
      const bounds = board.getBoundingClientRect()
      if (bounds.top < 0 || bounds.bottom > innerHeight) board.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    avisar(accion)
  }

  function abrir(enfocar = false) {
    key = leerRuta(new URL(location.href))
    panel.hidden = cambio.hidden = !key
    portada.hidden = !!key
    simulador.hidden = !key || casos[key].ruta !== 'equipo'
    $('[data-ir-sim]').href = simulador.hidden ? '/reto?ruta=equipo#simulador' : '#simulador'
    if (!key) {
      const guardado = progreso()
      const volver = $('.rt-retomar')
      volver.hidden = !guardado
      if (guardado) volver.innerHTML = `<a class="rt-link" data-elegir="${guardado.key}" href="${enlace(guardado.key)}">Retomar ${casos[guardado.key].nombre} · paso ${guardado.nivel} de 3${flecha}</a>`
      return
    }
    nivel = avances.get(key) || 1
    selector.value = key
    if (!simulador.hidden) {
      $('[data-hipotesis]').textContent = 'Ejemplo de ' + casos[key].nombre + '. ' + datos(casos[key])
      $('[data-consulta]').href = casos[key].href.replace('&amp;', '&')
      cargarCifras(escenarios.get(key) || iniciales(casos[key]))
      if (location.hash === '#simulador') requestAnimationFrame(() => {
        $('#titulo-simulador').focus({ preventScroll: true })
        simulador.scrollIntoView({ block: 'start', behavior: 'instant' })
      })
    }
    pintar('elegir', enfocar)
  }

  function cambiar(siguiente, enfocar = true) {
    if (!esCaso(siguiente)) return
    const url = new URL(location.href)
    const nueva = new URL(enlace(siguiente), url)
    url.searchParams.delete('area')
    url.searchParams.delete('tema')
    for (const [k, v] of nueva.searchParams) url.searchParams.set(k, v)
    url.hash = ''
    history.pushState(null, '', url)
    abrir(enfocar)
  }

  function responder(btn) {
    const [, , correcta, pista] = casos[key].pasos[nivel - 1]
    if (Number(btn.dataset.opcion) !== correcta) {
      pistas.add(key)
      btn.classList.add('rt-corrige')
      $('.rt-pista').textContent = 'Pista · ' + pista
      $('.rt-pista').scrollIntoView({ block: 'nearest' })
      return
    }
    nivel++
    pintar(nivel === 2 ? 'resolver' : 'validar', true)
  }

  async function copiar(btn) {
    const tipo = btn.dataset.copiar
    const estado = btn.closest('.rt-balance, .rt-fin, .rt-ejercicio-resuelto').querySelector('[data-estado]')
    for (const msg of root.querySelectorAll('[data-estado]')) msg.replaceChildren()
    const texto = tipo === 'estimacion' ? informe(calculo) : tipo === 'tabla'
      ? casos[key].tabla.map(fila => fila.join('\t')).join('\n')
      : salida(casos[key], calculo)
    try {
      await navigator.clipboard.writeText(texto)
      estado.textContent = tipo === 'tabla' ? 'Pega la tabla en A1 de una hoja vacía.' : 'Copiado al portapapeles.'
      avisar('copiar')
    } catch {
      const copia = document.createElement('textarea')
      copia.readOnly = true
      copia.setAttribute('aria-label', 'Texto para copiar manualmente')
      copia.value = texto
      estado.replaceChildren('Copia el texto seleccionado.', copia)
      copia.focus()
      copia.select()
    }
  }

  root.addEventListener('click', event => {
    const btn = event.target.closest('button, a')
    if (!btn) return
    if (btn.hasAttribute('data-elegir') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      cambiar(btn.dataset.elegir)
    } else if (btn.hasAttribute('data-opcion')) responder(btn)
    else if (btn.hasAttribute('data-repetir')) {
      pistas.delete(key)
      nivel = 1
      pintar('repetir', true)
    } else if (btn.hasAttribute('data-copiar')) copiar(btn)
    else if (btn.hasAttribute('data-descarga')) {
      descarga(salida(casos[key], calculo), key)
      avisar('descargar')
    } else if (btn.hasAttribute('data-reset')) {
      escenarios.delete(key)
      cargarCifras(iniciales(casos[key]))
    }
  })
  // Mantener el foco mientras se recorre la lista con las flechas del teclado.
  selector.addEventListener('change', () => cambiar(selector.value, false))
  for (const input of camposSim) input.addEventListener('input', () => {
    escenarios.set(key, Object.fromEntries(camposSim.map(field => [field.dataset.campo, field.value])))
    recalcular()
  })
  window.addEventListener('popstate', () => {
    // Ir al ancla del simulador dentro del caso actual no debe borrar los cambios.
    if (leerRuta(new URL(location.href)) !== key) abrir()
  })
  abrir()
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('[data-reto]')
  if (root) activar(root)
}



