# Usuarios y casos de uso

Estado: borrador de validación · 29/11/2026. «Observado» significa visible en la demo; «confirmado» significa declarado por el propietario; «propuesto» requiere contraste. Ningún recorrido está aún validado con usuarios de la nueva aplicación.

Validadores designados: **Carlos Fernandez (Charly, jefe de postproducción), Carlos Ortet y Mer Canet**. Sus responsabilidades concretas se asignarán con ellos. El propietario confirma dos usuarios simultáneos iniciales.

**Dirección de producto: Mia Ortet.** Coordina la definición de producto; el procedimiento y autoridad de aprobación se concretarán con el equipo.

## Responsabilidades por validar

| Perfil funcional | Trabajo y decisiones | Acceso propuesto |
|---|---|---|
| Dirección de producto | Mia Ortet; coordinar necesidades, alcance y prioridades | Responsabilidades de aprobación por concretar |
| Producción/coordinación | Preparar proyecto, asignar, controlar presupuesto y entrega | Proyectos asignados; autorización de gasto según límite |
| Realización/dirección artística | Fijar tratamiento, fichas, looks y aprobar tomas | Edición creativa y aprobación por revisión |
| Operación/artista | Corregir desglose, preparar prompts, ejecutar lotes, revisar candidatos | Edición y generación autorizada; enviar a aprobación |
| Montaje | Seleccionar, montar y retocar en Premiere | Medios aprobados, secuencias y exportaciones |
| Sistemas/administración | Usuarios, servicios, almacenamiento, actualizaciones y recuperación | Administración técnica, sin aprobación creativa automática |
| Revisión de cliente y especialistas | Comentar o aprobar entregables delegados | Posterior a V1 salvo necesidad confirmada; acceso acotado |

Son responsabilidades, no puestos obligatorios. Una persona puede asumir varias. Registrar quién puede aprobar su propio trabajo y qué actos requieren otra persona; no imponer separación de funciones que el equipo real no pueda sostener.

## Recorridos prioritarios

