import {piloto} from './piloto.js'
// Everything here enhances content already present in the public HTML.
// No purchase, authentication, personal data or network requests. Progress events go to ruta.js.
const logro = detail => document.dispatchEvent(new CustomEvent('ab:logro', { detail }))
const leccion = () => document.querySelector('.ac-preview')?.dataset.lesson
function setupClip(clip) {
  const video = clip.querySelector('video')
  const button = clip.querySelector('[data-clip]')
  const restore = () => {
    video.controls = false
    button.hidden = false
  }
  restore()
  button.addEventListener('click', async () => {
    video.controls = true
    button.hidden = true
    try {
      await video.play()
      video.focus({ preventScroll:true })
    } catch {
      // Keep the native controls for platforms that block script playback.
      if (video.error) {
        const message = document.createElement('p')
        message.className = 'ac-small'
        message.textContent = 'Este clip no está disponible. Las lecciones de muestra están más abajo.'
        clip.replaceWith(message)
      }
    }
  })
  video.addEventListener('ended', () => {
    const returnFocus = document.activeElement === video
    restore()
    if (returnFocus) button.focus({preventScroll:true})
  })
}

function setupPreview(preview) {
  const controls = preview.querySelector('[data-controls]')
  const prev = controls.querySelector('[data-prev]')
  const next = controls.querySelector('[data-next]')
  const finish = controls.querySelector('[data-finish]')
  const counter = controls.querySelector('[data-index]')
  const stages = [...preview.querySelectorAll('[data-chapter]')]
  const rows = [...preview.querySelectorAll('tbody tr')]
  const highlighted = rows.filter(row=>row.classList.contains('ac-highlight'))
  const output = preview.dataset.lesson === 'proyectos' ? [] :
    rows.map(row=>row.cells[preview.dataset.lesson === 'excel' ? 2 : 1])
  const values = output.map(cell=>cell.textContent)
  let index = 0
  function render(step) {
    const focused = document.activeElement
    index = Math.min(stages.length - 1, Math.max(0, step))
    preview.dataset.step = index
    stages.forEach((el,n) => { el.hidden = n !== index })
    output.forEach((cell,n)=>{cell.textContent = index === 0 ? '—' : values[n]})
    highlighted.forEach(row=>{
      row.classList.toggle('ac-highlight', index > 0)
      row.cells[preview.dataset.lesson === 'proyectos' ? 2 : 1].toggleAttribute('data-found',index===2)
    })
    prev.disabled = index === 0
    next.hidden = index === stages.length - 1
    finish.hidden = !next.hidden
    if (!finish.hidden) logro({ id: 'leccion:' + preview.dataset.lesson + ':pasos', xp: 10, texto: 'Recorriste la lección', origen: counter, tema: preview.dataset.lesson, ruta: 'aprender' })
    counter.textContent = 'Paso ' + (index + 1) + ' de ' + stages.length
    if (focused === next && next.hidden) finish.focus({preventScroll:true})
    if (focused === prev && prev.disabled) next.focus({preventScroll:true})
  }
  prev.addEventListener('click', () => render(index-1))
  next.addEventListener('click', () => render(index+1))
  render(0)
  controls.hidden = false
}

function setupQuiz(quiz) {
  const box = quiz.closest('.ac-practice')
  const buttons = [...quiz.querySelectorAll('button')]
  const feedback = quiz.querySelector('[role=status]')
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      const hit = i === Number(quiz.dataset.answer)
      buttons.forEach(el => el.setAttribute('aria-pressed', String(button === el)))
      quiz.classList.toggle('is-correct', hit)
      if (hit) logro({ id: 'leccion:' + leccion() + ':quiz', xp: 25, texto: 'Práctica de la lección resuelta', origen: button, tema: leccion(), ruta: 'aprender' })
      feedback.textContent = box.querySelector(hit ? '[data-correct]' : '[data-hint]').textContent
      box.querySelector('details').open = false
    })
  })
  quiz.hidden = false
}

