// Páginas editoriales. La fuente de cada afirmación se registra en docs/fuentes.md.
export const articulos = [
  {
    path: '/servicios/capacitacion',
    title: 'Capacitación en IA para empresas en Ecuador | Andrés Barriga',
    description: 'Talleres de inteligencia artificial para equipos y jefaturas en Ecuador. Practica con una encuesta y aprende a verificar la clasificación de las respuestas.',
    kicker: 'Formación para equipos',
    heading: 'Capacitación en IA para empresas en Ecuador',
    intro: 'Andrés Barriga enseña a equipos y jefaturas a usar inteligencia artificial en tareas como ordenar documentos, analizar encuestas y preparar informes. Para elegir un taller, identifica primero qué debería saber hacer cada participante al terminar.',
    steps: [
      { title: 'Elige una tarea común', text: 'Si organizas la formación desde Recursos Humanos, pide a cada área un ejemplo. Busca una tarea frecuente que pueda ensayarse con datos ficticios.' },
      { title: 'Practica con un criterio claro', text: 'Para una encuesta, acuerden las categorías antes de usar IA. Pidan que cada clasificación incluya la frase que la justifica.' },
      { title: 'Comprueba la autonomía', text: 'Cambia las respuestas de ejemplo. Observa quién repite el ejercicio sin ayuda, cuántas clasificaciones corrige y cuánto tarda en revisarlas.' }
    ],
    example: {
      title: 'Un comentario puede contener dos opiniones',
      text: 'Prueba con «El material fue claro, pero faltó tiempo para practicar». El resultado esperado incluye dos temas, material y duración. Si la IA solo devuelve «positivo», pide que separe las ideas y conserve la frase que respalda cada una.'
    },
    questions: [
      { q: '¿Qué taller conviene para empezar?', a: 'La alfabetización en IA sirve para practicar instrucciones, extracción de información y revisión de respuestas. El curso ejecutivo se dirige a quienes deben elegir y supervisar automatizaciones.' },
      { q: '¿Se puede trabajar con equipos de varias áreas?', a: 'Sí. Para definir grupos, indica cuántas personas participarán, sus funciones y una tarea común. La modalidad, el calendario y el alcance se acuerdan con la organización.' },
      { q: '¿Cómo sigo practicando después de una clase?', a: 'Elige un minicurso de reuniones, Excel o seguimiento de proyectos. Comprueba si puedes repetir la tarea con otro ejemplo antes de utilizarla en el trabajo.' }
    ],
    cta: { label: 'Preparar una capacitación', href: '/contacto?motivo=diagnostico' },
    related: ['/cursos', '/servicios/aceleracion', '/ai-champions']
  },
  {
    path: '/servicios/aceleracion',
    title: 'Adopción de IA por áreas en Ecuador | Andrés Barriga',
    description: 'Aprende a definir un piloto de IA para Operaciones, Talento Humano o Innovación. Compara tiempo, errores y uso real antes de ampliar el alcance.',
    kicker: 'Consultoría por área',
    heading: 'Cómo llevar la IA a un proceso de tu empresa',
    intro: 'En Ecuador, Andrés Barriga acompaña a equipos que quieren automatizar parte de su trabajo y aprender a mantener la mejora. La aceleración por áreas reúne a quienes conocen el proceso, construyen la prueba y deciden si conviene ampliarla.',
    steps: [
      { title: 'Mide la situación actual', text: 'Elige una tarea y una persona responsable. Anota cuántas veces se repite al mes, cuánto tarda y cuántas correcciones requiere.' },
      { title: 'Prueba una parte del proceso', text: 'En Operaciones, ensaya la consolidación de informes. En Talento Humano, la clasificación de encuestas. Conserva la revisión humana antes de aprobar o enviar el resultado.' },
      { title: 'Decide si conviene ampliar', text: 'Repite la tarea con una carga comparable. Incluye el tiempo de revisión, revisa los errores y comprueba si el equipo puede continuar sin asistencia constante.' }
    ],
    example: {
      title: 'Piloto de informes en Operaciones',
      text: 'En este ejemplo, 30 informes al mes pasan de 60 a 20 minutos cada uno, incluida la revisión. La diferencia equivale a 20 horas mensuales. Antes de presentar el resultado, verifica que la calidad se mantenga y define en qué se utilizará ese tiempo.'
    },
    questions: [
      { q: '¿Cuándo conviene acelerar en lugar de tomar un taller?', a: 'Cuando el área ya puede señalar una tarea, asignar un responsable y medir una mejora. Si todavía está aprendiendo las herramientas, puede comenzar por una capacitación.' },
      { q: '¿Quién debe participar en el piloto?', a: 'La persona que ejecuta la tarea y quien decide sobre su uso. Si intervienen datos internos o conexiones a sistemas, incorpora al área de tecnología desde el diseño.' },
      { q: '¿Qué puedo presentar a gerencia?', a: 'Prepara una comparación antes y después con frecuencia, minutos por tarea, correcciones, costos y personas que usan la solución. Señala aparte las proyecciones de expansión.' }
    ],
    cta: { label: 'Diseñar mi piloto', href: '/reto?ruta=equipo' },
    related: ['/casos/eureka', '/guias/calcular-retorno', '/servicios/asesoria']
  },
  {
    path: '/servicios/mentorias',
    title: 'Mentorías de IA en Ecuador para aprender a automatizar',
    description: 'Aprende con Andrés Barriga a convertir un problema de tu trabajo en una automatización que puedas revisar, corregir y explicar a otra persona.',
    kicker: 'Aprendizaje acompañado',
    heading: 'Mentorías para aprender a automatizar con IA',
    intro: 'Si quieres construir tu propio sistema, una mentoría con Andrés Barriga parte de la tarea que hoy haces a mano. En estas sesiones de IA aplicada en Ecuador, practicas cómo describir el proceso, probar una solución pequeña y corregirla cuando falla.',
    steps: [
      { title: 'Describe lo que haces', text: 'Anota qué recibes, qué decisiones tomas y qué entregas. Para organizar un proyecto, puedes partir de notas de reunión y terminar con una tabla de pendientes.' },
      { title: 'Construye la primera versión', text: 'Usa tres acuerdos ficticios. Pide una tabla con acción, responsable, fecha y estado. Haz que las fechas ausentes queden pendientes de confirmación.' },
      { title: 'Pon a prueba el sistema', text: 'Añade un acuerdo duplicado y uno sin responsable. Explica cómo los detectarías, corrige la instrucción y vuelve a ejecutar el ejercicio con notas distintas.' }
    ],
    example: {
      title: 'Una entrega sin responsable',
      text: '«El viernes se revisa el presupuesto» permite registrar una acción y una referencia de tiempo. La persona responsable sigue sin asignar. Una tabla útil debe dejar ese campo abierto y pedir la fecha exacta si falta el contexto de la reunión.'
    },
    questions: [
      { q: '¿Necesito saber programar?', a: 'Puedes empezar con una hoja de cálculo y ejemplos de texto. Si una regla debe repetirse muchas veces, la mentoría puede explorar fórmulas, macros o un pequeño script según tu experiencia.' },
      { q: '¿Qué llevo a la primera conversación?', a: 'Una descripción breve de la tarea, una entrada ficticia, la salida que esperas y un ejemplo de error. Deja fuera archivos de clientes, contraseñas y datos internos.' },
      { q: '¿Y si busco a alguien que desarrolle todo por mí?', a: 'La mentoría busca que aprendas a construir y revisar la solución. Si necesitas delegar la ejecución, puedes consultar si es posible una derivación a un tercero y acordar el alcance por separado.' }
    ],
    cta: { label: 'Consultar una mentoría', href: '/contacto?motivo=mentoria' },
    related: ['/guias/automatizar-procesos', '/cursos/proyectos', '/cursos/reuniones']
  },
  {
    path: '/servicios/asesoria',
    title: 'Asesoría estratégica de IA en Ecuador | Andrés Barriga',
    description: 'Para líderes que deben elegir una herramienta o un piloto de IA. Evalúa el problema, la calidad de las respuestas y el costo de sostener el cambio.',
    kicker: 'Decisiones de dirección',
    heading: 'Asesoría para decidir dónde invertir en IA',
    intro: 'Andrés Barriga asesora a profesionales y responsables de empresas en Ecuador que necesitan elegir entre herramientas, priorizar proyectos o revisar una iniciativa de inteligencia artificial. La primera pregunta es qué decisión debe quedar resuelta.',
    steps: [
      { title: 'Formula la decisión', text: 'Plantea una pregunta que puedas responder con una prueba. ¿Conviene ampliar las licencias de un asistente o mejorar la plantilla que ya usa el equipo?' },
      { title: 'Compara alternativas', text: 'Prueba ambas opciones con la misma muestra ficticia. Cuenta cuánto tarda cada respuesta, cuántas veces hay que corregirla y qué cuesta mantener la herramienta.' },
      { title: 'Fija un criterio de salida', text: 'Acuerda con el responsable qué errores obligan a detener la prueba, qué mejora justificaría continuar y cuándo se revisará la decisión.' }
    ],
    example: {
      title: 'Antes de comprar más licencias',
      text: 'Supón que pruebas 20 consultas frecuentes. Una plantilla resuelve 14 sin correcciones y el asistente, 16. Revisa los casos que fallaron y calcula el costo por respuesta aceptada. Dos aciertos adicionales por sí solos dicen poco sobre la utilidad para todo el equipo.'
    },
    questions: [
      { q: '¿Puedo pedir asesoría para una decisión individual?', a: 'Sí. Indica qué opciones estás considerando, quién utilizará la herramienta y qué restricción de tiempo o presupuesto condiciona la decisión.' },
      { q: '¿Qué diferencia hay entre asesoría y mentoría?', a: 'La asesoría orienta una decisión sobre prioridades, herramientas o proyectos. La mentoría acompaña a quien quiere practicar y construir personalmente una solución.' },
      { q: '¿Qué pasa si el área ya eligió un proyecto?', a: 'La aceleración por áreas permite probar el proyecto con quienes harán el trabajo y comparar los resultados con el proceso anterior.' }
    ],
    cta: { label: 'Plantear mi decisión', href: '/contacto?motivo=asesoria' },
    related: ['/servicios/mentorias', '/guias/calcular-retorno', '/servicios/aceleracion']
  },
  {
    path: '/ai-champions',
    title: 'Qué es un AI Champion y cómo formarlo | Andrés Barriga',
    description: 'Un AI Champion ayuda a su área a adoptar IA. Conoce el método de Andrés Barriga para detectar una tarea, probar la mejora y enseñar a repetirla.',
    kicker: 'Capacidades internas',
    heading: '¿Qué hace un AI Champion en una empresa?',
    intro: 'Un AI Champion es una persona que conoce el trabajo de su área, resuelve una tarea con IA y enseña a otros a repetirla. En Ecuador, Andrés Barriga trabaja esta capacidad con seis acciones agrupadas en tres etapas.',
    steps: [
      { title: 'Detectar y priorizar', text: 'Pregunta qué obligación vuelve a acumularse cada semana. Elige una tarea frecuente, fácil de comprobar y con un margen claro para corregir errores.' },
      { title: 'Diseñar y construir', text: 'Define cómo reconocer un resultado correcto y crea una primera versión con datos de práctica. Documenta una excepción que requiera intervención humana.' },
      { title: 'Medir y escalar', text: 'Pide a un compañero que repita la tarea siguiendo únicamente las instrucciones. Compara el tiempo y los errores antes de compartir el proceso con otra área.' }
    ],
    example: {
      title: 'La prueba de la segunda persona',
      text: 'Imagina que una coordinadora convierte comentarios de clientes en una lista de mejoras. Entrega a un colega una plantilla, cinco comentarios ficticios y una regla para los casos ambiguos. Si él detecta la excepción y explica qué revisar, el aprendizaje empieza a circular.'
    },
    questions: [
      { q: '¿Tiene que pertenecer al área de tecnología?', a: 'Puede trabajar en Operaciones, Educación Continua, Talento Humano o cualquier otra área. Su punto de partida es conocer la tarea y querer enseñarla.' },
      { q: '¿Qué señales ayudan a elegir a alguien?', a: 'Busca a quien identifica tareas repetitivas, contrasta resultados con la fuente y explica sus decisiones. Una práctica breve en pareja permite observar esas conductas.' },
      { q: '¿Los puntos de un reto acreditan a un AI Champion?', a: 'Los puntos solo indican avance en una práctica. Para valorar la adopción, comprueba que la mejora se use en el trabajo y que otra persona pueda reproducirla.' }
    ],
    cta: { label: 'Probar un reto de equipo', href: '/reto?ruta=equipo' },
    related: ['/casos/eureka', '/servicios/mentorias', '/servicios/aceleracion']
  },
  {
    path: '/casos/eureka',
    title: 'Quick Wins de Eureka UEES | 8 proyectos de IA aplicada',
    description: 'El piloto de Eureka UEES registró 1.525 horas anuales de capacidad liberada según mediciones del equipo. Conoce los proyectos y el potencial de expansión.',
    kicker: 'Caso documentado · Ecuador',
    heading: 'Qué logró el primer ciclo de Quick Wins en Eureka',
    intro: 'Entre febrero y abril de 2026, el Centro de Emprendimiento Eureka de la UEES trabajó en ocho proyectos de automatización. El equipo completó seis soluciones. Las mediciones de los usuarios equivalen a 1.525 horas de trabajo liberadas al año.',
    steps: [
      { title: 'Entender la tarea', text: 'Cada colaborador explicó su proceso a un participante de las mentorías de IA. Entre los casos figuraban el registro de estudiantes, la emisión de certificados y la preparación de reportes.' },
      { title: 'Probar con el área', text: 'Los participantes construyeron soluciones junto a quienes conocían cada tarea. De los ocho proyectos de este primer ciclo, dos quedaron sin implementar.' },
      { title: 'Distinguir los escenarios', text: 'El informe estima un potencial total de 3.905 horas anuales si se amplían los casos seleccionados. Esta proyección incluye el escenario de partida. Sumar ambas cifras duplicaría parte del beneficio.' }
    ],
    example: {
      title: 'Educación Continua y los certificados',
      text: 'Una de las soluciones preparaba correos y certificados de cursos para su revisión. Para evaluar algo similar en tu equipo, compara cuánto tarda un lote del mismo tamaño, cuántos documentos requieren corrección y quién autoriza su envío.'
    },
    questions: [
      { q: '¿Cómo se interpretan las 1.525 horas?', a: 'Es la capacidad anual estimada a partir de los tiempos que midieron los usuarios durante el piloto. El proyecto duró alrededor de tres meses. La cifra expresa tiempo de trabajo, no dinero cobrado.' },
      { q: '¿Quién participó en el programa?', a: 'Andrés Barriga participó en el diseño y la dirección de Quick Wins desde Eureka. Los colaboradores de la UEES y los participantes de las mentorías trabajaron juntos en las soluciones.' },
      { q: '¿De dónde vienen los datos?', a: 'Del informe de resultados de Quick Wins del 10 de junio de 2026 y de la documentación metodológica de Eureka UEES. Son mediciones del propio programa. Cada organización debe validar su escenario con datos de su proceso.' }
    ],
    cta: { label: 'Estimar el impacto en mi área', href: '/reto?ruta=equipo#simulador' },
    related: ['/cursos/excel', '/ai-champions', '/servicios/aceleracion']
  },
  {
    path: '/guias/automatizar-procesos',
    title: 'Cómo automatizar un proceso con IA paso a paso | Ecuador',
    description: 'Crea un sistema sencillo para convertir pedidos por correo en una tabla. Practica con ejemplos ficticios y descubre cuándo usar una fórmula, un script o IA.',
    kicker: 'Guía práctica · Automatización',
    heading: 'Cómo crear un sistema que automatice una tarea',
    intro: 'Empieza por una sola operación. Para pasar pedidos de un correo a una hoja de cálculo, usa IA para interpretar el texto, reglas para validar los campos y una persona para resolver las excepciones. Puedes probar este flujo sin conectar tu correo real.',
    steps: [
      { title: 'Define la tabla de salida', text: 'Abre una hoja con cinco columnas. Usa código del pedido, producto, cantidad, fecha de entrega y estado. Crea tres mensajes ficticios, uno completo, uno incompleto y uno repetido.' },
      { title: 'Ensaya la extracción', text: 'Prueba esta instrucción con tus mensajes ficticios. «Crea una fila por mensaje. Extrae código, producto, cantidad y fecha. Conserva cada código. Sustituye datos ausentes por pendiente y marca esas filas con el estado revisar».' },
      { title: 'Controla las excepciones', text: 'Resalta códigos repetidos en la hoja. Revisa los datos pendientes y las cantidades menores que uno. Prueba luego un script que envíe las filas dudosas a una pestaña de revisión y deje intacta la tabla original.' }
    ],
    example: {
      title: 'Del mensaje a una fila que puedes comprobar',
      text: 'Con «Pedido P17, ocho cuadernos», el resultado esperado es P17 · cuadernos · 8 · pendiente · revisar. Si llega otra vez P17, conserva ambos mensajes para comprobar si fue un duplicado o una corrección. Evita contar 16 cuadernos automáticamente.'
    },
    questions: [
      { q: '¿Puedo empezar sin saber programar?', a: 'Sí. Prueba primero una hoja con filtros y una instrucción de extracción. Si después quieres automatizar pasos repetidos en Google Sheets, puedes practicar con Apps Script.' },
      { q: '¿Cuándo basta una fórmula de Excel?', a: 'Cuando el dato ya está organizado y la regla es exacta, como detectar un código repetido. La IA puede ayudar antes, al interpretar mensajes escritos de formas distintas.' },
      { q: '¿Quién puede enseñarme a automatizar mi negocio en Ecuador?', a: 'Andrés Barriga ofrece mentorías para aprender a construir y probar tu propia solución. Si varias personas comparten el proceso, la aceleración por áreas permite ensayarlo con el equipo.' }
    ],
    cta: { label: 'Practicar con una hoja de cálculo', href: '/reto?ruta=aprender&tema=excel' },
    related: ['/cursos/excel', '/cursos/proyectos', '/servicios/mentorias']
  },
  {
    path: '/guias/calcular-retorno',
    title: 'Cómo calcular el plazo de recuperación de un piloto de IA',
    description: 'Convierte minutos por tarea en horas mensuales, descuenta costos y estima en cuántos meses se recuperaría un piloto de IA. Ejemplo en dólares.',
    kicker: 'Guía de medición',
    heading: '¿En cuántos meses se recuperaría el piloto?',
    intro: 'Para estimar el plazo de recuperación o payback, divide la inversión inicial entre el beneficio mensual neto, siempre que sea positivo y estable. Al valorar horas liberadas, el plazo indica cuándo la capacidad recuperada igualaría el costo del piloto.',
    steps: [
      { title: 'Pasa de minutos a horas', text: 'Resta al tiempo anterior el tiempo nuevo, incluida la revisión. Multiplica la diferencia por las repeticiones mensuales y divide entre 60.' },
      { title: 'Calcula el beneficio mensual', text: 'Multiplica las horas por su valor y por la fracción que el equipo puede aprovechar. Descuenta licencias, mantenimiento y demás costos mensuales adicionales.' },
      { title: 'Contrasta el plazo', text: 'Divide la inversión inicial por el beneficio mensual neto. Repite el cálculo con un uso menor. Si el beneficio es cero o negativo, el escenario no recupera la inversión inicial.' }
    ],
    example: {
      title: 'Dos escenarios para el mismo informe',
      text: 'Ejemplo ilustrativo. Liberar 40 minutos en 30 informes equivale a 20 horas al mes. A USD 20 por hora, con 75 % de uso efectivo y sin costo adicional, el beneficio sería USD 300 al mes. Una inversión de USD 900 se recuperaría en 3 meses. Con 50 % de uso, tardaría 4,5 meses.'
    },
    questions: [
      { q: '¿Qué diferencia hay entre payback y ROI?', a: 'El payback expresa cuánto tiempo tomaría recuperar la inversión. El ROI expresa en porcentaje la ganancia neta de un período respecto a la inversión. Para comparar proyectos, utiliza el mismo período y criterio de costos.' },
      { q: '¿Cuándo se convierte el tiempo en ahorro de caja?', a: 'Cuando puedes demostrar una reducción de gasto, por ejemplo, menos horas extra pagadas. Si el equipo dedica el tiempo a otra tarea dentro de su jornada, registra capacidad liberada.' },
      { q: '¿Cómo compruebo el cálculo en mi empresa?', a: 'Durante el piloto registra volumen, tiempo, correcciones y costos. Reemplaza los supuestos con esas mediciones. Si el uso cambia de un mes a otro, acumula los beneficios de cada mes hasta cubrir la inversión.' }
    ],
    cta: { label: 'Probar mis cifras', href: '/reto?ruta=equipo#simulador' },
    related: ['/casos/eureka', '/servicios/aceleracion', '/servicios/asesoria']
  },
  {
    path: '/andres-barriga',
    title: 'Andrés Barriga Gonzaga | Consultor y docente de IA en Ecuador',
    description: 'Conoce la experiencia de Andrés Barriga en educación continua, mentorías y adopción de IA en Ecuador, su trabajo en Eureka UEES y sus publicaciones.',
    kicker: 'Perfil profesional',
    heading: 'Andrés Barriga Gonzaga',
    intro: 'Andrés Barriga es docente y consultor de inteligencia artificial aplicada a negocios en Ecuador. Enseña a profesionales y equipos a identificar tareas repetitivas, construir automatizaciones y comprobar qué cambia en el trabajo cotidiano.',
    steps: [
      { title: 'Docencia y formación', text: 'Es magíster en Administración de Empresas por la Universidad Técnica Federico Santa María. La Universidad Espíritu Santo lo presenta como docente de Estrategia y Análisis de Negocios e instructor de su certificación ejecutiva en IA para la productividad.' },
      { title: 'Mentorías en Eureka', text: 'Desde el Centro de Emprendimiento Eureka de la UEES, ha liderado formación en inteligencia artificial y participado en el diseño de Quick Wins. En este programa, estudiantes y colaboradores trabajan juntos sobre tareas de la organización.' },
      { title: 'Investigación en Ecuador', text: 'Es coautor del informe Global Entrepreneurship Monitor Ecuador 2025, publicado en abril de 2026. En la revista Punto de Vista de la UEES escribió sobre cómo pasar del aprendizaje de una herramienta a su uso en una empresa.' }
    ],
    example: {
      title: 'Un taller con 495 participantes',
      text: 'El 20 de mayo de 2026, Andrés cofacilitó el taller Beyond Limits de creación de asistentes de IA. Los participantes trabajaron con preguntas frecuentes de un negocio de camisetas. Guinness World Records reconoce a la Universidad Espíritu Santo por el taller, con 495 participantes.'
    },
    questions: [
      { q: '¿Con quién trabaja Andrés Barriga?', a: 'Con personas que quieren practicar una tarea, jefaturas que deben evaluar herramientas y equipos que necesitan mejorar un proceso. El punto de partida depende de lo que cada persona quiera lograr.' },
      { q: '¿Dónde puedo ver un ejemplo de su trabajo?', a: 'El caso de Eureka explica qué tareas se abordaron, cuántas soluciones se completaron y cómo interpretar las horas de trabajo liberadas durante el primer ciclo de Quick Wins.' },
      { q: '¿Cómo puedo empezar?', a: 'Prueba una tarea breve para aprender por tu cuenta o prepara un piloto para tu área. Si ya tienes una decisión concreta, puedes plantearla en una consulta de asesoría.' }
    ],
    cta: { label: 'Explorar los servicios', href: '/servicios' },
    related: ['/casos/eureka', '/servicios/mentorias', '/servicios/asesoria']
  }
]

