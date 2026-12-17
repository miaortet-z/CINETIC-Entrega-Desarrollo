# Primera versión de Cinetic

Estado: entrada y creación de proyecto/primer montaje confirmadas; resto del detalle funcional propuesto · actualizado 30/11/2026. El propietario confirma guion técnico con referencias opcionales, servidor local con APIs externas autorizadas y dos usuarios simultáneos. El 30/11 confirma que el sistema debe crear el proyecto Premiere con un primer montaje editable. Resto del detalle pendiente de validación. Deriva de [migración](../../research/07_del_prototipo_al_nuevo_sistema.md); no altera la visión completa de AGENTS.md.

## Resultado útil

Un equipo de Zoopa trabaja desde navegadores conectados a un servidor central, transforma un guion técnico, con referencias aportadas o buscadas y validadas, en planos organizados, propone cómo reutilizar, transformar o generar recursos respetando estilo y objetivos globales de coste/tiempo, completa decisiones de realización pendientes para revisión humana, genera y revisa candidatos con trazabilidad y crea automáticamente el proyecto Premiere con un primer montaje editable, listo para que el montador lo abra y depure. El trabajo persiste al cerrar el navegador y los aprobados no se sobrescriben.

La primera versión permite finalizar una producción con el equipo de postproducción actual. No promete automatizar el máster broadcast: el acabado y QC continúan en las herramientas del estudio hasta validar sus módulos específicos.

## Punto de partida aclarado por Postpo el 30/11/2026

[Respuestas de Charly](../respuestas-charly-2026-11-30.md): automatización actual de preparación y organización de clips, montaje manual en Premiere. F09/F10 no sustituyen un exportador previo ya probado: añaden una capacidad nueva. Comparar economía contra modalidad ilimitada 720p de Magnific con clic manual, no solo contra API de pago.

La voz puede llegar del cliente; ElevenLabs y la biblioteca de voces no son requisito para volver a generar audio ya aprobado/aportado. Las bibliotecas de capítulo deben quedar aisladas por defecto; compartir personajes/entidades es optativo. Priorizar grafismo, validación de detalles/textos, control de cambios recientes y revisión cliente. Ningún nuevo modelo debe sustituir aprobado sin revisión.

## Requisitos funcionales propuestos