| ID / prioridad propuesta | Actor, entrada y resultado | Flujo y excepciones | Evidencia / validación pendiente |
|---|---|---|---|
| UC00 / V1 | Realización/operador: guion sin referencias suficientes → candidatas validadas | Buscar en fuentes autorizadas; mostrar procedencia, pertinencia y derechos; aceptar o rechazar. Sin validación, no usar como ancla de generación | Requisito confirmado por propietario el 29/11/2026; recorrido y fuentes por validar |
| UC01 / V1 | Operador: guion técnico con referencias opcionales → desglose revisado | Conservar original; extraer secuencias/planos y vínculos; mostrar ambigüedades; corregir y confirmar. Duplicados o referencias ausentes no se resuelven inventando | Ingesta observada. Validar formatos reales, correcciones y numeración BIS |
| UC02 / V1 | Realización: desglose → biblioteca con rasgos y looks | Asociar referencias, aprobar versión y asignarla a apariciones. Un cambio muestra impacto sin modificar aprobados históricos | Fichas/looks observados; impacto selectivo propuesto. Validar autoridad y excepciones |
| UC03 / V1 | Operador/producción: planos preparados → candidatos trazables | Revisar prompt e inputs; estimar/reservar gasto; confirmar lote; consultar resultados; reanudar y conciliar fallos. Timeout no equivale a autorizar un reenvío | Generación por plano/lote observada; presupuesto y recuperación nuevos |
| UC04 / V1 | Realización: candidatos → selección y aprobación explícitas | Comparar versiones; comentar; seleccionar; aprobar revisión concreta. Llegada tardía de otro candidato no cambia la selección | Revisión observada; Charly confirma Approved manual en Magnific y Verificado como control interno, no aprobación cliente; semántica formal por validar |
| UC05 / V1 | Montador: plan y medios seleccionados → proyecto Premiere creado por Cinetic con primer montaje editable | Solicitar creación y abrir proyecto listo con medios/pistas/cortes; depurar, guardar y reabrir. Nueva propuesta conserva la versión humana; faltantes explícitos | Requisito confirmado por propietario 30/11/2026; el prototipo actual entrega clips y el montaje inicial es manual. Prueba técnica pendiente |
| UC06 / V1 | Dos operadores: mismo proyecto → cambios conservados | Detectar revisión base; aceptar cambios compatibles o mostrar conflicto; no sobrescribir en silencio. Cerrar navegador no cancela trabajo aceptado | Bloqueo de casilla durante prompt confirmado por Charly; concurrencia completa aún no acreditada |
| UC07 / V1 | Sistemas: caída o restauración → proyecto recuperado | Reconciliar jobs, restaurar datos y medios, comprobar permisos y exportación. Separar resultado remoto desconocido de fallo definitivo | Requisito operativo nuevo |
| UC08 / Ampliación | Equipo creativo: idea → guion, mundo, storyboard y generación | Aprobar intención y diseño antes de gastar; mantener personajes originales y trazabilidad | Visión aprobada; fuera de V1 inicial conforme a la prioridad indicada |
| UC09 / Ampliación | Equipo de serie: nuevo capítulo → continuidad compartida | Compartir entidades solo de forma explícita cuando la serie lo requiera; capítulos independientes mantienen biblioteca propia; no cambiar capítulos cerrados | Charly confirma mapa actual por capítulo y desaconseja copiarlo entero; continuidad compartida optativa propuesta |
| UC10 / Incorporar a definición V1 | Operador: guion y materiales heterogéneos → inventario y cobertura | Clasificar archivos, procedencia, disponibilidad y aptitud; vincularlos al guion y distinguir referencia de material de montaje; huecos explícitos | Sistema histórico localizado; automatización pendiente de localizar y recorrido por validar |
| UC11 / Incorporar a definición V1 | Realización: inventario y guion → propuesta de escaleta | Proponer reutilizar, buscar, rodar, crear grafismo o generar con motivo; revisar timing y faltantes; aprobar plan y mostrar impacto de nuevos materiales | Recuperación solicitada; reglas TCF configurables, no universales |
| UC12 / Requisito confirmado; detalle V1 por validar | Operación/realización: proyecto → biblioteca de voces y narración trazable | Crear biblioteca, asociar voces autorizadas a narrador/personajes, preescuchar y revisar tomas ElevenLabs; regenerar fragmento sin reemplazar aprobados | ElevenLabs habitual en Zoopa confirmado; en True Crime la voz viene del cliente. Admitir audio aportado y generación opcional, configuración por inventariar |
| UC13 / Requisito recuperado; detalle por validar | Producción/realización: perfil y objetivos de dinero/tiempo → plan viable o conflicto explicado | Aplicar reglas entre escenas, comparar alternativas de reutilización/transformación/generación y coste global; señalar incompatibilidades e inviabilidad antes de ejecutar | Descripción funcional del propietario; ver planificador |
| UC14 / Requisito recuperado; detalle por validar | Realización: guion técnico incompleto → propuestas de estructura y cobertura | Detectar huecos; proponer número/tipo de recursos y decisiones creativas; conservar guion original y validar cambios | Aclaración del propietario: los guiones actuales suelen requerir decisiones complementarias |
| UC15 / Requisito confirmado | Producción: plan candidato → ficha de viabilidad antes de comprometer proyecto | Comparar horas, tokens y otras unidades, grabación, presupuesto y calendario; autorizar preparación/piloto/producción por alcance y registrar desviaciones | Confirmación del propietario, 29/11/2026 |
| UC16 / Requisito confirmado | Realización/producción y cliente: paquete de etapa → decisión que habilita trabajo | Aprobar enfoque, estructura e imágenes clave; registrar revisión, autoridad y evidencia; cambios/ausencia de respuesta no equivalen a aprobación | Confirmación del propietario; matriz y responsables por validar |
| UC17 / V1 propuesto; requisito confirmado | Usuario: formato predefinido o diseño propio → proyecto configurado y plantilla reutilizable | Seleccionar, adaptar, duplicar o crear formato. Conservar versión y restricciones del proyecto; mostrar conflictos y cambios antes de aplicar a trabajo existente | Petición del propietario 30/11/2026; catálogo confirmado, reglas y sesión de validación pendientes |
| UC18 / Requisito confirmado; detalle de entrega por validar | Profesional creativo: directrices/referencias → copiloto de su especialidad | Configurar y aprobar versión, pedir propuesta/revisión de plano, resolver conflicto y cambiar criterios con impacto visible. Sin gasto o sustitución de aprobados automática | Enfoque del propietario 30/11/2026; eficacia y recorrido pendientes de validación |

## Validación con el equipo

Propuesta: una sesión individual por responsabilidad principal y una sesión conjunta de traspaso a montaje. Personas y fechas por asignar. Observar primero cómo hacen el trabajo actual; después probar el recorrido propuesto. No presentar una pantalla nueva como si ya fuera la solución aceptada.

Usar una secuencia real autorizada y anonimizar referencias si el proyecto lo requiere. Pedir que completen UC00–UC05 y representar UC06–UC07 con escenarios de conflicto/caída. Incluir inventario mixto, escaleta que cambia al aparecer material real, voz distinta entre proyectos, cambio de look durante un lote, candidato tardío, referencia ausente, rechazo creativo y cambio manual en Premiere.

Preguntas: ¿qué desencadena la tarea?, ¿qué información falta?, ¿quién decide?, ¿cómo se sabe que está terminada?, ¿qué se hace fuera del sistema?, ¿cómo se corrige sin perder trabajo?, ¿qué nunca debería automatizarse?, ¿qué coste o espera haría abandonar la herramienta?

Medir tiempo total y tiempo activo, errores, ayuda necesaria, correcciones, esperas y traspasos. La referencia actual y el recorrido propuesto deben usar tareas comparables. No registrar opiniones como ahorro medido.

## Registro de validación

| Sesión | Participante y responsabilidad | Casos / material | Hallazgos y cambios | Decisión y evidencia |
|---|---|---|---|---|
| Pendiente | Por asignar | UC00–UC07, según rol | Sin sesión realizada | Sin aprobación registrada |

Un caso pasa a **validado** cuando el responsable real confirma objetivo, pasos, excepciones y salida; se registra el material revisado y la decisión. Si solo se revisó un esquema, indicar «validación del recorrido», no «prueba de usabilidad superada». La prueba de uso requiere un prototipo interactivo o software funcionando.