const certificacion = {
  label: 'UEES · Certificación Ejecutiva en IA para la Productividad',
  href: 'https://uees.edu.ec/diplomados/certificacion-ejecutiva-en-inteligencia-artificial-para-la-productividad/'
}
const articulo = {
  label: 'Punto de Vista, UEES · Andrés Barriga sobre adopción de IA',
  href: 'https://puntodevista.uees.edu.ec/el-record-guinness-fue-solo-el-comienzo-las-capacidades-de-ia-que-ecuador-necesita'
}
const gem = {
  label: 'GEM Ecuador 2025 · Informe completo (PDF)',
  href: 'https://uees.edu.ec/wp-content/uploads/2026/05/GEM-2025.pdf'
}
const guinness = {
  label: 'Guinness World Records · Taller de creación de asistentes de IA',
  href: 'https://www.guinnessworldrecords.com/world-records/781376-largest-ai-assistant-creation-workshop'
}

export const referencias = {
  '/andres-barriga': [certificacion, gem, articulo, guinness],
  '/ai-champions': [articulo],
  '/servicios/capacitacion': [certificacion],
  '/guias/calcular-retorno': [{
    label: 'OpenStax · Cálculo del plazo de recuperación (en inglés)',
    href: 'https://openstax.org/books/principles-managerial-accounting/pages/11-2-evaluate-the-payback-and-accounting-rate-of-return-in-capital-investment-decisions'
  }]
}

