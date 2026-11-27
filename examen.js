/* Datos de la sección «Examen y ejercicios». Solo datos: la pantalla está en index.html.
   Fuentes: «Información sobre el examen» y los modelos de examen de cada asignatura, la «Clase examen» de Diseño curricular,
   los enunciados de tus actividades (con sus criterios y pesos) y tus propios trabajos entregados.
   Las guías de respuesta son orientativas (las he redactado yo a partir de esas fuentes): contrástalas con tus temas y con lo que diga tu docente. */

window.EXAMEN_COMUN = {
  formato: [
    "El examen vale el 60 % de la nota y la evaluación continua el 40 %. Hay que aprobar el examen para que cuente la evaluación continua (que se guarda para la siguiente convocatoria si suspendes).",
    "Es 100 % práctico: un único caso práctico de 10 puntos. Se proponen 2 casos y eliges 1 (si respondes a los dos, solo se corrige el primero).",
    "Cada caso viene dividido en apartados con su puntuación: puedes asegurar puntos en los que domines aunque otros se te den peor.",
    "Extensión máxima: 2 caras de folio. Lo que sobrepase ese límite no se corrige.",
    "No hace falta memorizar definiciones: lo que se evalúa es aplicar lo que has hecho en la evaluación continua y en clase.",
    "Ortografía: cada falta grave resta 0,25 (máximo 1 punto en todo el examen); cada tres faltas leves o de sintaxis restan 0,10 (máximo 0,5).",
    "El examen en blanco se califica con 0. Se responde en la lengua vehicular de la asignatura."
  ],
  plantilla: [
    "Lee los dos casos enteros y elige el que te dé más apartados seguros (mira los puntos de cada uno).",
    "Reparte las dos caras según los puntos: un apartado de 3 puntos merece más espacio que uno de 1,5.",
    "Responde en el mismo orden y con la misma numeración del enunciado; escribe el número y la puntuación de cada apartado.",
    "Si piden «2» o «3» cosas, da exactamente esas (ni una menos ni muchas más) y márcalas: «1.», «2.»…",
    "En cada apartado: qué eliges → por qué (argumenta con el caso) → cómo lo aplicas (cuándo, quién, qué hace el alumnado).",
    "Usa los datos del caso (nombres, curso, momento del año): una respuesta que podría valer para cualquier caso puntúa menos.",
    "Cita a los autores o conceptos de los temas solo cuando aporten; evita «contenidos generales que no responden a lo que se pide».",
    "Deja 5 minutos para repasar ortografía y comprobar que has respondido a todos los apartados."
  ]
};