| ID | Requisito y límite | Casos | Aceptación |
|---|---|---|---|
| F01 | Proyectos y usuarios internos con permisos por proyecto; asignación de responsabilidades | UC06 | A01, A02 |
| F02 | Importar un formato real de guion y referencias acordado; original conservado, mapeo revisable y registro de errores | UC01 | A03 |
| F03 | Plano estable dentro de secuencia/capítulo; numeración legible independiente de identidad interna | UC01–UC02 | A03, A04 |
| F04 | Biblioteca versionada de fichas, rasgos y looks; asignación a apariciones; impacto de cambios sin regeneración automática | UC02 | A04 |
| F05 | Prompts editables y inputs fijados por generación; registrar modelo, parámetros, referencias y semilla cuando exista | UC03 | A05 |
| F06 | Lotes durables, presupuesto autorizado, intentos y conciliación; estado desconocido explícito | UC03, UC07 | A06, A07 |
| F07 | Adaptadores desacoplados de Magnific; una ruta imagen y una vídeo, más alternativa para al menos una tarea equivalente | UC03 | A08 |
| F08 | Comparar candidatos, seleccionar y aprobar versiones; notas e historial; operaciones por lote con revisión individual | UC04 | A05, A09 |
| F09 | Crear automáticamente el proyecto Premiere con un primer montaje de los medios seleccionados según guion/plan aprobado: orden, duraciones, cortes y pistas de audio disponibles. El montador puede abrir, revisar y depurar ese montaje; no tiene que construir el proyecto ni el primer timeline a mano | UC05 | A10 |
| F10 | Conservar el primer montaje y las revisiones humanas; una nueva propuesta crea versión/proyecto/secuencia separada, sin sobrescribir la depuración. La creación del proyecto y el puente editorial se eligen y prueban en Premiere real | UC05 | A10 |
| F11 | Recuperación, auditoría y archivo de proyecto con medios bajo control de Zoopa | UC07 | A11, A12 |
| F12 | Referencias opcionales: buscar candidatas cuando falten, mostrar procedencia/derechos y pedir validación antes de usarlas; permitir rechazo y nueva búsqueda | UC00 | A13 |
| F13 | Inventario de materiales de entrada por tipo/origen, disponibilidad y aptitud; cobertura por guion/plano; distinguir referencia y recurso de montaje | UC10 | A16 |
| F14 | Proponer estructura, cantidad/tipos y asignación según guion e inventario; explicar reutilización, transformación, búsqueda, grabación o generación y pedir aprobación | UC11 | A17, A19 |
| F15 | Crear biblioteca de voces por proyecto; integración de narración ElevenLabs API con texto, voz, modelo, ajustes y versiones trazables; detalle de inclusión V1 por validar | UC12 | A18 |
| F16 | Incorporar carpeta de assets y manifiesto de permisos; verificar asociación, aptitud para uso/transformación y conflictos | UC10 | A16, A22 |
| F17 | Aplicar reglas de realización sobre la sucesión de escenas, distinguiendo vetos y preferencias; mostrar conflictos sin solución | UC13 | A20 |
| F18 | Proponer planes contra objetivos y límites globales de dinero, esfuerzo y plazo; explicar supuestos e inviabilidad | UC13 | A21 |
| F19 | Detectar decisiones faltantes en el guion técnico y proponer cobertura creativa revisable, preservando el original y separando propuesta/validación | UC14 | A19 |
| F20 | Ficha previa de viabilidad con horas por departamento, tokens y consumos audiovisuales por unidad real, necesidad de grabación, costes y plazo; estimación/aprobado/real/restante diferenciados | UC15 | A23 |
| F21 | Configurar y registrar aprobaciones internas y del cliente por etapa/revisión; impedir avance dependiente sin aprobación y autorización de gasto; calcular impacto de cambios | UC16 | A24, A25 |
| F22 | Configuración por proyecto de tipos de assets permitidos, estilo/reglas y coste objetivo; evaluar planes con esa configuración sin cambios heredados silenciosos | UC13 | A26 |
| F23 | Seleccionar formatos predefinidos, adaptarlos/duplicarlos y crear formatos propios reutilizables; versión fijada por proyecto, respetando estilo/assets/coste y sin cambios heredados silenciosos | UC17 | A35, A36 |
| F24 | Configurar copilotos por especialidad con responsable, directrices/referencias versionadas, ámbito y límites; propuestas/revisión trazables, contradicciones escaladas y decisiones humanas | UC18 | A37, A38 |

F20–F21 incorporan [viabilidad y aprobaciones](08-viabilidad-y-aprobaciones.md), requisitos confirmados por el propietario; responsables, límites y configuración detallada por validar.

F16–F19 precisan la [capacidad confirmada del sistema anterior y su incorporación](07-planificador-de-realizacion.md); el diseño detallado continúa sujeto a validación.

F13–F14 recuperan ideas del [sistema anterior](../sistema-realizacion-tcf-recuperado.md); la implementación original no se da por localizada. F15 incorpora el requisito de biblioteca y la práctica actual confirmada, sin prometer todavía un pipeline sonoro completo.

F07 no exige dos proveedores para cada modalidad ni presupone igual calidad entre motores. La alternativa se valida con una tarea acordada y su resultado se somete a revisión. No se mezclan identidades o costes silenciosamente al hacer fallback.

## Entregable editorial confirmado por el propietario

Cinetic entrega un **proyecto Premiere creado por el sistema**, con medios enlazados y una secuencia de primer montaje poblada y editable. Debe permitir mover, recortar, sustituir y reordenar planos y ajustar el audio disponible. Cuando haya narración aprobada, el corte debe tomarla en cuenta según el plan editorial. Los materiales faltantes se muestran como incidencias, no se ocultan como corte terminado.

