# Cinetic — Decisiones aprobadas y trabajo vigente

Actualizado: 06/12/2026. Punto de entrada para preparar el desarrollo. Recoge los requisitos ya establecidos por el propietario y distingue el trabajo pendiente de las propuestas de investigación. Una recomendación de un agente no constituye una aprobación.

## 1. Decisiones y requisitos aprobados

| ID | Decisión o requisito | Fuente y alcance |
|---|---|---|
| D01 | Preparar un sistema audiovisual desde idea hasta máster, con entradas intermedias, contenido IA o híbrido, largo formato y series | [AGENTS.md](../AGENTS.md). Visión del producto; no significa incluir todo en la primera versión |
| D02 | Mantener control creativo humano, revisión y edición entre fases | [AGENTS.md](../AGENTS.md). Las aprobaciones concretas por rol siguen por definir |
| D03 | Conservar el plano como unidad de trabajo, la jerarquía de secuencia/capítulo y las fichas con rasgos fijos y looks | [Aprendizajes del prototipo](../AGENTS.md#aprendizajes-clave-del-prototipo) |
| D04 | Evitar dependencia de Magnific o de un proveedor único; conservar trazabilidad de las generaciones | [AGENTS.md](../AGENTS.md). Proveedores, modelos y adaptadores todavía no seleccionados |
| D05 | El sistema crea el proyecto Premiere y ofrece un primer montaje editable; el montador puede abrirlo, depurar el corte y hacer el cierre/acabado manual | Requisito inicial ampliado expresamente por el propietario el 30/11/2026. Entregar clips organizados o un XML que obligue a crear/montar el proyecto manualmente no basta. Mecanismo técnico pendiente de prueba |
| D06 | Preparar funcionamiento desde servidor con usuarios locales | Petición del propietario en el chat del 29/11/2026. Hardware, concurrencia, acceso remoto y uso de APIs externas pendientes de concretar; no implica exigir cloud ni funcionamiento sin Internet |
| D07 | Documentar en español y no escribir código de aplicación hasta cerrar la investigación | [Convenciones](../AGENTS.md#convenciones). El cierre de fase no está registrado |
| D08 | Usar este índice para orientar el trabajo y consultar investigación por tema | Petición del propietario en el chat del 29/11/2026. Evitar cargar toda la investigación en cada tarea |
| D09 | Primera versión desde guion técnico con referencias opcionales; el sistema busca candidatas y solicita validación si faltan | Confirmación del propietario en el chat del 29/11/2026; detalle en el paquete de definición |
| D10 | Servidor local con APIs externas autorizadas y dos usuarios simultáneos iniciales | Confirmación del propietario en el chat del 29/11/2026; concreta D06, sin fijar hardware ni concurrencia de jobs |
| D11 | Validadores de casos de uso: Charly Fernandez, Carlos Ortet y Mer Canet | Confirmación del propietario en el chat del 29/11/2026; reparto de responsabilidades pendiente |
| D12 | Mia Ortet es la directora de producto | Confirmación del propietario, 29/11/2026; autoridad concreta de aprobación por acordar |
| D13 | Recuperar ideas del sistema anterior de inventario y escaleta TCF | Encargo del propietario, 29/11/2026; [presentación identificada por el propietario y analizada](sistema-realizacion-tcf-recuperado.md), motor funcional confirmado por el propietario (solo esquemas), [búsqueda documentada](busqueda-motor-realizacion-tcf.md), ejecutor pendiente de localizar |
| D14 | Audio habitual con ElevenLabs vía API; poder crear biblioteca de voces por proyecto | Confirmación y requisito del propietario, 29/11/2026; inventario de voces e integración actual pendientes |
| D15 | Incorporar planificación desde guion, assets y permisos: reutilizar/transformar/generar, proponer estructura y cantidad/tipo de recursos, respetando estilo y objetivos globales de dinero/tiempo; completar decisiones de guion técnico para revisión | Aclaración del propietario, 29/11/2026; [detalle funcional](definicion-producto/07-planificador-de-realizacion.md). Diseño y casos aún por validar |
| D16 | Previsión previa de horas, coste de tokens/consumos y necesidad de grabación; aprobaciones intermedias de decisiones, estructura e imágenes clave para avanzar con el cliente | Requisito confirmado por el propietario, 29/11/2026; [detalle](definicion-producto/08-viabilidad-y-aprobaciones.md). Matriz, responsables y límites por validar |
| D17 | Cada proyecto define sus tipos de assets permitidos, estilo/reglas de realización y coste objetivo propios | Confirmación del propietario, 29/11/2026; el planificador debe respetarlos y no heredar cambios silenciosos de otros proyectos |
| D18 | Incorporar un frente explícito de UX y sistema de diseño previo al frontend | Petición del propietario, 29/11/2026; [alcance y entregables](definicion-producto/09-ux-y-sistema-de-diseno.md), responsable y diseño por validar |
| D19 | Colección ampliable de formatos predefinidos (promos por género, educativo y variantes YouTube) y creación de formatos propios por el usuario | Petición del propietario, 30/11/2026; [catálogo y comportamiento](definicion-producto/10-formatos-y-plantillas.md). Valores y detalle de plantillas por validar |
| D20 | Copilotos/ayudantes por especialidad, configurados con criterios y directrices de los artistas responsables de la película; decisión creativa humana | Enfoque del propietario, 30/11/2026; [definición](definicion-producto/11-copilotos-creativos.md). Diseño/roles y alcance de entrega por validar |
| D21 | Visión de entrega de la nueva generación: películas finales de 10 segundos a 90 minutos con calidad broadcast, desde guion, documentación o material grabado, con apoyo multiagente al proceso profesional | Aclaración del propietario, 01/12/2026; [one pager v5 y alcance](presentacion/one-pager-v5-enfoque-y-alcance.md). Objetivo de producto, sin prueba de 90 minutos ni ampliación automática de la primera entrega D09 |
| D22 | Directrices de fotografía con cámaras y ópticas concretas, encuadre, luz y movimiento, revisadas por el DF | Petición del propietario, 03/12/2026; [fotografía y color](definicion-producto/12-fotografia-color-raw.md). En IA son referencias visuales; diseño e implementación pendientes |
| D23 | Conservar fuentes y permitir acabado de color dentro de Cinetic o en laboratorio tradicional con colorista y DF | Petición del propietario, 03/12/2026; [precisión de RAW y rutas de color](definicion-producto/12-fotografia-color-raw.md). RAW cuando existe en rodaje; IA conserva formato/profundidad reales. No consta generación RAW, etalonaje interno ni conformado implementados |
| D24 | Creado por profesionales para profesionales e integrado en el workflow de una producción, con conocimientos, exigencia cualitativa y control del resultado propios del sector | Revisión de posicionamiento solicitada por el propietario, 03/12/2026. [Narrativa y confianza](presentacion/narrativa-y-confianza-2026-12-03.md). Distinguir necesidades profesionales sin afirmar que un profesional no puede usar herramientas generales |
| D25 | Sistema de diseño inspirado en Kitsu con toque retrofuturista, iconos y pequeños robots con gorra y herramientas del oficio para representar a los copilotos | Petición del propietario, 03/12/2026; [sistema v2](design-system/v2/README.md), con diez recursos de celuloide aportados por el propietario para banners/separadores/paneles y parallax decorativo. Dirección solicitada; layouts y comportamiento por validar, sin iniciar desarrollo |
| D26 | PPM opcional con interfaz gráfica, propuestas de los copilotos por departamento, revisión/aprobación humana, libro y acta con puntos cerrados/pendientes, preguntas y cambios con impacto previsto | Petición del propietario, 03/12/2026; [definición y pruebas propuestas](definicion-producto/13-ppm-y-libro-de-preproduccion.md). Mockup de demostración, matriz y aceptación por validar; no amplía automáticamente V1 ni autoriza producción o gasto |

El nombre preferido es **Cinetic**; el nombre definitivo y la disponibilidad del dominio siguen pendientes. Los requisitos anteriores fijan la entrada inicial y condiciones de operación; no cierran el detalle funcional, stack, presupuesto ni calendario.

## 2. Trabajo vigente y siguientes decisiones

**Fase vigente: investigación y preparación. Paquete de definición v0.12 preparado para validación del equipo:** [producto y operación](definicion-producto/README.md). La preparación fue encargada por el propietario el 29/11/2026. No hay una autorización de implementación registrada. La siguiente secuencia es una propuesta de orden de trabajo, no un conjunto de tareas ya ejecutadas o aprobadas. Las filas pendientes no indican que haya un agente trabajando en ellas.

| Orden | Trabajo | Estado | Entregable o condición de cierre |
|---|---|---|---|
| 0 | Mantener decisiones, preguntas y referencias por tema | Índice incorporado; mantenimiento continuo | Registrar cambios de decisión y conservar su procedencia |
| 1 | Investigar usuarios y casos de uso con el equipo | Casos y protocolo preparados; validadores designados; sesiones pendientes | Recorridos reales, responsabilidades, problemas y prioridades validados |
| 2 | Recibir y auditar código, datos y un proyecto actual | Repo vigente accesible: Postpo/main/true-crime-ai-workflow, e40bc06 del 30/11; auditoría de esa revisión y motor histórico pendientes | Resolver [preguntas del prototipo](preguntas-pendientes.md); reproducir un proyecto y evaluar reutilización |
| 3 | Definir la primera versión y sus exclusiones | Entrada confirmada; detalle V1 preparado para validación | Recorrido prioritario, criterios de aceptación y medición frente al proceso actual |
| 4 | Concretar operación en servidor | Local + APIs y dos usuarios confirmados; requisitos preparados, dimensionamiento pendiente | Usuarios simultáneos, carga, medios, red, permisos, credenciales, copias y restauración |
| 5 | Diseñar UX, sistema de diseño y prototipo; validar con usuarios | Alcance UX01–UX04 preparado; diseño y sesiones pendientes | G2-UX: recorridos, componentes, accesibilidad y contrato frontend para la primera entrega |
| 6 | Acordar pruebas técnicas acotadas y arquitectura | Propuesta pendiente; respetar D07 | Evidencia de Premiere, recuperación, concurrencia y proveedores; decisiones técnicas registradas |
| 7 | Preparar el entorno de desarrollo con agentes | Propuesta pendiente | Control de versiones, entorno reproducible, tareas acotadas, pruebas, revisión e integración |
| 8 | Desarrollar y desplegar por incrementos | No iniciado; condicionado al cierre de fase | Cada incremento cumple aceptación, pruebas y revisión del equipo |

Mia Ortet es la directora de producto. Recuperación del sistema anterior: [hallazgos y pendientes](sistema-realizacion-tcf-recuperado.md).

Los pasos 1 y 2 pueden avanzar en paralelo. Carlos Fernandez (Charly, jefe de postproducción), Carlos Ortet y Mer Canet validarán los casos de uso; el reparto por responsabilidad y las fechas siguen pendientes.

### Benchmark ampliado completado (29/11/2026)

Entregados [08 — Sistemas existentes](../research/08_mapa_sistemas_existentes.md), [09 — Patrones](../research/09_patrones_a_copiar.md), [10 — Agentes](../research/10_agentes_investigacion.md) y [11 — Construir o reutilizar](../research/11_construir_o_reutilizar.md). Evidencia documental y lectura estática; sin aplicaciones ejecutadas ni pruebas de Premiere. 01–07 conservados sin cambios. Recomendación: enfoque mixto, núcleo propio de gobierno/planificación y componentes integrados; evaluar OpenMontage, Kitsu/Zou y módulo editorial de LTX Desktop sin seleccionar un fork completo. **Propuesta pendiente, no decisión aprobada.** No cambia la fase ni sustituye auditoría del código actual y validación de casos.

## 3. Propuestas que todavía no son decisiones

- Primera entrega: entrada desde guion técnico confirmada, con referencias opcionales y búsqueda validada. El detalle de biblioteca → generación → revisión → Premiere editable está en [primera versión](definicion-producto/02-primera-version.md), pendiente de validación funcional completa.
- Evolucionar el código actual, sustituir módulos o reconstruir: pendiente de auditoría; la documentación funcional no permite decidirlo.
- Stack de frontend/backend, base de datos, cola, almacenamiento y framework de agentes: sin selección aprobada. PostgreSQL, Temporal, OTIO y ComfyUI son candidatos estudiados.
- Navegación, roles, permisos detallados y estados de aprobación: propuestas pendientes de validación con usuarios.
- Modelos, licencias, precios y capacidades: referencias fechadas que requieren comprobación antes de contratación o implementación.

## 4. Lectura mínima por tarea

Leer primero `AGENTS.md` y este índice. Después abrir solo los documentos pertinentes. Para arquitectura, flujo o interfaz, consultar también la descripción del prototipo y contrastar las capacidades con el análisis del vídeo. Ampliar contexto si la tarea descubre una dependencia concreta.

| Tarea | Referencias que consultar |
|---|---|
| Conocer el prototipo y sus límites | [Sistema actual](sistema-actual.md), [análisis del vídeo](cinetic-sistema-actual-analisis-video.md), [capturas](referencias/cinetic-workflow-2026-11-20/README.md), [preguntas pendientes](preguntas-pendientes.md) |
| Inventario y escaleta del sistema anterior | [Resumen recuperado](sistema-realizacion-tcf-recuperado.md) y [análisis detallado del HTML operativo](analisis-detallado-sistema-produccion-tcf.md), con fuentes originales |
| Trabajo vigente de definición y validación | [Paquete de producto y operación](definicion-producto/README.md); elegir su documento por responsabilidad |
| Definir producto, casos de uso y migración | [07 — Migración y pilotos](../research/07_del_prototipo_al_nuevo_sistema.md), [04 — Interfaz y validación](../research/04_interfaz.md) |
| Diseñar flujo audiovisual o intercambio Premiere | [02 — Flujo maestro](../research/02_flujo_maestro.md) |
| Diseñar datos, versiones, continuidad y concurrencia | [03 — Modelo de datos](../research/03_modelo_de_datos.md) |
| Diseñar interfaz, revisión y aprobaciones | [04 — Interfaz](../research/04_interfaz.md) |
| Evaluar modelos, audio, costes, derechos o QC | [05 — Criterios y riesgos](../research/05_criterios_y_riesgos.md) |
| Comparar sistemas, reutilizar componentes o evaluar agentes | [08 — Mapa](../research/08_mapa_sistemas_existentes.md), [09 — Patrones](../research/09_patrones_a_copiar.md), [10 — Agentes](../research/10_agentes_investigacion.md), [11 — Construir/reutilizar](../research/11_construir_o_reutilizar.md); abrir solo el tema pertinente |
| Comparar plataformas o sustituir Magnific | [06 — Benchmark](../research/06_benchmark_plataformas.md), [07 — Migración](../research/07_del_prototipo_al_nuevo_sistema.md) |
| Verificar procedencia, fechas y límites | [01 — Fuentes y método](../research/01_fuentes.md) y fuente primaria correspondiente |

La investigación es referencia documental: no acredita pruebas ejecutadas ni sustituye decisiones aprobadas. Los materiales comerciales expresan una propuesta; el vídeo acredita únicamente lo observado y las confirmaciones del equipo deben identificarse como tales.

## 5. Cómo mantener el índice

- Registrar cada nueva aprobación con ID, fecha, quién la aprueba, fuente y alcance. Una propuesta conserva ese estado hasta recibir aprobación explícita.
- Para cambiar una decisión, conservar el antecedente y marcarlo como sustituido, enlazando la nueva decisión.
- Actualizar el estado de trabajo al comenzar o terminar una tarea; enlazar su entregable y evidencia de cierre. No presentar trabajo recomendado como trabajo en curso.
- Si hay contradicciones, señalarlas antes de derivar requisitos. El caso operativo es largo formato de unos 25 minutos; no derivar «solo formato corto» del material comercial. La eliminación del Mac anfitrión debe distinguirse del despliegue en servidor local establecido en D06.
- Mantener aquí el resumen operativo. Conservar el detalle de investigación en sus documentos temáticos y enlazar futuras especificaciones y decisiones técnicas cuando existan.

## Referencia ampliada de OpenMontage

Investigación completada el 29/11/2026: [12 — Documentación ampliada](../research/12_openmontage_documentacion_ampliada.md). Toolkit y Studio son productos distintos; Studio propietario no está disponible actualmente en la UE según sus condiciones publicadas. La evaluación del toolkit como componente parcial continúa siendo propuesta, sin selección aprobada ni ejecución.

## Aclaraciones operativas de Charly recibidas el 30/11/2026

Leer [respuestas y consecuencias](respuestas-charly-2026-11-30.md) antes de auditar código, estimar ahorro o describir el sistema actual. **Código vigente accesible:** [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), commit `e40bc0612bc7147f3f9c380f12efde336fc9f9fa` del 30/11/2026. Migración desde Zoopa-Xabi confirmada por el mensaje del commit; lectura completa y comparación con servidor pendientes. La copia anterior del 12/11 tiene lectura estática parcial.

Montaje Premiere **manual**; automática la descarga/organización de clips. Magnific recibe workflows por MCP y generación manual para aprovechar la modalidad ilimitada descrita como 720p. Tokens/tiempo/coste teórico aparecen sin histórico. Voz True Crime, música/SFX Postpo-Artlist, mezcla/color/finalización True Crime. Biblioteca actual por capítulo, End Frame dentro del mismo plano. P08/P11 siguen abiertos. Mayor trabajo: grafismo, precisión y validación; dos semanas tipo Ganaderos es estimación condicionada, coste integral sin medir. No convertir estas respuestas en casos de uso de la nueva aplicación ya validados ni cerrar G1/G2/G3.

## Precisión aprobada de montaje inicial (30/11/2026)

El propietario confirma que Cinetic debe **crear el proyecto y un primer montaje editable en Premiere**, dejando al montador la opción de depurarlo y el cierre manual. Es requisito de la primera entrega, no capacidad actual del prototipo. Afecta F09–F10, UC05, A10 y AR08. La automatización de la creación del proyecto debe formar parte del puente de entrega, no quedar como tarea manual del operador.

## Revisión de materiales comerciales (01/12/2026)

Completada revisión independiente del one pager y deck v3 por tres agentes: [síntesis y recomendaciones](revisiones/2026-12-01/00-sintesis-y-prioridades.md). Incluye feedback, correcciones antes/después, alternativas y decisiones de negocio pendientes. No modifica requisitos ni aprueba una oferta de servicio/licencia/piloto; originales intactos.

## Materiales comerciales v4 y catálogo de aplicaciones (01/12/2026)

Aplicadas por encargo del propietario las recomendaciones de los tres agentes: [entregables y cambios](revisiones/2026-12-01/04-aplicacion-materiales-v4.md). One pager A4 y deck de siete slides con caso CRIMS, ejemplo previsto de copiloto, estado explícito de Premiere y CTA de evaluación de una secuencia. [Datos CRIMS comunicados por el propietario](presentacion/caso-crims-confirmacion-2026-12-01.md), con plazo/coste y aprendizaje entre producciones distinguidos. Los originales v3 permanecen intactos.

El propietario solicita presentar [estos casos de uso](presentacion/casos-de-uso-2026-12-01.md): comercialización de formatos, recursos y segmentos, programas completos, educación/información, vídeos comerciales y utilidad de producto/servicio, películas IA para YouTube, short/vertical drama, ficción broadcast y caretas. Es catálogo de aplicaciones y visión comercial; no casos validados ni funciones ya implementadas. Los usos adicionales investigados son propuestas. No cambia el alcance inicial, la fase de investigación o D07.

## One pager v5: producto, beneficios y entrega (01/12/2026)

[Revisión comercial v5](presentacion/one-pager-v5-enfoque-y-alcance.md) completada por encargo del propietario. Define entradas desde guion/documentación/material grabado, entrega objetivo de película final de 10 segundos a 90 minutos con calidad broadcast, beneficios de control creativo/tiempo/coste/escala y flujo de trabajo multiagente adaptado al sector. Conserva CRIMS como experiencia de origen y distingue los objetivos de la nueva versión. Deck v4 conservado. La fase de investigación, D05, D07 y D09 siguen vigentes.


## Workflow, medios y prototipo visual (01/12/2026)

Completados por encargo del propietario: [workflow de ocho fases y cinco controles](presentacion/workflow-guion-entrega.md), one pager v6, deck v5, [material original y trece fotogramas de Ganaderos](referencias/ganaderos-frameio-2026-12-01/README.md) y muestra visual de 32 segundos. Los cinco controles representan el flujo propuesto de la nueva versión; no acreditan controles ejecutados en CRIMS. La entrega objetivo se expresa como película final más proyecto nativo Premiere `.prproj` y medios enlazados, con mecanismo real pendiente de prueba.

[Prototipo visual v1](prototipo-visual/v1/README.md): diez capturas 4K, ocho pantallas conectadas y movie de 56 segundos. Estilo acordado inspirado en Kitsu; lectura estática acotada del código vigente de Postpo. Artefacto de presentación y exploración UX, con datos simulados; no aplicación conectada, diseño aceptado ni autorización de implementación. Continúan pendientes las sesiones de validación y G2-UX/G3. [Declaraciones inventadas a petición del propietario](presentacion/declaraciones-ficticias-maqueta.md) identificadas como ficticias; no usar como evidencia comercial.

## Revisión comercial y visual (02/12/2026)

Completado el rediseño solicitado: [one pager v7 y deck v6](presentacion/README.md). Beneficios en bloques más legibles, público profesional explícito, diferencial basado en experiencia de postproducción y criterios de los creadores, seis familias de casos de uso y workflow de cinco bloques con aprobaciones y entrega doble. [Detalle y límites](presentacion/revision-diseno-v7-v6.md). Son materiales comerciales y de exploración, sin alterar los requisitos o el estado de desarrollo. Se mantiene la distinción entre CRIMS y las funciones futuras.

## Marca, presentación interactiva y preparación de landing (02/12/2026)

Completado por encargo del propietario: [one pager v8 y deck v7](presentacion/README.md), con ángulos rectos, logo corto original, zoopa.es, nueva portada, contacto reducido y tres mockups animados de la futura herramienta. [HTML enriquecido y portable](../output/presentations/CINETIC-AI-Presentacion-Interactiva-v1.html) y [detalle de la revisión](presentacion/revision-marca-y-web-2026-12-02.md).

[Paquete de landing](landing/README.md): estructura investigada, público/oferta/CTA, copy completo, FAQ, medición propuesta y recursos. Tagline y boilerplates preparados como propuestas de esta revisión; no se registran como marca aprobada. La conversión recomendada es evaluar una secuencia con Zoopa, sin suscripción o formulario operativo anunciado. La landing de captación no está publicada. No cambia D07 ni acredita módulos futuros.

## Capturas de ingesta y biblioteca, rediseño e integración (03/12/2026)

Completado el encargo de analizar las 14 capturas aportadas por el propietario y rediseñarlas con el estilo acordado inspirado en Kitsu. [Análisis por pantalla, originales y ambigüedades](referencias/ingesta-model-sheet-2026-12-03/README.md). [Galería comparativa con 14 vistas a 4K](prototipo-visual/ingesta-model-sheet-v1/README.md), movie de 56 segundos, [deck v9 y web v2](presentacion/revision-capturas-sistema-2026-12-03.md). One pager v8 sigue vigente.

Fuente adicional de interfaz, sin auditoría de ejecución ni validación de backend. Se conserva el modelo de plano, fichas, rasgos y looks, y se señalan diferencias de recuentos para contrastarlas. La reorganización UX es una propuesta. Copilotos, planificador integral y primer montaje automático siguen siendo requisitos futuros. No se cierran G1/G2-UX/G3 ni se inicia desarrollo.

## Materiales vigentes: narrativa profesional, fotografía y color (03/12/2026)

[Deck v10, HTML v3 y one pager v9](presentacion/README.md) sustituyen las versiones comerciales anteriores. Portada de Barcelona; evidencia CRIMS antes de las funciones; esquema multiagente con autoridad humana; cronograma, planos, cámara/óptica y dos rutas de color. [Cuatro pantallas 4K y movie de 24 s](prototipo-visual/produccion-v3/README.md). La web distingue dos capturas originales del prototipo y las cuatro vistas futuras. Los 14 originales y sus rediseños anteriores se conservan como referencia.

[Revisión de narrativa con fuentes primarias](presentacion/narrativa-y-confianza-2026-12-03.md), [detalle de cambios y verificación](presentacion/revision-profesional-fotografia-color-2026-12-03.md) y [requisitos D22–D23](definicion-producto/12-fotografia-color-raw.md). No se afirma exclusividad mundial, disponibilidad completa, RAW de todo material IA ni aprobación automática. La apertura nativa de v10 se comprueba; la reproducción de sus vídeos en PowerPoint queda pendiente de una comprobación sin cambios de ventana. No cambia D07 ni cierra G1/G2-UX/G3.

## Sistema de diseño y materiales vigentes (03/12/2026)

[HTML v4 y deck v12](presentacion/revision-relaciones-y-design-system-2026-12-03.md) sustituyen las versiones anteriores. El capítulo 3 enseña relaciones observadas en una nueva captura: asset compartido entre escenas, planos y ficha. Recorrido de cuatro pasos, ampliación y vídeos con velocidad. Cierre y CRIMS actualizados por el propietario; 14/3 se expresa como ≈5. One pager v9 conservado.

[Design system v1](design-system/v1/README.md) y [contrato UX](design-system/v1/componentes-y-patrones.md): diez layouts, treinta iconos, ocho robots, tokens y 38 componentes/patrones documentados. Propuesta de diseño entregada, no aceptación funcional ni G2-UX cerrado. Los agentes no adquieren autoridad de aprobación o gasto. Se conservan las fuentes y los materiales previos.

## Actualización vigente de diseño y PPM (03/12/2026)

[Design system v2](design-system/v2/README.md), [PPM navegable](prototipo-visual/ppm-v1/README.md) y [presentación HTML v5](presentacion/presentacion-web-v5/README.md). Diez originales de celuloide conservados; parallax limitado, pausable y con reducción de movimiento. La PPM opcional cubre trece apartados, propuestas de bots, decisiones humanas simuladas, cambios, libro y acta. No hay envío ni producción ejecutada. Deck v12 y one pager v9 siguen vigentes. [Revisión y verificación](presentacion/revision-celuloide-ppm-2026-12-03.md). D26 es requisito del propietario; la matriz, el detalle y las pruebas siguen pendientes de validación del equipo.

Corrección editorial del propietario, 03/12/2026: la diapositiva 2 expresa el objetivo de obtener una película de calidad broadcast desde el guion técnico de los investigadores de True Crime Factory. Aplicada en [deck v13](../output/presentations/CINETIC-AI-Venta-Productoras-v13.pptx) y HTML v5; no cambia el alcance del producto ni los resultados atribuidos a Zoopa.

## Actualización comercial del 04/12/2026

[HTML v5 y deck v15](presentacion/revision-comercial-2026-12-04.md): portada y caso revisados por el propietario, relato CINETIC 5.0/IPS y CTA a hola@zoopa.es. Dirección, realización y DF validaron el caso en tres controles, según la aclaración del propietario. «5 veces» es el redondeo comercial de 14→3 semanas. La revisión de copy no constituye aceptación técnica, nuevo código auditado ni autorización de implementación; D07 y el estado de los mecanismos pendientes se mantienen.

### Estudio técnico y estimador comercial, 04/12/2026

[HTML v6 / deck v15](presentacion/README.md), con [catálogo, color y calculadora](prototipo-visual/estudio-v6/README.md). El propietario pide parámetros, drag and drop de referentes, dispositivos físicos/isométricos y un cálculo orientativo de jornadas/coste. 90/60 son hipótesis comerciales, no reglas aprobadas del planificador. La elección de archivos es local; el plan se adjunta manualmente al correo preparado. No se conectan cámaras, proveedores ni motor de color de producción, ni cambia D07. Se conserva la [captura aportada](referencias/color-mockup-2026-12-04/README.md).

### Presentación multilingüe y comparación funcional, 04/12/2026

Petición del propietario: selector Español/English/Català, todos los copys de la presentación traducidos, conservando capturas/mockups/vídeos originales. [HTML v7](presentacion/presentacion-web-v7/README.md) añade comparación frente a Magnific (antes Freepik), LTX Studio, Higgsfield, Katalist y Kitsu con documentación oficial y separación entre origen probado y requisitos 5.0. Se confirma que Magnific ya documenta agentes/subagentes y plugin Premiere, y LTX/Katalist exportación XML: no se consideran exclusivos de CINETIC. La comparación comercial no cierra el benchmark técnico. [Publicación autorizada](presentacion/publicacion-customer-docs-2026-12-04.md) en `zoopa/cinetic-ai`, público. Sin cambios de D07 ni nueva aplicación de producción.

## Recorridos detallados y posicionamiento vigente (06/12/2026)

[Cuatro user journeys](definicion-producto/14-user-journeys-promo-y-drama-vertical.md) y [Word editable](../output/documents/CINETIC-User-Journeys-Promo-TV-y-Drama-Vertical-v1.docx): dos casos, promo de concurso y episodio de drama vertical, divididos en preparación/aprobación y producción/entrega. Son 105 pasos con roles, clicks, entradas, decisiones y salidas; incluyen excepciones, contenido de paquetes y criterios para validar con el equipo. Paquete v0.12 propuesto, sin validación UX ni ampliación automática de V1.

[Presentación republicada](presentacion/publicacion-customer-docs-2026-12-06.md): posicionamiento profesional centrado en control, continuidad y entrega; reconoce herramientas compartidas con otros creadores. La comparación documental no establece un ganador. El ensayo con el mismo encargo y cinco métricas es una propuesta todavía no ejecutada. Sin cambios en D07.

[Resumen del proceso de esta sesión](resumen-sesion-2026-12-06.md), desde el análisis del sistema original hasta estos recorridos.