window.EXAMEN = {

/* ===================================================== APRENDIZAJE Y DESARROLLO DE LA PERSONALIDAD */
aprendizaje: {
  resumen: "Casos sobre alumnado concreto (NEE, adolescencia, redes, estatus sociométrico, familia) con apartados de 2 a 3 puntos.",
  casos: [
    { titulo: "Caso 1 · Teo, baja visión (ACNEAE)",
      enunciado: "Teo, alumno de tu clase con baja visión, es ACNEAE según Orientación. Se comporta de forma respetuosa y está integrado en el grupo, pero un profesor se muestra reacio a favorecer su inclusión (dice que, al recibir apoyo de la ONCE, no debería ser atendido en el aula ordinaria). Teo se siente discriminado y empieza a mostrar problemas de conducta; la familia ha tenido conflictos con ese profesor.",
      apartados: [
        { n:"2.1", pts:3, t:"Tres pautas generales para que Teo acceda al currículo y optimice su aprendizaje. Argumenta.",
          g:["Ubicación y entorno: sitio cerca de la pizarra, buena iluminación sin deslumbramientos, aula ordenada y con espacios libres de obstáculos.",
             "Materiales y formato adaptados: tipografía grande y alto contraste, textos ampliados o digitales con lector de pantalla, descripciones verbales de lo que se escribe o se proyecta.",
             "Tiempo y metodología: más tiempo para tareas visuales, instrucciones orales claras, apoyo entre iguales y coordinación con la ONCE y el departamento de Orientación.",
             "Argumenta con el principio de inclusión y de aprendizaje significativo: la adaptación no baja el nivel, elimina barreras de acceso."] },
        { n:"2.2", pts:2, t:"¿Cómo influyen las actitudes del profesor reacio en el rendimiento de Teo?",
          g:["Las expectativas del docente condicionan el rendimiento (efecto Pigmalión): si espera poco, el alumno recibe menos oportunidades y apoyo.",
             "Afecta al autoconcepto y la autoestima: Teo se siente discriminado, pierde motivación y confianza.",
             "Consecuencias: problemas de conducta, menor participación y deterioro de la relación familia-centro.",
             "Cierra con una idea de mejora: formación y coordinación del claustro."] },
        { n:"2.3", pts:2.5, t:"Dos beneficios de la interacción con sus compañeros para el desarrollo de Teo.",
          g:["Desarrollo social y emocional: habilidades sociales, empatía, sentimiento de pertenencia y autoestima.",
             "Desarrollo cognitivo: aprender con otros (zona de desarrollo próximo, aprendizaje cooperativo): los iguales ofrecen apoyo y modelos.",
             "Relaciónalo con el caso: Teo ya es aceptado por el grupo, que es un factor protector frente a la actitud del profesor."] },
        { n:"2.4", pts:2.5, t:"Como tutor/a, mediador entre el profesor y la familia: fases que seguirías.",
          g:["Fases de la mediación: premediación (hablar por separado con cada parte), presentación y reglas, «cuéntame» (cada parte expone su versión), aclarar el problema, proponer soluciones, llegar a un acuerdo y seguimiento.",
             "Aplícalas al caso: quién participa (profesor, familia, tutor, Orientación), dónde y cuándo, qué compromiso podría salir (adaptaciones concretas) y cómo revisarlo."] }
      ] },
    { titulo: "Caso 2 · Lucía, 16 años, redes y retraimiento",
      enunciado: "Lucía, 16 años, centro rural, siempre participativa y con buen rendimiento y relaciones sociales (destaca en las áreas artísticas). En los últimos meses llega cansada, está distraída, participa menos, entrega tareas incompletas o fuera de plazo, pasa mucho tiempo en redes sociales (afecta a su descanso), se compara con otras chicas, tiene inseguridad con su imagen corporal y se aísla en los recreos.",
      apartados: [
        { n:"2.1", pts:2, t:"Dos beneficios y dos riesgos del uso de redes móviles en adolescentes. Justifica.",
          g:["Beneficios: comunicación y mantenimiento de relaciones, acceso a información y aprendizaje, espacio de expresión de la identidad y de pertenencia a grupos.",
             "Riesgos: alteración del sueño y rendimiento, comparación social e insatisfacción con la imagen corporal, ciberacoso y adicción o uso problemático.",
             "Une cada uno con algo del caso (cansancio, comparación, aislamiento)."] },
        { n:"2.2", pts:3, t:"Estatus sociométrico actual de Lucía, argumentado, con dos características y dos consecuencias.",
          g:["Estatus probable: ignorada o aislada (antes era popular: el estatus cambia). Argumenta con el caso: se aísla, participa menos, pasa desapercibida, sin conductas agresivas.",
             "Características del ignorado: pasa desapercibido, permanece aislado, no muestra conductas sociales negativas ni prosociales, el profesorado lo percibe mejor que sus iguales.",
             "Consecuencias: soledad, baja autoestima, riesgo de ansiedad o depresión, menor ajuste escolar y menos oportunidades de aprendizaje social."] },
        { n:"2.3", pts:2.5, t:"Cómo afectan los cambios de la pubertad a la imagen y la autoestima de Lucía.",
          g:["Cambios físicos rápidos y variables → preocupación por el cuerpo y la apariencia; comparación con el ideal de las redes.",
             "En la adolescencia el autoconcepto físico pesa mucho en la autoestima global, y las chicas son más vulnerables a la insatisfacción corporal.",
             "Añade el efecto de la aceptación del grupo de iguales y relaciónalo con su retraimiento actual."] },
        { n:"2.4", pts:2.5, t:"Dos características que debería seguir el docente para ayudar a Lucía. Justifica.",
          g:["Empatía y escucha activa: crear un espacio seguro para que cuente lo que le pasa, sin etiquetar.",
             "Expectativas positivas y refuerzo de sus fortalezas (el arte): darle visibilidad y papeles en los que tenga éxito.",
             "Coordinación con familia y Orientación, y seguimiento del cambio de conducta (sueño, uso de redes)."] }
      ] }
  ],
  trabajos: [
    { nombre:"Cuaderno del tutor II · Las relaciones en el aula (Padlet)", formato:"Padlet + Word solo con el enlace. Sin extensión máxima.",
      pide:["Situación conflictiva en un aula (10-15 líneas) y cinco protagonistas (25-30 líneas).",
             "Asignar un alumno a cada estatus sociométrico (popular, rechazado, controvertido, ignorado, promedio) y justificarlo.",
             "P1: relación del estatus con el apego y la educación parental. P2: fenómenos de influencia grupal en cada alumno. P3: intervención de la tutora y estrategias. P4: utilidad del sociograma."],
      competencias:["Identificar el estatus sociométrico a partir de conductas.","Relacionar estilos parentales (autoritativo, autoritario, permisivo, negligente) y apego (seguro, evitativo, ambivalente) con la conducta.",
             "Fenómenos de grupo: facilitación social, conformidad, polarización, desindividualización, sesgo endogrupal, holgazanería social.",
             "Estrategias de ajuste social: cooperativo, normas, cohesión, sociograma; citar con APA 7."] }
  ],
  consejos:["Para cada alumno del caso practica la cadena: conducta → estatus → posible causa (familia/apego) → fenómeno de grupo → medida de intervención.",
            "Una hipótesis nunca es una causa: usa «puede estar asociado a», como hiciste en el Cuaderno II.",
            "En el modelo de examen los apartados puntúan 2-3 puntos: cada uno pide 2-3 ideas bien argumentadas, no una definición larga."]
},

/* ===================================================== DIDÁCTICA DE DIBUJO Y ARTES PLÁSTICAS */
didactica: {
  resumen: "Diseñar una intervención didáctica para un grupo concreto: cuestionario previo, tres sesiones con metodología, salida y recursos.",
  casos: [
    { titulo: "Caso 1 · El arte y la Tierra (3.º ESO, EPVA)",
      enunciado: "Juan, profesor de EPVA, organiza una actividad por el Día de la Tierra con 3.º de ESO (25 alumnos: 13 chicas y 12 chicos). Unos tienen fuerte interés por el arte y el medio ambiente, otros se inclinan más por ciencias y tecnología, y algunos se distraen y están poco motivados con las actividades artísticas.",
      apartados: [
        { n:"1", pts:null, t:"Cuestionario de conocimientos previos con cinco preguntas sobre los intereses del alumnado en el área artística.",
          g:["Cinco preguntas claras y variadas (abiertas y cerradas), que midan conocimientos previos e intereses: qué artistas o estilos conocen, qué técnicas han usado, qué les gusta dibujar o crear, qué les preocupa del medio ambiente, cómo prefieren trabajar (solos o en grupo).",
             "Indica cuándo se pasa (inicio, evaluación inicial) y para qué se usará (ajustar actividades y agrupamientos)."] },
        { n:"2", pts:null, t:"Propón y describe tres sesiones y la metodología. Justifica.",
          g:["Metodología activa coherente con el grupo heterogéneo: aprendizaje basado en proyectos o retos, o aprendizaje cooperativo, con producto final (por ejemplo, una instalación o mural con materiales reciclados).",
             "Sesión 1: motivación y conocimientos previos (cuestionario, referentes de arte y naturaleza como Land Art / Andy Goldsworthy). Sesión 2: creación en equipos con roles. Sesión 3: finalización, exposición y evaluación (rúbrica, coevaluación y autoevaluación).",
             "Justifica con el perfil: intereses mixtos arte/ciencia → proyecto interdisciplinar; poca motivación → reto y producto real."] },
        { n:"3", pts:null, t:"Salida didáctica fuera del centro para este grupo. Razona.",
          g:["Propón una salida concreta (parque natural, huerto, playa o río para recoger material, museo con arte y naturaleza) y su vínculo con el proyecto.",
             "Razónala: observación directa, motivación, conexión arte-ciencia; cita organización (autorización, seguridad, tiempo)."] },
        { n:"4", pts:null, t:"Tres recursos necesarios en el desarrollo de las sesiones.",
          g:["Materiales (reciclados, papel, pinturas), espaciales (aula-taller, patio o salida) y tecnológicos o humanos (proyector, cámara, otros docentes, artista invitado).",
             "Di para qué sirve cada uno en las sesiones."] }
      ] },
    { titulo: "Caso 2 · Fotografiando la ciudad (CFGS)",
      enunciado: "En 2.º de un ciclo formativo de grado superior, Sara propone un proyecto de fotografía documental sobre un aspecto de la vida urbana. Grupo de 18. Sofía tiene mucho ojo para los detalles pero dificultades con equipos complejos; Pedro domina la tecnología pero descuida el contenido y la narrativa.",
      apartados: [
        { n:"1", pts:null, t:"Cuestionario de conocimientos previos con cinco preguntas.",
          g:["Cinco preguntas sobre conocimientos técnicos (cámara, exposición, edición), referentes de fotografía documental, experiencia previa e intereses.",
             "Incluye alguna pregunta de narrativa para detectar casos como el de Pedro."] },
        { n:"2", pts:null, t:"Tres sesiones y metodología. Justifica.",
          g:["Aprendizaje basado en proyectos con trabajo por parejas o equipos y fases: referentes y planificación, trabajo de campo, selección, edición y presentación.",
             "En FP recuerda que se habla de resultados de aprendizaje, no solo de competencias."] },
        { n:"3", pts:null, t:"Actividades para mejorar el aprendizaje de Sofía y Pedro y ayudar a su integración.",
          g:["Parejas o grupos con roles complementarios (Sofía aporta mirada y detalle, Pedro apoyo técnico): tutoría entre iguales.",
             "Para Pedro: ejercicios de narrativa (secuencia, guion visual, texto con la imagen). Para Sofía: práctica guiada con el equipo y fichas paso a paso.",
             "Evaluación formativa y feedback individual; ambos se sienten útiles ante el grupo."] },
        { n:"4", pts:null, t:"Tres recursos necesarios.",
          g:["Cámaras, trípodes y software de edición; referentes documentales; espacio para el visionado y la exposición. Justifica brevemente cada uno."] }
      ] }
  ],
  trabajos: [
    { nombre:"Actividad inicial · Propuesta didáctica (Situación de aprendizaje)", formato:"PDF de 2 páginas sin contar referencias, Calibri 12 con interlineado 1,5 (tabla Calibri 9). Temas 2, 3 y 4.",
      pide:["Elegir curso, 1-2 competencias específicas con sus saberes básicos y una metodología activa (ABP, ABProblemas, ABRetos…).",
             "Rellenar la ficha: título y curso, introducción, 2-5 objetivos didácticos, contenidos/competencias/criterios, aspectos organizativos (tiempo, espacio, recursos, agrupamientos), metodología y evaluación.",
             "Evaluación: tipo, instrumento y cómo se aplican la heteroevaluación, la coevaluación y la autoevaluación."],
      competencias:["Diseñar con una metodología activa concreta y justificarla.","Evaluar con instrumentos (rúbrica, lista de cotejo, diario).","Citar con APA 7."] }
  ],
  consejos:["Tu Situación de aprendizaje «Retratos del barrio» ya contiene todo lo que pide este examen: reutiliza su estructura.",
            "Con 3 sesiones: sesión 1 inicio y motivación, sesión 2 desarrollo, sesión 3 cierre y evaluación.",
            "Si el enunciado nombra a alumnos con una dificultad (como Sofía y Pedro), responde también con medidas para ellos."]
},

/* ===================================================== INNOVACIÓN DOCENTE E INICIACIÓN A LA INVESTIGACIÓN */
innovacion: {
  resumen: "Diseñar un proyecto innovador (SA/UD/UT) con necesidad de partida, metodología, tres sesiones e instrumento para recoger el proceso.",
  casos: [
    { titulo: "Caso 1 · Arte, innovación y ODS 10",
      enunciado: "Diseñas un proyecto docente innovador en Dibujo y Artes Plásticas motivado por tensiones sociales y comportamientos discriminatorios entre el alumnado por la falta de tolerancia cultural y racial. Grupo heterogéneo en origen y cultura. Debes diseñar una propuesta didáctico-artística (SA/UD/UT) que trabaje el ODS 10: reducción de las desigualdades.",
      apartados: [
        { n:"1", pts:null, t:"Necesidades de partida, perfil de destinatarios, curso, asignatura y contexto (justificados).",
          g:["Cuenta la necesidad: discriminación y falta de tolerancia en un grupo multicultural; qué se observa.",
             "Elige y justifica curso y asignatura (por ejemplo 3.º de ESO, EPVA), nº de alumnos, origen diverso, contexto del centro."] },
        { n:"2", pts:null, t:"Metodología de enseñanza relacionada con la propuesta (proyectos, problemas, retos, creación…).",
          g:["Elige una (ABP, ABRetos o aprendizaje basado en la creación) y explica por qué encaja con el ODS 10: trabajo cooperativo, pensamiento crítico, producto con sentido social.",
             "Menciona el papel del alumnado y del docente."] },
        { n:"3", pts:null, t:"Planificar la SA/UD/UT de tres sesiones para un aprendizaje significativo.",
          g:["Sesión 1: sensibilización y conocimientos previos (imágenes, un artista que trate la desigualdad o la identidad). Sesión 2: creación en equipos mixtos (cartel, fotoensayo, instalación). Sesión 3: exposición, reflexión y evaluación.",
             "Conecta con conocimientos previos y con la vida real del alumnado para que sea significativo."] },
        { n:"4", pts:null, t:"Diseñar y justificar el instrumento metodológico para recoger el proceso y los resultados.",
          g:["Elige uno (fotolibro, exposición, fanzine, portafolio, diario de aprendizaje, fotoensayo…) y explica qué recogerá y por qué es adecuado.",
             "Indica quién lo usa y cómo servirá para evaluar y difundir."] }
      ] },
    { titulo: "Caso 2 · Performance, autoconcepto e identidad (2.º ESO)",
      enunciado: "Has detectado problemas de autoestima y autonomía y preparas un proyecto de innovación con el enfoque de Investigación Basada en Artes (IBA), usando la performance como instrumento metodológico para trabajar identidad y autoconcepto con 2.º de ESO (¿quién soy?, ¿quiénes son los otros?, ¿cómo deseo ser?).",
      apartados: [
        { n:"1", pts:null, t:"Necesidades de partida, perfil de destinatarios, asignatura y contexto.",
          g:["Autoestima y autonomía en una etapa de construcción de la identidad; pertenencia al grupo; contexto del centro y del grupo."] },
        { n:"2", pts:null, t:"Plantear tres sesiones para un aprendizaje significativo.",
          g:["Sesión 1: preguntas de identidad y referentes de performance. Sesión 2: ensayo y creación de una acción individual o grupal. Sesión 3: performance ante el grupo, documentación y reflexión."] },
        { n:"3", pts:null, t:"Estrategia que aplicarás (investigación-acción, cognición situada, etc.). Justifica.",
          g:["Elige una y justifícala: la investigación-acción sirve para mejorar el aula mientras se actúa, con ciclos de planificar, actuar, observar y reflexionar; la cognición situada aprende en un contexto real y con otros."] },
        { n:"4", pts:null, t:"Instrumento metodológico para recoger el proceso y los resultados.",
          g:["Fotoensayo, vídeo o diario del proceso, exposición: qué recoge y cómo lo usarías para evaluar."] }
      ] }
  ],
  trabajos: [
    { nombre:"Actividad inicial · Evaluación de un proyecto de innovación educativa", formato:"PDF de 2-3 páginas sin referencias, Calibri 12, interlineado 1,5. Temas 1, 2 y 3.",
      pide:["Descripción del proyecto (máx. 300 palabras): en qué consiste, a quién va dirigido y por qué es innovador.",
             "Análisis de viabilidad (800 palabras): revisión bibliográfica, beneficios, limitaciones y al menos tres referencias APA.",
             "Evaluación con un instrumento a elegir y justificar: diana o matriz DAFO (también el decálogo de Fundación Telefónica)."],
      competencias:["Criterios de un proyecto innovador.","Usar la diana o el DAFO y justificar la elección.","Buscar y citar bibliografía."] }
  ],
  consejos:["El examen pide diseñar, no definir: ten una plantilla de SA de 3 sesiones lista (inicio-desarrollo-cierre).",
            "Elige el instrumento (fotolibro, portafolio, fanzine…) por lo que registra del proceso, no por ser vistoso.",
            "Relaciona siempre la propuesta con una necesidad concreta del grupo."]
},

/* ===================================================== DISEÑO CURRICULAR */
diseno: {
  resumen: "Casos de diseño de una situación de aprendizaje con pasos, tres horas de clase, rúbrica de 2 ítems y DUA. Tienes la «Clase examen» del docente.",
  casos: [
    { titulo: "Caso 1 · Texturas táctiles (1.º ESO, EPVA)",
      enunciado: "Se realiza la actividad «Texturas táctiles»: el alumnado crea un muestrario con materiales encontrados. Un alumno con sensibilidad sensorial alta se bloquea ante ciertos materiales (algodón, lija, pegamento en barra) y se niega a participar; la clase cuchichea. Debes integrar la diversidad sensorial como parte del aprendizaje sobre la percepción.",
      apartados: [
        { n:"1", pts:null, t:"Pasos que seguirías para diseñar una situación de aprendizaje para este curso.",
          g:["Diagnóstico antes de programar: contexto del centro y del entorno (PEC), recursos (materiales, espacios, personas) y contexto del alumnado (NEE, cohesión, conocimientos previos, motivación). Detecta la necesidad: alumno con alta sensibilidad táctil.",
             "Contexto legal: 2 objetivos de etapa como máximo, 2-3 competencias clave, competencias específicas, saberes básicos y objetivos didácticos redactados por ti.",
             "Metodología activa (aprendizaje cooperativo o basado en la experiencia, DUA desde el inicio), recursos, temporalización (por ejemplo 2 sesiones de 55 min semanales).",
             "Evaluación: momento (inicial, proceso, final), agente (hetero, auto, coevaluación) e instrumento (rúbrica, lista de cotejo, diana). Atención a la diversidad con medidas DUA. Crear la SA, ponerla en práctica y evaluarla (DAFO, CAME)."] },
        { n:"2", pts:null, t:"Diseña tres horas de clase.",
          g:["Sesión 1, sensibilización: asamblea, pregunta generadora («¿sentimos igual al tocar?»), clasificación subjetiva en Padlet, puesta en común sin respuestas correctas; sin contacto directo.",
             "Sesión 2, experimentación: reto del muestrario, elección autónoma (real, visual o digital), opciones para hipersensibilidad (guantes o intermediarios, representación visual, describir sin tocar, materiales neutros).",
             "Sesión 3, reflexión: miniexposición, cada alumno explica su textura y elección, debate sobre arte, percepción y diversidad. Trabaja el respeto y la empatía."] },
        { n:"3", pts:null, t:"Rúbrica de 2 ítems para evaluar esas actividades.",
          g:["Dos ítems con cuatro niveles (Excelente 4, Adecuado 3, Básico 2, Inicial 1): «Exploración y representación de la textura» y «Actitud y respeto hacia la diversidad sensorial». Describe cada nivel con una conducta observable."] },
        { n:"4", pts:null, t:"Elementos del DUA para atender la diversidad del aula.",
          g:["Múltiples medios de representación (texturas reales, imágenes, explicaciones orales y visuales).",
             "Múltiples medios de acción y expresión (tocar, observar, dibujar, describir; herramientas intermedias; elegir el formato final).",
             "Múltiples medios de implicación: rutinas claras de entrada y salida de cada sesión, elección, entorno seguro."] }
      ] },
    { titulo: "Caso 2 · Anatomía comparada y síntesis formal (Dibujo Artístico, 1.º Bach.)",
      enunciado: "En un ejercicio de anatomía comparada, un alumno usa un estilo extremadamente simplificado (casi cartoon) y evita el estudio muscular. El docente abre un debate sobre la síntesis formal: para simplificar un cuerpo primero hay que entender su estructura interna, comparando con la evolución de artistas como Picasso.",
      apartados: [
        { n:"1", pts:null, t:"Pasos para diseñar una situación de aprendizaje para este curso.", g:["Igual que el caso 1: diagnóstico, contexto legal, metodología, evaluación y diversidad; aquí ajustado a Bachillerato."] },
        { n:"2", pts:null, t:"Tres horas de clase.", g:["Por ejemplo: sesión 1 estructura (anatomía y proporción), sesión 2 síntesis (de lo detallado a lo simple), sesión 3 comparación con la evolución de Picasso y puesta en común."] },
        { n:"3", pts:null, t:"Rúbrica de 2 ítems.", g:["Por ejemplo: «Comprensión de la estructura anatómica» y «Síntesis formal justificada»; cuatro niveles bien descritos."] },
        { n:"4", pts:null, t:"Dos referentes artísticos que usarías.", g:["Picasso (del dibujo académico a la síntesis; etapas, por ejemplo Toro) y otro referente (Matisse o Egon Schiele). Explica qué aporta cada uno."] }
      ] }
  ],
  trabajos: [
    { nombre:"Actividad inicial · Programación didáctica anual (trabajo colaborativo)", formato:"PDF de 6-10 páginas, Calibri 11 con interlineado 1,5. Individual: máximo 80 %.",
      pide:["Portada e índice, introducción, legislación estatal y autonómica (LOMLOE), contexto del entorno, centro y aula.",
             "Objetivos de etapa, competencias clave, elementos del currículo (saberes básicos, competencias específicas, criterios de evaluación, perfil de salida).",
             "Dinámica del aula y metodologías, cronograma, recursos, atención a la diversidad (DUA y dos casos de NEE), evaluación y referencias APA.",
             "Tabla 3 de autoevaluación del trabajo cooperativo (máx. 1 página)."],
      competencias:["Aplicar el marco normativo.","Alinear los elementos del currículo.","Justificar metodología y evaluación; trabajo colaborativo."] }
  ],
  consejos:["La «Clase examen» es el modelo exacto de corrección: sigue su orden (diagnóstico → legal → metodología → recursos → evaluación → diversidad).",
            "Pon las tres sesiones con inicio, desarrollo y cierre, y una nota de diversidad en cada una.",
            "La rúbrica de 2 ítems: dos criterios, cuatro niveles, redacción observable."]
},

/* ===================================================== COMPLEMENTOS PARA LA FORMACIÓN DISCIPLINAR */
complementos: {
  resumen: "Dos tipos de caso: analizar una imagen (con su aplicación educativa) o diseñar una situación de aprendizaje sobre el color.",
  casos: [
    { titulo: "Caso 1 · El abordaje educativo del análisis de imágenes",
      enunciado: "A partir de una imagen proporcionada en el examen, realizar un análisis y desarrollar una aplicación educativa. Evalúa análisis, interpretación y alfabetización visual, y su aplicación a la educación artística.",
      apartados: [
        { n:"1", pts:2, t:"Tipo de producto visual (informativo, comercial, de entretenimiento o artístico) y análisis del lenguaje gráfico-plástico. Justifica.",
          g:["Di el tipo y justifícalo con rasgos de la imagen (finalidad, soporte, mensaje).",
             "Analiza el lenguaje gráfico-plástico: composición, color, línea, forma, textura, encuadre y luz."] },
        { n:"2", pts:6, t:"Lectura denotativa y connotativa, con figuras de retórica visual.",
          g:["Denotativa (objetiva, sintaxis): qué se ve, elementos, disposición, planos, color. Sin interpretar.",
             "Connotativa (semántica): significado, símbolos y cómo influye tu interpretación personal y cultural.",
             "Figuras de retórica visual: metáfora, metonimia, hipérbole, personificación, etc.; di cuál hay en la imagen y con qué propósito."] },
        { n:"3", pts:2, t:"Tres preguntas sobre la imagen que fomenten el análisis crítico y la discusión.",
          g:["Una sobre la efectividad del mensaje, otra sobre las técnicas visuales utilizadas y otra sobre el impacto cultural o social. Que sean abiertas."] }
      ] },
    { titulo: "Caso 2 · El color: su percepción y simbología (2.º ESO, 2 sesiones de 60 min)",
      enunciado: "Diseña una situación de aprendizaje de 2 sesiones de 60 minutos para explorar el color teniendo en cuenta su percepción y simbología. Debe permitir visualizar el proceso creativo y la experiencia de aprendizaje.",
      apartados: [
        { n:"1", pts:5, t:"Descripción de la situación de aprendizaje: dos objetivos didácticos y la percepción del color (fisiológico, expresivo y simbólico) en cada sesión.",
          g:["Dos objetivos didácticos redactados con verbo (por ejemplo: comprender cómo la luz y el color modifican la percepción del espacio; aplicar el color según su intención emocional y simbólica).",
             "Sesión 1: debate de conocimientos previos, edición de una fotografía del aula en GIMP, color-luz con acetatos y linterna, elegir la mejor propuesta. Sesión 2: materializarla en las ventanas con papel translúcido, documentarla y reflexionar.",
             "Para cada sesión señala el punto de vista: fisiológico (cómo vemos), expresivo (qué transmite) y simbólico (qué significa en cada cultura)."] },
        { n:"2", pts:2, t:"Recursos visuales y tecnológicos.",
          g:["Recursos visuales: imágenes y fragmentos de cine (Amélie, Sleepy Hollow), acetatos, focos, cubo transparente de colores.",
             "Tecnología: GIMP para bocetar sobre la foto del espacio, fotografía o vídeo para documentar y editar, luz ultravioleta."] },
        { n:"3", pts:3, t:"Impacto artístico y cultural: relaciona con obras y movimientos del color.",
          g:["Nombra autores concretos y qué aportan: Olafur Eliasson, James Turrell, Dan Flavin, Carlos Cruz-Diez, Jesús Rafael Soto, Katharina Grosse, Daniel Buren; Monet (la catedral de Rouen) y Calder.",
             "Di qué podría investigar o analizar el alumnado en paralelo con su creación."] }
      ] }
  ],
  trabajos: [
    { nombre:"Actividad inicial · Recursos para una sesión en el aula (2D ↔ 3D)", formato:"PDF de 3 páginas: páginas 1-2 investigación y pieza; página 3 fotoensayo (72 ppp). Calibri 12, interlineado 1,5.",
      pide:["Revisar el currículo de EPVA y elegir 1-2 saberes básicos; buscar referentes artísticos 2D y 3D contemporáneos o de vanguardia.",
             "Crear una pieza tridimensional o instalación, fotografiarla y hacer un fotoensayo bidimensional.",
             "Texto de una página: proceso creativo, reflexión crítica (2D→3D y futura labor docente) y divulgación digital."],
      competencias:["Relacionar currículo con artistas.","Diferenciar 2D y 3D y sus procesos.","Reflexionar sobre la aplicación docente; APA 7."] }
  ],
  consejos:["Los puntos mandan: en el caso 1 el 60 % está en la lectura denotativa y connotativa (6 de 10).",
            "Memoriza una lista corta de artistas del color con una idea de cada uno; son los 3 puntos de «impacto artístico y cultural».",
            "Practica el análisis de imágenes siguiendo siempre: tipo → lenguaje → denotación → connotación → retórica → preguntas."]
},

/* ===================================================== SOCIEDAD, FAMILIA Y EDUCACIÓN */
familia: {
  resumen: "Plan de actuación tutorial con apartados puntuados 3 + 3 + 2 + 2: análisis y objetivos, plan con estrategias y herramientas, y dos apartados de aplicación.",
  casos: [
    { titulo: "Caso 1 · Dos subgrupos y M. (1.er trimestre)",
      enunciado: "Eres tutor/a de un grupo heterogéneo en motivación y rendimiento. Al principio la convivencia fue adecuada, pero ahora hay una división en dos subgrupos: unos implicados y otros que se sienten infravalorados y responden con conductas disruptivas. M. inicialmente participaba, ahora es desafiante, interrumpe, cuestiona las normas y evita las tareas grupales; dijo a otro docente que se siente poco escuchado y sin lugar en el grupo. Debes poner en marcha un plan de actuación tutorial coordinado con los agentes educativos.",
      apartados: [
        { n:"a", pts:3, t:"Análisis de la situación (4 aspectos relevantes), 2 objetivos y 2 líneas de acción tutorial. Argumenta.",
          g:["Cuatro aspectos del caso: división en subgrupos, alumnado que se siente infravalorado y disruptivo, cambio de actitud de M., sensación de no ser escuchado/sin lugar en el grupo.",
             "Dos objetivos medibles (por ejemplo: mejorar la cohesión del grupo; que M. y el alumnado infravalorado se sientan escuchados e incluidos).",
             "Dos líneas de acción tutorial del Tema 2: enseñar a convivir y enseñar a ser persona (o enseñar a pensar); explica por qué responden a cada objetivo."] },
        { n:"b", pts:3, t:"Plan de actuación: 2 estrategias preventivas y 2 herramientas de intervención, con temporalización, desarrollo y destinatarios.",
          g:["Estrategias preventivas (Tema 4): educación emocional, educación en valores, acuerdo de normas, tutoría entre iguales, aprendizaje cooperativo.",
             "Herramientas de intervención: entrevista individual con M., sociograma, contrato de conducta, mediación.",
             "Para cada una di cuándo (mes y duración), qué se hace y quiénes participan (alumnado, familia, equipo docente, Orientación)."] },
        { n:"c", pts:2, t:"Trabajar la empatía de forma progresiva: 2 niveles y 2 actividades.",
          g:["Dos niveles (por ejemplo cognitivo y afectivo, o comprender al otro y compartir su emoción) y una actividad para cada uno.",
             "Ejemplos: role-playing para ponerse en el lugar del otro y un diario o asamblea emocional."] },
        { n:"d", pts:2, t:"Dos funciones del profesor-tutor que priorizarías, con una actuación concreta para cada una.",
          g:["Elige dos funciones del tutor respecto al alumnado (por ejemplo: facilitar la integración y fomentar la participación; orientar y seguir su evolución) y desarrolla una actuación para cada una aplicada a M."] }
      ] },
    { titulo: "Caso 2 · Competitividad tras la primera evaluación (2.º trimestre)",
      enunciado: "Principio del segundo trimestre, grupo de 28 muy heterogéneo. Tras la primera evaluación la convivencia se deteriora: la entrega de notas ha generado competitividad y microgrupos. S., uno de los mejores estudiantes, ha reducido sus intervenciones y se distancia de sus amigos tras los conflictos por la publicación de las calificaciones; la familia expresa preocupación.",
      apartados: [
        { n:"a", pts:3, t:"Análisis (4 aspectos), 2 objetivos y 2 líneas de acción tutorial. Argumenta.", g:["Aspectos: competitividad por las notas, microgrupos, aislamiento y desmotivación de S., implicación de la familia. Objetivos y líneas de acción como en el caso 1 (por ejemplo, enseñar a convivir y enseñar a ser persona)."] },
        { n:"b", pts:3, t:"Plan con 2 estrategias preventivas y 2 herramientas de intervención, temporalización, desarrollo y destinatarios.", g:["Por ejemplo: aprendizaje cooperativo con roles y educación emocional; entrevista con S., reunión con la familia, sociograma. Con cuándo, cómo y quién."] },
        { n:"c", pts:2, t:"Dos dinámicas para avanzar a una fase de normalización: tipología, desarrollo y beneficio para el grupo.", g:["Indica el tipo de dinámica (conocimiento, cohesión, cooperación, resolución de conflictos), cómo se hace paso a paso y qué aporta al grupo."] },
        { n:"d", pts:2, t:"Dos competencias del tutor más relevantes para resolverlo y cómo las pondrías en práctica.", g:["Por ejemplo: comunicación y escucha activa; gestión de conflictos y liderazgo. Explica cómo las aplicas en las actuaciones del apartado b."] }
      ] }
  ],
  trabajos: [
    { nombre:"Cuaderno del tutor I · La mirada docente en el aula (Padlet)", formato:"Padlet + Word solo con el enlace. Criterios: situación de aula 2 (20 %), explicación de los principios 3 (30 %), argumentación 2 (20 %), dos propuestas 2 (20 %), redacción y citación 1 (10 %).",
      pide:["Situación de aula de 10-12 líneas (curso, temporalidad, indicios del problema, desarrollo).","Dos principios de la orientación (Tema 1), con ejemplos y recursos, y la argumentación de la elección.","Dos propuestas de actuación propias, sin apoyo del temario."],
      competencias:["Principios de la orientación educativa.","Argumentar la elección de un principio aplicado al caso."] },
    { nombre:"Actividad complementaria · Plan de prevención (Aplicando estrategias preventivas en el aula)", formato:"PDF de 2 páginas (sin situación ni bibliografía), Calibri 12, interlineado 1,5. Criterios: análisis 2, objetivos y líneas 2, dinámicas 2, estrategias 3, redacción y citación 1.",
      pide:["Situación de partida y análisis con 4 aspectos clave.","Al menos 2 objetivos y 2 líneas de acción tutorial del Tema 2.","2 dinámicas de grupo y 3 estrategias preventivas, justificadas, con cuándo y cómo (Tema 4)."],
      competencias:["Objetivos y líneas de acción tutorial coherentes entre sí.","Dinámicas y estrategias preventivas contextualizadas."] }
  ],
  consejos:["El esquema de tu Plan de prevención (análisis → objetivos → líneas → dinámicas → estrategias → seguimiento) sirve casi tal cual para los apartados a y b del examen.",
            "Pide siempre cuándo, cómo y quién: añade fecha, duración y destinatarios a cada actuación.",
            "Reparte las dos caras: 3 puntos = a y b; 2 puntos = c y d."]
}
};