El operador solicita la creación y abre el resultado; no tiene que crear un proyecto vacío, importar manualmente un XML y ensamblar el primer corte. Un XML/OTIO puede ser parte del mecanismo interno si una integración completa automáticamente la creación del proyecto. Tampoco basta un MP4 aplanado. El formato, plugin o puente técnico permanece por decidir mediante prueba. La depuración del corte y el acabado siguen en manos del montador.

## Trabajo UX previo al frontend

La entrega V1 incluye un frente explícito de [UX y sistema de diseño](09-ux-y-sistema-de-diseno.md), con entregables UX01–UX04 y puerta G2-UX. Las pantallas y componentes aún no están diseñados ni validados.

## Recorrido de interfaz por validar

Proyecto y formato → configuración de estilo/assets/coste → ingesta e inventario → cobertura y propuesta de escaleta → búsqueda y validación de referencias cuando falten → biblioteca de identidad y voces → parrilla de planos con inspector → cola y revisión → propuesta de corte → exportación Premiere. Mostrar acciones pendientes, motivo de bloqueo, coste y revisión sobre la que se actúa. La conversación con agentes ayuda a proponer cambios; las acciones importantes deben ser visibles y revisables fuera del chat.

No construir un editor web completo en V1. La propuesta de corte permite ordenar, seleccionar y ajustar duraciones básicas; Premiere sigue siendo el entorno de montaje profesional.

## Fuera del alcance inicial propuesto

- Creación completa desde idea, guion literario y storyboard original, fuera de V1 inicial; la búsqueda de referencias desde guion técnico sí está incluida.
- Montaje web avanzado, ida y vuelta completa de efectos y reconciliación automática de cualquier edición Premiere.
- Portal externo de cliente (V1 sí registra aprobaciones de cliente y evidencia recibida por otros canales), facturación SaaS y múltiples organizaciones autónomas; mantener aislamiento por proyecto desde el inicio.
- Pipeline integral de diálogo/lipsync, música y mezcla (la biblioteca de voces y la narración ElevenLabs se recogen en F15), VFX/color automáticos, HDR e IMF. Se conservan medios reales y audio editorial; no se eliminan sus metadatos ni derechos.
- Entrenamiento de modelos propios, granja GPU y operación totalmente offline, salvo que la política de datos lo haga obligatorio.

Las exclusiones delimitan la entrega, no eliminan los principios futuros de continuidad, audio, derechos y trazabilidad.

## Entregas y evidencia

1. Proyecto importado, biblioteca y revisión persistentes con usuarios reales.
2. Generación durable de una secuencia, recuperación de fallos y alternativa de proveedor.
3. Proyecto creado por el sistema con primer montaje editable, abierto y depurado en Premiere y reabierto en otra estación; nueva propuesta sin sobrescribir el corte humano.
4. Ensayo de un episodio representativo de unos 25 minutos, restauración y evaluación de adopción.

La secuencia pequeña reduce riesgo; no sustituye el ensayo de volumen del episodio. Antes del piloto, registrar tiempo y coste del proceso actual. Acordar la mejora mínima aceptable con producción, sin prometer un porcentaje sin mediciones.

## Formatos de proyecto

[Formatos predefinidos y propios](10-formatos-y-plantillas.md), requisito confirmado el 30/11/2026. F23 incorpora el catálogo inicial de nueve formatos y creación de otros por usuario. Sus valores editoriales/técnicos y permisos de publicación al equipo se validarán antes de implementación.

## Copilotos por especialidad

[Enfoque confirmado](11-copilotos-creativos.md) el 30/11/2026: ayudantes que aplican criterios de los creadores. F24 recoge la capacidad; conjunto de roles y detalle de su primera entrega por validar, sin dar por implementados ni ejecutados todos los agentes.