function setupCopy(resource) {
  const button = resource.querySelector('[data-copy]')
  const text = resource.querySelector('[data-text]')
  const status = resource.querySelector('[role=status]')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.textContent)
      status.textContent = 'Listo. Se copió al portapapeles.'
      if (leccion()) logro({ id: 'leccion:' + leccion() + ':copiar', xp: 10, texto: 'Te llevaste el material', origen: button })
    } catch {
      const panel = text.closest('details')
      if(panel) panel.open=true
      const range = document.createRange()
      range.selectNodeContents(text)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Texto seleccionado. Usa la opción Copiar de tu dispositivo.'
    }
  })
}

function setupPlans(offer, page) {
  const choices = offer.querySelector('[data-choices]')
  const select = choices.querySelector('select')
  const status = offer.querySelector('[data-selection]')
  const contact = offer.querySelector('[data-contact]')
  const params = new URLSearchParams(location.search)
  const topic = params.get('tema')
  // Keep only known topics. Someone coming from a class can still see the whole catalog.
  const card = [...page.querySelectorAll('[data-course]')].find(el => el.dataset.course === topic)
  if (card) {
    select.value = topic
    card.classList.add('ac-card-suggested')
    const intro = page.querySelector('[data-topic]')
    intro.textContent = 'Para continuar con tu tema, empieza por «' + card.querySelector('h2').textContent + '».'
    intro.hidden = false
  }
  let plan = params.get('acceso') === 'catalogo' ? 'catalogo' : 'individual'
  const buttons = [...offer.querySelectorAll('[data-plan]')].map(a => {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.plan = a.dataset.plan
    button.append(...a.childNodes)
    button.addEventListener('click', () => { plan = button.dataset.plan; offer.dataset.manual = '1'; update() })
    a.replaceWith(button)
    return button
  })
  function update() {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.plan === plan)))
    choices.hidden = plan !== 'individual'
    const intent = new URLSearchParams({ motivo:'curso', acceso:plan })
    if (!choices.hidden) intent.set('tema', select.value)
    const subject = choices.hidden ? 'Todos los minicursos' : select.selectedOptions[0].textContent
    status.textContent = subject + ' · Un mes · Pago único'
    contact.href = '/contacto?' + intent
  }
  select.addEventListener('change', () => { offer.dataset.manual = '1'; update() })
  update()
  status.hidden = false
  contact.hidden = false
  piloto(offer)
}

function setupWebinar(lab) {
  const rows = [...lab.querySelectorAll('tbody tr')]
  const result = lab.querySelector('[data-check]')
  const feedback = result.querySelector('[role=status]')
  const inputs = rows.map((row, i) => {
    const [number, order, price] = [...row.cells].map(cell => cell.textContent)
    const label = document.createElement('label')
    const check = document.createElement('input')
    check.type = 'checkbox'
    check.setAttribute('aria-label', 'Fila ' + number + ', pedido ' + order + ', ' + price)
    label.append(check, number)
    row.cells[0].replaceChildren(label)
    row.dataset.row = i
    row.addEventListener('click', ev => {
      if (!ev.target.closest('label')) check.click()
    })
    check.addEventListener('change', () => {feedback.textContent = ''})
    return check
  })
  lab.querySelector('[data-pick]').hidden = false
  result.hidden = false
  result.querySelector('button').addEventListener('click', () => {
    const selected = inputs.filter(input => input.checked)
    if (selected.length !== 2) {
      feedback.textContent = 'Selecciona dos filas. Ahora tienes ' + selected.length + '.'
      return
    }
    feedback.textContent = inputs[0].checked && inputs[2].checked
      ? (logro({ id: 'webinar', xp: 15, texto: 'Resolviste el ejercicio del webinar', origen: result.querySelector('button'), tema: 'excel' }), 'Acertaste. P12 tiene dos importes distintos. Comprueba el pago antes de corregir el informe.')
      : 'Fíjate en el código del pedido. Dos pedidos diferentes pueden tener el mismo importe. Inténtalo otra vez.'
  })
}

for (const page of document.querySelectorAll('.academia')) {
  page.querySelectorAll('.ac-clip').forEach(setupClip)
  page.querySelectorAll('.ac-preview').forEach(setupPreview)
  page.querySelectorAll('.ac-quiz').forEach(setupQuiz)
  page.querySelectorAll('.ac-resource').forEach(setupCopy)
  page.querySelectorAll('.ac-offer').forEach(offer => setupPlans(offer, page))
  page.querySelectorAll('.ac-lab').forEach(setupWebinar)
}
