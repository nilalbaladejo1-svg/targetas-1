/* Casos de práctica adicionales (se añaden a los de examen.js). Mismo formato que los modelos de examen de cada asignatura.
   Son casos inventados por mí con la estructura de los modelos reales: sirven para entrenar, no son exámenes oficiales.
   Las guías son orientativas: contrástalas con tus temas. */
(function(){
const A = window.EXAMEN, add = (id, casos) => A[id].casos.push(...casos);

add("aprendizaje", [
{ titulo:"Caso 3 · Marta, TDAH", enunciado:"Marta, de 1.º de ESO, tiene diagnóstico de TDAH. Se distrae con facilidad, interrumpe, pierde el material y no termina las tareas largas. Sus compañeros empiezan a evitarla en los trabajos en grupo y ella dice que «soy tonta». Su familia colabora con el centro y Orientación ha emitido un informe.",
  apartados:[
  { n:"2.1", pts:3, t:"Tres medidas generales para facilitar su aprendizaje en el aula. Argumenta.", g:["Estructurar el entorno y la tarea: instrucciones breves y paso a paso, dividir las tareas largas en partes, agenda visual y rutinas claras.","Ubicación y reducción de distractores: sentarla cerca del docente y lejos de ventanas o puertas; pausas activas programadas.","Refuerzo positivo inmediato y feedback frecuente; coordinación con Orientación y la familia para aplicar las mismas pautas."] },
  { n:"2.2", pts:2, t:"Cómo puede afectar su situación a su autoconcepto y autoestima.", g:["Los fracasos repetidos y los comentarios de los demás generan un autoconcepto académico negativo («soy tonta») y menor autoestima.","Riesgo de indefensión aprendida, desmotivación y retraimiento social.","El docente puede contrarrestarlo con expectativas positivas y tareas en las que tenga éxito."] },
  { n:"2.3", pts:2.5, t:"Qué estatus sociométrico puede tener y dos consecuencias.", g:["Probable estatus rechazado o ignorado (la evitan en los grupos). Argumenta con conductas del caso: interrumpe y se aísla.","Consecuencias: soledad, baja autoestima, menos oportunidades de aprendizaje social y mayor riesgo de problemas emocionales."] },
  { n:"2.4", pts:2.5, t:"Dos acciones del tutor para favorecer su integración en el grupo.", g:["Aprendizaje cooperativo con roles claros en que su aportación sea visible y valorada.","Sensibilización del grupo sin etiquetarla, tutoría entre iguales y seguimiento con sociograma."] } ] },
{ titulo:"Caso 4 · Conflicto en el grupo de trabajo", enunciado:"En 3.º de ESO, un grupo de cuatro alumnos trabaja en un proyecto. Dos de ellos hacen casi todo el trabajo; otro se limita a copiar y una alumna, Nora, se queda callada y no aporta ideas por miedo a que se rían. Al entregar, discuten y se acusan entre ellos.",
  apartados:[
  { n:"2.1", pts:3, t:"Qué fenómenos de influencia grupal aparecen. Justifica.", g:["Holgazanería social (el que copia) y difusión de responsabilidad.","Presión hacia la conformidad y autocensura en Nora.","Sesgo endogrupal o polarización en la discusión final, según cómo lo argumentes."] },
  { n:"2.2", pts:2, t:"Relación entre el conflicto y el desarrollo social del adolescente.", g:["En la adolescencia el grupo de iguales gana peso como agente socializador y la aceptación es muy importante.","Los conflictos son ocasión de aprender habilidades sociales si se gestionan bien."] },
  { n:"2.3", pts:2.5, t:"Estrategia de aprendizaje cooperativo para reorganizar el trabajo.", g:["Roles rotativos, interdependencia positiva y responsabilidad individual (Johnson y Johnson).","Técnica concreta: puzle de Aronson o tareas individuales identificables."] },
  { n:"2.4", pts:2.5, t:"Cómo intervendrías como tutor/a con Nora y con el grupo.", g:["Entrevista individual con Nora y refuerzo de su aportación.","Normas de trabajo en grupo acordadas, mediación del conflicto y seguimiento."] } ] },
{ titulo:"Caso 5 · Adolescente con baja autoestima", enunciado:"Álex, de 15 años, ha cambiado de centro y de ciudad. Se muestra callado, evita hablar en clase y sus notas bajan. En casa, sus padres, muy exigentes, comparan sus notas con las de su hermana. Él dice que «no sirvo para nada».",
  apartados:[
  { n:"2.1", pts:3, t:"Factores que influyen en su autoestima. Justifica.", g:["Cambio de entorno y pérdida de su grupo de iguales.","Estilo parental autoritario o exigente y comparación entre hermanos.","Pubertad y construcción de la identidad; autoconcepto académico."] },
  { n:"2.2", pts:2, t:"Cómo puede influir la motivación en su rendimiento.", g:["Motivación extrínseca (presión de notas) frente a intrínseca (interés).","Con baja autoestima disminuye la motivación y el esfuerzo: círculo vicioso."] },
  { n:"2.3", pts:2.5, t:"Dos actuaciones del docente para mejorar su autoconcepto.", g:["Expectativas positivas, feedback centrado en el esfuerzo y en los progresos.","Tareas graduadas con éxito, y papeles de responsabilidad en el grupo."] },
  { n:"2.4", pts:2.5, t:"Cómo implicarías a la familia.", g:["Entrevista con la familia, con actitud de apoyo y sin reproche.","Pautas de crianza autoritativa: afecto, normas explicadas y valoración del esfuerzo."] } ] }
]);

add("didactica", [
{ titulo:"Caso 3 · Retrato y autorretrato (2.º ESO)", enunciado:"Lucas imparte EPVA en 2.º de ESO (26 alumnos). Quiere trabajar el retrato y el autorretrato. Hay alumnos con mucha destreza, otros que dicen «yo no sé dibujar» y evitan enseñar sus trabajos, y un alumno con dislexia.",
  apartados:[
  { n:"1", pts:null, t:"Cuestionario de conocimientos previos con cinco preguntas.", g:["Cinco preguntas sobre experiencia previa dibujando, retratos o artistas que conocen, qué les resulta difícil, para qué sirve un autorretrato y cómo prefieren trabajar."] },
  { n:"2", pts:null, t:"Tres sesiones y la metodología. Justifica.", g:["Por ejemplo aprendizaje basado en retos: sesión 1 observación y proporciones, sesión 2 técnica (grafito o carboncillo), sesión 3 exposición y coevaluación.","Justifica con el perfil: el reto con producto final y la exposición motivan y rebajan el miedo a «no saber dibujar»."] },
  { n:"3", pts:null, t:"Medidas para atender la diversidad del aula.", g:["DUA: distintos medios de representación y expresión (dibujo, collage, fotografía), elección del formato y apoyos.","Para el alumno con dislexia: instrucciones orales y visuales, más tiempo y evitar la lectura en voz alta."] },
  { n:"4", pts:null, t:"Instrumento de evaluación y quién evalúa.", g:["Rúbrica con 2-3 criterios y cuaderno de proceso; hetero, co y autoevaluación."] } ] },
{ titulo:"Caso 4 · Arte urbano (4.º ESO)", enunciado:"En 4.º de ESO, Marta propone un proyecto de arte urbano (grafiti y muralismo) en un muro del patio. Parte del alumnado asocia el grafiti con vandalismo. El grupo es de 22 alumnos con intereses muy distintos.",
  apartados:[
  { n:"1", pts:null, t:"Cuestionario de conocimientos previos con cinco preguntas.", g:["Qué entienden por arte urbano, qué referentes conocen, qué mensaje querrían transmitir, qué técnicas han usado y cómo prefieren trabajar."] },
  { n:"2", pts:null, t:"Tres sesiones y la metodología. Justifica.", g:["Aprendizaje basado en proyectos: sesión 1 referentes y debate, sesión 2 boceto en equipos, sesión 3 ejecución del mural y evaluación.","Justifica con la necesidad de cambiar la percepción de vandalismo y el trabajo con el entorno."] },
  { n:"3", pts:null, t:"Salida didáctica o actividad fuera del aula.", g:["Ruta de arte urbano del barrio y, si es posible, encuentro con un artista local; razona objetivo, organización y seguridad."] },
  { n:"4", pts:null, t:"Tres recursos necesarios.", g:["Permiso del centro y espacio del muro, materiales (pintura, rodillos, andamio), y recursos humanos (artista invitado, familias)."] } ] },
{ titulo:"Caso 5 · Escultura con materiales reciclados (CFGM)", enunciado:"En 1.º de un ciclo formativo de grado medio de Artes Plásticas, Diego quiere que sus 15 alumnos realicen una escultura con materiales reciclados. Algunos tienen mucha técnica y otros poca; dos no se integran en el grupo.",
  apartados:[
  { n:"1", pts:null, t:"Cuestionario de conocimientos previos con cinco preguntas.", g:["Experiencia con volumen y materiales, referentes escultóricos, intereses y expectativas del ciclo."] },
  { n:"2", pts:null, t:"Tres sesiones y metodología. Justifica.", g:["Aprendizaje cooperativo basado en proyectos: sesión 1 investigación y boceto, sesión 2 construcción, sesión 3 presentación y evaluación.","En FP habla de resultados de aprendizaje."] },
  { n:"3", pts:null, t:"Actividades para integrar a los dos alumnos.", g:["Parejas o grupos con roles y tutoría entre iguales; tareas donde aporten su fortaleza."] },
  { n:"4", pts:null, t:"Tres recursos necesarios.", g:["Taller con herramientas, materiales reciclados aportados por el alumnado y ejemplos de referentes (por ejemplo, escultura de materiales de desecho)."] } ] }
]);

add("innovacion", [
{ titulo:"Caso 3 · Fotoinvestigación del barrio", enunciado:"Quieres diseñar un proyecto didáctico-artístico de innovación en 3.º de ESO en el que el alumnado investigue su barrio con la fotografía (fotoinvestigación), como respuesta a la falta de sentimiento de pertenencia al centro y a su entorno.",
  apartados:[
  { n:"1", pts:null, t:"Necesidades de partida, perfil de destinatarios, asignatura y contexto.", g:["Poca identificación con el barrio y el centro, desmotivación; grupo de 3.º de ESO en EPVA o Expresión Artística."] },
  { n:"2", pts:null, t:"Metodología y estrategia que aplicarás (IBA, investigación-acción, etc.). Justifica.", g:["Fotoinvestigación como práctica de la IBA, con ciclos de investigación-acción; el alumnado es investigador de su entorno."] },
  { n:"3", pts:null, t:"Planifica tres sesiones para un aprendizaje significativo.", g:["Sesión 1: preguntas de investigación y referentes fotográficos. Sesión 2: salida y toma de fotografías. Sesión 3: selección, fotoensayo y reflexión."] },
  { n:"4", pts:null, t:"Instrumento para recoger el proceso y los resultados.", g:["Fotolibro o exposición con diario de campo; qué recoge y cómo se evalúa."] } ] },
{ titulo:"Caso 4 · Evaluar un proyecto de innovación (DAFO)", enunciado:"Se te pide evaluar críticamente un proyecto de innovación en Artes Plásticas de ESO que propone un itinerario de cómic durante los tres cursos. Solo se ha probado una parte en un grupo durante ocho sesiones.",
  apartados:[
  { n:"1", pts:null, t:"Describe el proyecto: en qué consiste, a quién va dirigido y por qué es innovador.", g:["Resume en pocas líneas; la innovación está en el itinerario progresivo y en tratar el cómic como arte, contenido y recurso."] },
  { n:"2", pts:null, t:"Analiza su viabilidad: beneficios y limitaciones.", g:["Beneficios: motivación, coordinación con otras materias, medios asequibles.","Limitaciones: solo probado en parte, sin medición sistemática, horas de la materia, formación del profesorado."] },
  { n:"3", pts:null, t:"Aplica una matriz DAFO (o una diana) y justifica la elección.", g:["Elige el instrumento y explica por qué. DAFO: fortalezas y debilidades (internas), oportunidades y amenazas (externas). Diana: puntúa criterios de 1 a 5 con justificación."] },
  { n:"4", pts:null, t:"Propón dos mejoras.", g:["Por ejemplo: pilotaje del programa completo con recogida de datos y formación del profesorado en lenguaje del cómic."] } ] },
{ titulo:"Caso 5 · Autoconcepto y fanzine (ODS 5)", enunciado:"Detectas estereotipos de género entre el alumnado de 4.º de ESO en Dibujo y Artes Plásticas. Debes diseñar una propuesta de innovación que trabaje el ODS 5 (igualdad de género).",
  apartados:[
  { n:"1", pts:null, t:"Necesidades de partida, perfil de destinatarios y contexto.", g:["Estereotipos y comentarios sexistas observados; grupo de 4.º; contexto del centro."] },
  { n:"2", pts:null, t:"Metodología. Justifica.", g:["Aprendizaje basado en la creación o en proyectos, con trabajo cooperativo y referentes de artistas mujeres."] },
  { n:"3", pts:null, t:"Planifica tres sesiones.", g:["Sesión 1: debate y análisis de imágenes publicitarias. Sesión 2: creación del fanzine en equipos mixtos. Sesión 3: presentación y reflexión."] },
  { n:"4", pts:null, t:"Instrumento para recoger el proceso y resultados.", g:["Fanzine y diario de aprendizaje; explica por qué sirve para difundir y evaluar."] } ] }
]);

add("diseno", [
{ titulo:"Caso 3 · Autorretrato y emociones (2.º ESO)", enunciado:"En 2.º de ESO (EPVA) se plantea una actividad de autorretrato expresivo. Algunos alumnos se bloquean por miedo a que se vean sus emociones y una alumna con TEA necesita saber exactamente qué se espera de cada sesión.",
  apartados:[
  { n:"1", pts:null, t:"Pasos para diseñar una situación de aprendizaje para este curso.", g:["Diagnóstico (centro, entorno, alumnado y necesidades), contexto legal (objetivos de etapa, competencias clave y específicas, saberes básicos), metodología, recursos, temporalización, evaluación y diversidad (DUA)."] },
  { n:"2", pts:null, t:"Diseña tres horas de clase.", g:["Sesión 1 sensibilización y referentes; sesión 2 creación con opciones de técnica; sesión 3 exposición voluntaria y reflexión. Añade en cada una una nota de diversidad."] },
  { n:"3", pts:null, t:"Rúbrica de 2 ítems.", g:["«Expresión de la emoción mediante recursos gráficos» y «Respeto y participación en el grupo», con cuatro niveles redactados."] },
  { n:"4", pts:null, t:"Elementos del DUA para la alumna con TEA y el grupo.", g:["Anticipación: agenda visual y pautas al entrar y salir de cada sesión; múltiples formas de expresión; entorno seguro."] } ] },
{ titulo:"Caso 4 · Estampación y grabado (1.º Bachillerato)", enunciado:"En Dibujo Artístico de 1.º de Bachillerato se plantea una situación de aprendizaje sobre estampación y grabado. Un alumno tiene altas capacidades y termina rápido; otra alumna llegó hace dos meses y apenas habla castellano.",
  apartados:[
  { n:"1", pts:null, t:"Pasos para diseñar la situación de aprendizaje.", g:["Los mismos del caso 1: diagnóstico, marco legal de Bachillerato, metodología, recursos, evaluación y diversidad."] },
  { n:"2", pts:null, t:"Tres horas de clase.", g:["Sesión 1 técnica y referentes; sesión 2 creación de la matriz y estampación; sesión 3 edición y muestra."] },
  { n:"3", pts:null, t:"Rúbrica de 2 ítems.", g:["«Dominio técnico de la estampación» y «Planificación y proceso», con niveles."] },
  { n:"4", pts:null, t:"Medidas de atención a la diversidad.", g:["Altas capacidades: ampliación y retos. Incorporación tardía: apoyos visuales, lenguaje sencillo y compañero tutor."] } ] },
{ titulo:"Caso 5 · Unidad de trabajo en un ciclo formativo", enunciado:"Diseña una unidad de trabajo (UT) para 1.º de un CFGS de Ilustración en el módulo de Dibujo aplicado a la ilustración, sobre ilustración de un libro de la infancia.",
  apartados:[
  { n:"1", pts:null, t:"Pasos para diseñar la unidad de trabajo.", g:["Contexto del ciclo y del alumnado, resultados de aprendizaje y criterios de evaluación, contenidos, metodología, temporalización, recursos y evaluación."] },
  { n:"2", pts:null, t:"Tres horas de clase.", g:["Sesión 1 análisis de referentes y guion; sesión 2 bocetos y color; sesión 3 revisión y presentación."] },
  { n:"3", pts:null, t:"Rúbrica de 2 ítems.", g:["Por ejemplo «Calidad técnica de la ilustración» y «Coherencia narrativa»."] },
  { n:"4", pts:null, t:"Dos referentes artísticos.", g:["Elige dos ilustradores de libros infantiles y di qué aporta cada uno."] } ] }
]);

add("complementos", [
{ titulo:"Caso 3 · Análisis de un cartel publicitario", enunciado:"Se te proporciona un cartel publicitario de un refresco con una mano que sostiene la botella delante de un sol, sobre un fondo de colores cálidos y el lema «Vive el verano». Analiza la imagen y desarróllala para el aula (2.º de Bachillerato).",
  apartados:[
  { n:"1", pts:2, t:"Tipo de producto visual y lenguaje gráfico-plástico.", g:["Comercial (vende un producto). Justifica con la finalidad, el lema y el destinatario.","Lenguaje: color cálido, composición centrada, contraste, tipografía legible."] },
  { n:"2", pts:6, t:"Lectura denotativa y connotativa, con figuras de retórica visual.", g:["Denotativa: mano, botella, sol, fondo, lema; planos y colores.","Connotativa: verano, felicidad y juventud; cómo la interpretación cultural influye.","Retórica: metáfora (el sol como la energía de la bebida), hipérbole, metonimia."] },
  { n:"3", pts:2, t:"Tres preguntas para el análisis crítico.", g:["Qué mensaje transmite y es efectivo; qué técnicas visuales usa; qué impacto cultural o estereotipos refuerza."] } ] },
{ titulo:"Caso 4 · Dibujo y volumen: la luz (3.º ESO)", enunciado:"Eres docente de 3.º de ESO y debes diseñar una situación de aprendizaje de 2 sesiones de 55 minutos en la que el alumnado aprenda a representar el volumen mediante claroscuro.",
  apartados:[
  { n:"1", pts:5, t:"Descripción: dos objetivos didácticos y desarrollo de cada sesión.", g:["Objetivos con verbo: analizar la luz y la sombra en un objeto; representar el volumen con valores tonales.","Sesión 1: observación de bodegones con luz dirigida y escala de grises. Sesión 2: dibujo de un bodegón y puesta en común."] },
  { n:"2", pts:2, t:"Recursos visuales y tecnológicos.", g:["Focos o linterna sobre objetos, referentes (Caravaggio, Morandi), fotografía en blanco y negro, apps de edición."] },
  { n:"3", pts:3, t:"Impacto artístico y cultural.", g:["Relaciona con el tenebrismo (Caravaggio), el claroscuro y artistas contemporáneos que trabajan la luz como James Turrell o Dan Flavin."] } ] },
{ titulo:"Caso 5 · Instalación con luz y espacio (4.º ESO)", enunciado:"Debes diseñar una situación de aprendizaje de 2 sesiones de 60 minutos para 4.º de ESO en la que el alumnado cree una instalación con materiales sencillos que transforme un espacio del centro.",
  apartados:[
  { n:"1", pts:5, t:"Descripción: dos objetivos didácticos y sesiones.", g:["Objetivos: comprender la instalación como lenguaje artístico; diseñar y materializar una intervención en el espacio.","Sesión 1: referentes, boceto y planificación. Sesión 2: montaje, documentación fotográfica y reflexión."] },
  { n:"2", pts:2, t:"Recursos visuales y tecnológicos.", g:["Fotografía del espacio, GIMP para bocetar, luz y acetatos; vídeo para documentar."] },
  { n:"3", pts:3, t:"Impacto artístico y cultural.", g:["Relaciona con la instalación y el Land Art: Olafur Eliasson, James Turrell, Daniel Buren; qué analizará el alumnado."] } ] }
]);

add("familia", [
{ titulo:"Caso 3 · Absentismo y desmotivación (3.º ESO)", enunciado:"Eres tutor/a de un grupo de 3.º de ESO. En el segundo trimestre, varios alumnos faltan de forma reiterada a primera hora y otros entregan las tareas sin interés. Un alumno, D., ha dejado de venir tres días por semana; su familia no ha respondido a las llamadas del centro. Debes poner en marcha un plan de actuación tutorial.",
  apartados:[
  { n:"a", pts:3, t:"Análisis (4 aspectos), 2 objetivos y 2 líneas de acción tutorial. Argumenta.", g:["Aspectos: absentismo reiterado, desmotivación, caso concreto de D., falta de comunicación con la familia.","Objetivos: reducir el absentismo y recuperar el vínculo con el centro y la familia.","Líneas: enseñar a ser persona y enseñar a decidir o a convivir; justifica."] },
  { n:"b", pts:3, t:"Plan con 2 estrategias preventivas y 2 herramientas de intervención, con temporalización y destinatarios.", g:["Estrategias: educación emocional, acuerdos de normas, actividades motivadoras.","Herramientas: entrevista con D., contacto con la familia, derivación a Orientación y protocolo de absentismo.","Con cuándo, cómo y quién."] },
  { n:"c", pts:2, t:"Dos dinámicas para mejorar la cohesión y la motivación del grupo.", g:["Por ejemplo, una dinámica de conocimiento y un trabajo cooperativo; di tipología y desarrollo."] },
  { n:"d", pts:2, t:"Dos funciones del tutor que priorizarías y una actuación para cada una.", g:["Seguimiento individual del alumnado y coordinación con familias y equipo docente, con actuaciones concretas."] } ] },
{ titulo:"Caso 4 · Relación familia-escuela", enunciado:"Eres tutor/a de 1.º de Bachillerato. Las familias de tu grupo apenas participan en las reuniones; algunas dicen que el centro «solo llama para dar malas noticias». Un padre ha enviado un correo molesto por una calificación.",
  apartados:[
  { n:"a", pts:3, t:"Análisis (4 aspectos), 2 objetivos y 2 líneas de acción tutorial.", g:["Aspectos: baja participación, percepción negativa del centro, comunicación solo en negativo, conflicto concreto.","Objetivos: mejorar la comunicación y fomentar la colaboración; líneas del Tema 2 que lo apoyen."] },
  { n:"b", pts:3, t:"Plan con 2 estrategias preventivas y 2 herramientas de intervención.", g:["Estrategias: reuniones con buenas noticias, canales de comunicación claros, escuelas de padres.","Herramientas: entrevista con el padre y mediación; temporalización y destinatarios."] },
  { n:"c", pts:2, t:"Dos actividades de participación de las familias.", g:["Escuelas de padres, jornadas abiertas, proyectos de aprendizaje-servicio en la comunidad."] },
  { n:"d", pts:2, t:"Dos competencias del tutor y cómo las aplicas.", g:["Comunicación asertiva y escucha activa; empatía y gestión de conflictos."] } ] },
{ titulo:"Caso 5 · Bullying en el grupo", enunciado:"Eres tutor/a de 2.º de ESO. Varias alumnas te cuentan que un compañero, I., recibe burlas continuas en el chat de clase y en los pasillos. I. ha dejado de hablar y se sienta solo. Un profesor dice que «son cosas de chavales».",
  apartados:[
  { n:"a", pts:3, t:"Análisis (4 aspectos), 2 objetivos y 2 líneas de acción tutorial.", g:["Aspectos: burlas reiteradas, aislamiento de I., ciberacoso, minimización por parte de un docente.","Objetivos: proteger a I. y mejorar el clima de convivencia."] },
  { n:"b", pts:3, t:"Plan con 2 estrategias preventivas y 2 herramientas de intervención.", g:["Activar el protocolo del centro e informar a Dirección y Orientación; entrevista con I.","Estrategias preventivas: normas de convivencia y del móvil, educación emocional y en valores."] },
  { n:"c", pts:2, t:"Dos dinámicas para avanzar a una fase de normalización.", g:["Dinámicas de empatía y cohesión del grupo; tipo, desarrollo y beneficio."] },
  { n:"d", pts:2, t:"Dos competencias del tutor y cómo las pondrías en práctica.", g:["Gestión de conflictos y liderazgo; coordinación con el equipo docente y las familias."] } ] }
]);
})();
