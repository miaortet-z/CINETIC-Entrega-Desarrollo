# 04 — Interfaz y operación guiada

Corte: 29/11/2026. Propuesta de producto basada en las [cuatro fases y biblioteca del prototipo](../docs/cinetic-sistema-actual-analisis-video.md), no descripción de funciones ya implementadas. El propósito es guiar decisiones creativas y hacer visible su impacto en coste, continuidad y entrega.

## 1. Principios y referencias comprobadas

Conservar la navegación por fases, tarjetas de plano, fichas con rasgos/looks, filtros por secuencia y dirección libre del prototipo. Añadir un contexto persistente: cliente/serie/capítulo/corte, fase, versión aprobada, pendientes, gasto y siguiente decisión. La pantalla inicial no debe ser un lienzo vacío de nodos ni exigir elegir un modelo antes de definir qué se quiere contar.

Como referencia de operación profesional, [Flow Production Tracking: estados](https://help.autodesk.com/cloudhelp/ENU/SG-Tutorials/files/SG_Tutorials_tu_tracking_statuses_html.html) distingue una versión vista, pendiente del director y finalmente aprobada. Su [modelo de permisos](https://help.autodesk.com/view/SGSUB/ENU/?contextId=AR_PERMISSIONS) limita acceso por proyecto, entidad y campos. [Frame.io, descripción oficial vigente desde 16/06/2026](https://helpx.adobe.com/legal/product-descriptions/frameio.html) incluye comentarios precisos por fotograma/rango, pilas de versiones y comparación. Son prestaciones de referencia, no evidencia de que sus productos resuelvan automáticamente continuidad o invalidación de IA.

[Storyboarder de Wonder Unit](https://wonderunit.com/storyboarder/) demuestra el valor de combinar dibujos sencillos, diálogo, acción, tipo de plano y timing para probar una historia antes de producirla. La página consultada no acredita que sea una plataforma de IA vigente ni que todo storyboard necesite fotorrealismo. Consulta de las referencias: 29/11/2026.

## 2. Arquitectura de navegación propuesta

```text
Cliente / ADN / perfil     Serie / biblia     Proyecto / capítulo / corte v12
─────────────────────────────────────────────────────────────────────────────
1 Encargo e ingesta → 2 Historia y guion → 3 Realización y continuidad
                   → 4 Storyboard y animatic → 5 Producción de planos
                   → 6 Montaje y acabado → 7 Revisión, QC y entrega
Biblioteca transversal | Cambios e impacto | Revisiones | Trabajos y presupuesto
```

Las antiguas Ingesta y Model Sheets pasan a 1/3; Prompts e imágenes y Prompts y vídeos viven en 5 como modos relacionados, sin perder acceso individual. El esquema completo puede replegarse a «Preparar / Producir / Montar y entregar» para no obligar a una promo con guion técnico aprobado a recorrer el desarrollo literario.

Cada fase muestra entradas, propuestas del agente, decisiones pendientes, aprobaciones exactas y artefactos de salida. Se puede volver atrás; un cambio explica qué deja obsoleto. Se puede trabajar en audio y producción en paralelo cuando las dependencias lo permiten. No convertir la navegación en un wizard rígido que borre el trabajo posterior al retroceder.

## 3. Vistas, decisiones y salidas

| Vista | Información y acciones | Decisión humana y salida |
|---|---|---|
| Inicio/portfolio | Capítulos, responsables, presupuesto, bloqueos, derechos, fechas | Elegir proyecto y siguiente tarea, no simplemente «generar todo» |
| Nuevo proyecto | Idea, guion literario, guion técnico o material real; audiencia/género; 16:9/9:16; distribución | Confirmar intención, fuentes y perfil de entrega provisional |
| Ingesta | Originales, hash, metadatos, PDF/OCR y mapeo imagen/texto, discrepancias | Corregir extracciones y aprobar el mapeo sin sobreescribir fuente |
| Guion | Escaleta, beats, escenas, diálogo, hechos frente a ficción, revisiones | Aceptar/rechazar alternativas y bloquear revisión literaria |
| Realización | Shot list vinculada al texto, óptica/cámara, cobertura, eje, audio y duración | Aprobar guion técnico y cobertura; añadir planos originales/extras |
| Biblia/biblioteca | Identidades, looks, voz, lugares, productos, estilos, licencias | Elegir anclas canónicas y ámbito de reutilización |
| Storyboard | Boards ordenables, pose/layout, diálogo, acción, duración, audio temporal | Validar puesta en escena, pantallas verticales y ritmo |
| Animatic | Timing, voz provisional/definitiva, cortes y música temporal | Aprobar duración y cobertura antes de render caro |
| Producción | Grid de planos, referencias, intención, controles compatibles, costes, cola | Generar candidatos, dirigir un plano o lotes seleccionados |
| Inspector de plano | Guion, ficha/look, versiones, still/video/audio, supuestos y avisos | Elegir toma, revisar continuidad y aprobar revisión exacta |
| Audio | Casting, takes, pronunciación, emociones, stems, cues, idiomas | Aprobar interpretación, sincronía, composición y mezcla |
| Montaje/Premiere | Corte, tracks de intención, handles, marcadores, estado relink/export | Abrir secuencia editable y preservar cambios del montador |
| Revisión | A/B sincronizado, wipe, frames/rangos, motivo de rechazo | Separar aprobar estética, fidelidad, legal y técnica |
| QC/entrega | Spec congelada, mediciones, errores/warnings, preview final | Autorizar paquete con aprobación final y manifiesto |
| Historial/impacto | Diff de ficha/guion y plano→derivados afectados, coste estimado | Regenerar, ramificar o aceptar excepción sin destruir históricos |

## 4. Pantalla de producción e inspector

```text
┌ Contexto: Cliente > Serie > Ep03 > Corte12 | 9:16 | saldo presupuesto ┐
│ Filtros: secuencia / personaje / look / responsable / estado / origen│
├──────────────────────────┬───────────────────────────────────────────┤
│ Grid storyboard/planos    │ Plano P_013 > Toma B > revisión 4         │
│ P013 P014 P015…           │ [A: referencia] [B: resultado]            │
│ miniatura + estado claro │ Guion/beat | ficha/look | audio | notas   │
│ real/IA/híbrido           │ Intención: acción/cámara/luz/timing       │
│ pendientes/obsoletos      │ Dirige la escena: texto + controles      │
│                          │ Propuesta/diff | supuestos | impacto     │
├──────────────────────────┴───────────────────────────────────────────┤
│ Selección: 12 planos | estimación rango | reintentos tope | Ejecutar │
└──────────────────────────────────────────────────────────────────────┘
```

La intención creativa es editable aunque cambie el modelo. Los controles muestran capacidades efectivas del endpoint. Si hay pérdida de control —sin último frame, sin seed, ratio distinto— explicarla antes del envío y ofrecer alternativa. Presets de cámara ayudan, pero no se presentará un prompt «35 mm» como medición física de una cámara virtual si el modelo solo lo interpreta semánticamente.

Mostrar toda la procedencia a demanda: modelo, snapshot, semilla expuesta/no expuesta, prompt enviado, coste y versiones consumidas. La vista cotidiana usa vocabulario de producción. No obligar al realizador a entender IDs de jobs o contratos JSON para dirigir un plano.

La imagen «válida» es una selección manual/versionada; el resultado nuevo no la sustituye automáticamente. Para comparar: referencia vs candidato, candidato A vs B, fotograma inicial vs vídeo, plano anterior/siguiente y biblia canónica. Permitir reproducción sincronizada, mismo TC, zoom y separación entre cambios de contenido y cambios de color.

## 5. Conversación con agentes

El chat tiene alcance visible: «este plano», «esta secuencia» o «todo el capítulo». Una petición «cambia el uniforme» debe producir una propuesta con objetos afectados y diff, no ejecutar cambios invisibles en toda la serie. El agente referencia guion/fichas y devuelve supuestos, opciones y coste. La persona puede editar campos directamente, sin pasar por una conversación.

Ejemplos de intención: «Quiero un contraplano más cercano conservando el eje»; «Explora tres mundos originales para esta ficción»; «Adapta la escena a 9:16 sin recortar al interlocutor»; «Este personaje todavía no lleva la herida en este flashback». El sistema muestra cómo traduce la petición, qué versión utiliza y qué requiere aprobación.

Acciones deterministas —renombrar, ordenar, exportar, transcodificar, calcular impacto— no necesitan un agente que las improvise. Las aprobaciones las firma una persona con rol; un evaluador automático propone defectos pero no se autoasigna autoridad de director o de QC final.

## 6. Lotes y revisión individual

Un lote se define con selección explícita, snapshot, variantes por plano, modelo/endpoint y límite de intentos/coste. Antes de ejecutar se ve estimación de rango, fuentes que se enviarán, derechos, incompatibilidades y exclusión de planos aprobados o bloqueados. Se puede ejecutar una secuencia sin generar el capítulo entero.

La cola separa en espera, ejecutando, resultado desconocido/reconciliando, descargando, listo para revisión y fallo. Pause detiene nuevos envíos; cancelar una llamada ya enviada puede no impedir el cobro: mostrar la capacidad real del proveedor. Reintentar solo fallos técnicos seguros; un rechazo creativo consume un nuevo intento consciente. Las notificaciones indican cambios accionables, sin obligar a vigilar la pantalla.

Las tarjetas declaran el universo del contador: «237 planos de guion», «40 planos extra», «69 imágenes importadas», «36 vídeos», «12 aprobados para corte12». Nunca repetir la ambigüedad observada en la demo mezclando prompts generados, planos con imagen y variantes en el mismo porcentaje.

## 7. Roles y aprobaciones propuestas

| Rol | Puede proponer/editar | Puede aprobar o publicar |
|---|---|---|
| Productor/coordinación | Plan, asignaciones, presupuesto, proveedores elegibles | Presupuesto y avance de producción; no sustituye dirección creativa |
| Guionista/editorial | Historia, diálogo y fuentes | Guion y hechos si se le asigna esa responsabilidad |
| Director/realización | Puesta en escena, estilo, fichas, planos | Biblia, storyboard, toma y corte creativo |
| Artista/operador | Candidatos y tareas asignadas | Enviar a revisión; no aprobar por defecto su propio final |
| Montador | Cortes, trims, ritmo, sustituciones y sonido editorial | Corte según rol; no modificar la identidad de la biblioteca sin propuesta |
| Sonido/color/VFX | Entregables de su departamento | Aprobación técnica departamental |
| Legal/derechos | Documentos, alcance de uso y restricciones | Clearance; sin acceso general a costes o secretos si no lo necesita |
| QC | Perfiles, mediciones e informes | Conformidad técnica por revisión y fichero |
| Cliente/revisor | Notas sobre piezas compartidas | Aprobación delegada de versión concreta; no acceso a otros clientes |
| Administrador | Usuarios, permisos y políticas | Gestión técnica; no convierte cualquier output en aprobado |

Se permite que una persona tenga varios roles en un equipo pequeño; la política registra qué responsabilidad ejerció. Bloqueos: guion aprobado, biblia aprobada, animatic aprobado, picture lock, mezcla/color aprobados y máster aprobado son snapshots separados. Una firma afecta una revisión y sus dependencias exactas. Cambiar un look no hereda automáticamente la aprobación de v3 a v4.

Compartición: invitaciones por proyecto, enlaces caducables, watermark de revisión, descarga configurable, notas internas frente a notas al cliente. La autorización se comprueba en backend y storage, también en búsquedas, thumbnails, embeddings, caché y exportaciones; no basta ocultar un botón.

## 8. Continuidad y cambios

Mantener mapa de nodos como herramienta de inspección, no única manera de navegar. Ofrecer lista, grid, mapa y matriz de apariciones sincronizados. La línea temporal del prototipo conserva su función de continuidad y recibe ese nombre; la timeline de montaje es otra vista con tiempo, pistas, cortes y fuente/record.

Al modificar una ficha: «Cambiar uniforme v3→v4 afecta a 18 imágenes, 12 vídeos y corte12; 3 tomas están aprobadas. Coste estimado pendiente de proveedor. ¿Crear variante de producción o aplicar al corte siguiente?». La pregunta es una interacción de producto propuesta, no una solicitud de permiso en este informe. Un aprobado histórico permanece accesible.

Continuidad original: diseñador de mundo y cast con varias direcciones, no upload obligatorio de una persona real. Continuidad factual: separar fuente documental y reconstrucción, mostrar elementos inventados y decisiones editoriales. Looks se asignan al tiempo de historia, con opción de flashback y variantes por edad/estado.

## 9. Premiere como destino profesional

La web prepara y revisa; el equipo mantiene Premiere para montaje y retoque. Un panel/conector futuro importa o actualiza cortes propuestos en una secuencia nueva, conserva una instantánea y explica pérdidas de intercambio. Reimportar no aplasta la secuencia del montador. La vuelta del NLE debe reconciliar IDs, selects, trims, speed changes y medios: los desacuerdos se muestran como diff editorial.

No confundir «exportar editable» con hornear todo en un MP4. Exportar secuencia, medias, proxies opcionales, stems, captions, grafismos, fuentes/licencias y manifiesto de efectos que no sobreviven. Ver investigación de formatos en [flujo maestro](02_flujo_maestro.md). No se afirma que exista todavía un plugin Cinetic.

## 10. Pruebas de usabilidad y operación propuestas

Probar con realizador, montador y productor reales: crear proyecto desde idea sin imágenes; importar guion técnico del caso actual; corregir una ficha y revisar impacto; generar cinco planos de un lote con dos fallos; seleccionar toma; comparar look en otro capítulo; compartir solo un corte con cliente; abrir/reeditar en Premiere y devolver cambios; entregar un máster sin assets obsoletos. Medir errores de contexto, tiempo de aprobación, duplicados, pérdida de cambios y coste inesperado.

No se han hecho sesiones de usuario ni recorrido autenticado de plataformas en esta investigación. Las vistas son propuestas trazables al prototipo y a referencias documentadas, no mockups validados.

## 11. Referencias primarias y aprendizajes

### Flow Production Tracking: trabajo, versiones y permisos

El flujo documentado separa subir una Version, revisión por supervisor, anotaciones sobre frames, devolución al artista y selección de versiones para cliente mediante playlists. Existen filtros de versiones no vistas. Este patrón permite una bandeja personal de revisión y evita confundir «terminó de generarse» con «lo vio y aprobó dirección». [The review workflow](https://help.autodesk.com/cloudhelp/ENU/SG-Supervisor-Artist/files/sa-review-approval/SG_Supervisor_Artist_sa_review_approval_sa_review_workflow_html.html).

Los permisos de Flow se configuran por roles, entidades, campos y capacidades. El rol Artist restringe edición de tareas y versiones según asignación/autoría; Admin tiene un ámbito distinto. **Cinetic debe diseñar sus propias reglas**, sin copiar literalmente la restricción de un rol por persona de este producto. [Permissions](https://help.autodesk.com/view/SGSUB/ENU/?contextId=AR_PERMISSIONS).

Para proveedores externos, Autodesk recomienda grupos específicos y comprobar lo que realmente pueden ver. Las notas también tienen reglas de visibilidad. La separación interno/cliente debe verificarse, no inferirse por dónde se escribió una respuesta. [Managing external work](https://help.autodesk.com/cloudhelp/ENU/SG-Tutorials/files/SG_Tutorials_tu_managing_external_html.html).

**Aplicación:** la home de Cinetic debería ofrecer «Mis planos», «Mis revisiones», «Mis bloqueos» y «Cambios que afectan a mi corte», con acceso directo al contexto. Un supervisor ve el conjunto asignado a su departamento; un cliente recibe solo revisiones seleccionadas. Los estados deben incluir responsable y siguiente acción.

### Autodesk Assistant: conversación acotada y verificable

El anuncio oficial del **18/11/2026** distingue asistencia para documentación de consultas a datos de Flow Production Tracking. Estas últimas están en Technology Preview, requieren activación del administrador y son **de solo lectura**, respetando permisos. Las capacidades de ejecutar acciones en Maya/3ds Max no deben atribuirse a Flow Production Tracking por compartir el nombre Assistant. [Anuncio oficial](https://blogs.autodesk.com/media-and-entertainment/2026/11/18/whats-new-in-ai-more-of-what-energizes-you-less-of-what-drains-you-with-autodesk-assistant-and-mcp-servers/).

La FAQ de Autodesk, fechada **05/11/2026**, advierte que las respuestas pueden ser incompletas, que no hay una comprobación independiente de todo resultado en preview y que las consultas guardadas pueden ser más rápidas que el chat. La extracción de esa página devolvió cuerpo vacío, pero su contenido completo fue recuperado en búsqueda; esta limitación queda registrada. [FAQ](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Autodesk-Assistant-in-Flow-Production-Tracking-Frequently-asked-questions.html).

**Aplicación:** diferenciar en Cinetic «ayuda de producto», «consultar producción» y «proponer cambios creativos». La respuesta «hay ocho planos pendientes» debe enlazar la selección y el filtro que la sustentan. No depender del texto libre como único tablero. Para mutaciones, propuesta visible con alcance, diferencias y coste antes de ejecución; la aprobación creativa sigue siendo humana.

### ftrack: comparación y autoridad de aprobación

ftrack Review publica notas precisas por frame, revisión sincronizada, comparación lateral o por transparencia y resúmenes PDF. Inspira una sala de revisión que conserva contexto y una devolución concreta al artista. Esto no demuestra bloqueo de edición de las fuentes ni continuidad entre capítulos. [ftrack Review](https://www.ftrack.com/en/review).

La ayuda **Using Status Permissions**, actualizada **19/09/2025**, documenta restricciones de transición según rol y workflow; muestra expresamente impedir a un artista poner una tarea en «Client approved». No basta con tener un campo de estado: la transición puede requerir autoridad específica. [Ayuda de permisos de estado](https://help.ftrack-studio.backlight.co/hc/en-us/articles/13129834140183-Using-Status-Permissions).

**Aplicación:** reglas distintas para proponer, enviar a revisión, solicitar retake, aprobar creativamente, aprobar técnicamente y autorizar entrega. Un operador puede generar sin poder aprobar su propio máster; un administrador técnico tampoco debería adquirir automáticamente autoridad editorial.

### Frame.io V4: comparar sin perder el objeto revisado

La guía **Versioning**, fechada **25/09/2026**, separa pilas de versiones de los guardados asociados a Mounted Storage. Las pilas organizan revisiones; los saves tienen autor/fecha y requieren Frame.io Drive. **No son conceptos intercambiables**. [Versioning](https://help.frame.io/en/articles/9101068-versioning-in-frame-io).

El **Comparison Viewer**, fechado **09/09/2026**, permite comparar dos activos, comentar el lado correcto y vincular zoom/reproducción. Overlay y diferencia de píxeles se describen para activos estáticos; overlay requiere dimensiones iguales. No atribuir automáticamente comparación de diferencias píxel a píxel a vídeo. [Comparison Viewer](https://help.frame.io/en/articles/9952618-comparison-viewer).

Los roles y permisos, actualizados **22/10/2026**, distinguen cuenta, workspace, proyecto y reviewer externo. La herencia de un permiso superior puede impedir reducir acceso en un nivel inferior; los proyectos restringidos introducen una excepción. [Roles y permisos](https://help.frame.io/en/articles/9875389-user-roles-and-permissions).

**Aplicación:** mostrar siempre nombre/versión de ambos lados y dónde se registrará la nota. Separar candidato creativo, revisión de medio, guardado de trabajo y publicación al cliente. Al invitar, mostrar «qué verá realmente»; incluir miniaturas, notas, referencias y descargas en la evaluación de acceso.

### Kitsu: biblioteca, desglose y revisión por departamento

Kitsu permite relacionar activos con planos y episodios, asignar en lote, copiar casting entre planos y editar desde una vista con navegación por episodio/secuencia/plano. No es una biblia narrativa automática, pero demuestra el valor operativo de una relación explícita entre biblioteca y apariciones. [Breakdown & Casting](https://kitsu.cg-wire.com/guides/production/breakdown-casting/).

Su flujo de revisión documenta envío WFA con preview, historial de revisiones, anotaciones, referencias a frames y comparación entre versiones/tipos de tarea. «My Checks» reúne revisiones de departamento y permite formar playlists o contact sheets; así combina revisión individual con trabajo por lotes. Su onion skin es de anotaciones, no una garantía de análisis automático de continuidad visual. [Reviews](https://kitsu.cg-wire.com/guides/review-publishing/review/).

Sus permisos distinguen Artist, Vendor, Supervisor, Production Manager, Studio Manager y Client; el proveedor se limita a tareas asignadas. La documentación diferencia comentarios de cliente y visibilidad según rol. [User Permission Roles](https://kitsu.cg-wire.com/guides/team-management/team-roles/).

Kitsu representa un montaje como entidad **Edit**, con tareas y revisiones independientes del plano. La página explica su creación y metadatos pero contiene TODO en actualización/borrado; no acredita edición multitrack ni roundtrip NLE. [Managing Edits](https://kitsu.cg-wire.com/guides/review-publishing/manage-edits/).

**Aplicación:** conservar ficha y looks como activos canónicos; añadir tareas de personaje/localización/voz y de corte completo. La aprobación de un plano no aprueba el montaje que lo utiliza. Las playlists de revisión se congelan como selección de revisiones exactas, sin actualizarse silenciosamente al llegar una nueva generación.

### Storyboarder y Blender Studio: planificar y ensamblar

Storyboarder publica dibujo rápido, reordenación, diálogo/acción, tipo de plano, timing, animatics y exportación a editores. La página tiene contenido antiguo y repetitivo; no se ha validado compatibilidad de su export con Premiere actual. Es referencia de interacción, no recomendación de dependencia sin prueba. [Storyboarder](https://wonderunit.com/storyboarder/).

Blender Studio describe casting de activos en Kitsu y construcción de archivos de plano mediante Shot Builder, con tareas y referencias editoriales. Los resultados de búsqueda recuperaron detalles oficiales; abrir dos páginas devolvió 402. El repositorio oficial sí identifica la colección de herramientas y su licencia GPL-3.0, pero la apertura también quedó limitada por 403. No se atribuye funcionalidad que no pudo contrastarse. [Blender Kitsu](https://studio.blender.org/tools/addons/blender_kitsu), [Building Shots](https://studio.blender.org/tools/user-guide/project_tools/usage-build-shot), [repositorio](https://projects.blender.org/studio/blender-studio-tools.git).

**Aplicación:** admitir layout sencillo, boceto, fotografía y frame generado con el mismo ID de board/plano. La calidad de previs debe elegirse por decisión: comprobar acción/eje/ritmo no requiere siempre imagen final. Mantener armado de plano reproducible a partir de activos aprobados, separado del motor generador.

## 12. Alternativas abiertas y licencias: alcance real

| Componente | Evidencia de apertura/licencia | Papel posible | Límite |
|---|---|---|---|
| Kitsu | Archivo LICENSE oficial: AGPL v3 | Gestión de activos, tareas y revisión | Evaluar condiciones de modificaciones y servicio en red antes de integrar o derivar producto |
| Blender Studio Tools | Repositorio oficial identifica GPL-3.0 | Referencia de pipeline, construcción de plano y vínculo con Kitsu | No es un backend genérico listo para Cinetic; inspeccionar licencia de cada componente |
| OpenRV | LICENSE: Apache 2.0, con excepciones de componentes | Reproducción/revisión profesional y posible integración | No sustituye gestor de aprobaciones ni almacenamiento; revisar terceros/build/distribución |
| Storyboarder | Sitio y repositorio declaran código abierto | Referencia de storyboard y animatic | Ruta LICENSE probada dio 404; no asignar licencia permisiva por ser público |

Fuentes: [Kitsu LICENSE](https://github.com/cgwire/kitsu/blob/main/LICENSE), [Blender Studio Tools](https://projects.blender.org/studio/blender-studio-tools.git), [OpenRV LICENSE](https://github.com/AcademySoftwareFoundation/OpenRV/blob/main/LICENSE), [OpenRV](https://github.com/AcademySoftwareFoundation/OpenRV), [Storyboarder repo](https://github.com/wonderunit/storyboarder). Son identificaciones documentales, no una revisión jurídica de una integración concreta. Comparar también coste de soporte, instalación, actualizaciones y operación, no solo precio de licencia.

## 13. Mejoras concretas respecto a las cuatro fases de la demo

| Base actual | Mejora propuesta | Resultado verificable |
|---|---|---|
| Ingesta con guion y referencias | Pantalla de punto de partida: idea, guion literario, técnico, storyboard o material | Crear proyecto sin imágenes ni guion técnico |
| Model sheets y looks | Biblia versionada con ámbito cliente/serie/capítulo y tiempo de historia | Distinguir uniforme de una época frente a otro sin reemplazar identidad |
| Prompts de imágenes/vídeos separados | Un inspector de plano con pestañas de intención, still, vídeo, audio, revisión | Seguir la relación entre still aprobado y vídeo derivado |
| Biblioteca por mapa de nodos | Grid/lista/matriz de apariciones y filtro por continuidad | Encontrar todos los planos que usan look v3 |
| Contadores de fases | Contadores con universo y unidad explícita | Separar planos, prompts, intentos, medios importados y aprobaciones |
| Operaciones individuales o masivas | Selección congelada y preflight de lote | Saber cuáles se enviarán y cuáles se omiten por bloqueo |
| Estados «válido/verificado/approved» | Estado operacional + aprobación de revisión exacta | Un resultado descargado no aparece aprobado |
| Dependencia de anfitrión local | Usuarios, sesión, edición concurrente y recuperación | Dos operadores no se pisan ni duplican ejecuciones |
| Entrega fuera de la demo | Corte/mezcla/QC/paquete como objetos revisables | Evidencia de qué versión llegó a Premiere y al máster |

## 14. Precisiones operativas que forman parte de la propuesta

Las siguientes reglas completan roles, alcance del chat, lotes y aprobaciones. Son requisitos de producto propuestos, no observaciones sobre código implementado:

1. **Concurrencia de edición:** debe cubrir dos personas editando la misma ficha/prompt/corte. Añadir presencia, revisión base, aviso de cambio remoto y resolución de conflictos; impedir guardado silencioso sobre una revisión nueva.
2. **Lock editorial frente a bloqueo técnico:** picture lock es una decisión creativa; reservar temporalmente un objeto para editarlo es otra operación. Presentar propietario, alcance, expiración y forma de recuperar un bloqueo abandonado.
3. **Aprobación multidimensional:** precisar si una toma requiere dirección, continuidad, derechos y QC, y quién tiene la última palabra cuando discrepan. Mostrar qué falta sin reducirlo a un único verde.
4. **Versión publicada y comentarios:** una nueva toma no debe mover comentarios anclados a frame/TC de una anterior. Mostrar notas heredadas solo como referencia, con origen visible y remapeo manual si el timing cambió.
5. **Identidad de una revisión:** separar autosave, borrador, candidato, toma elegida, revisión enviada y corte publicado; el nombre visible puede cambiar sin alterar la identidad histórica.
6. **Revisión en lote frente a aprobación en lote:** generar/reunir una playlist no aprueba cada resultado. Si se permite aprobación masiva, presentar lista exacta de revisiones y resumen de excepciones; conservar decisión por objeto.
7. **Trabajo personal y handoff:** añadir bandeja por usuario/departamento, destinatario y vencimiento; una nota resuelta puede convertirse en tarea con entregable y responsable.
8. **Sesión de revisión:** definir conductor, espectadores, control de reproducción y cierre con decisiones; separar chat efímero de notas persistentes sobre la revisión.
9. **Conflicto con Premiere:** concretar quién posee un corte, qué revisión es base del retorno, y cómo presentar edición paralela de montaje web/NLE sin sobrescribir trabajo. Una referencia MP4 de corte no equivale a timeline editable.
10. **Accesibilidad y teclado:** sumar navegación de cientos de planos por teclado, foco visible, texto además de color, estados legibles y reproducción con transcript/subtítulos; probar con operadores reales.
11. **Búsqueda comprobable:** respuestas del asistente enlazan filtros/listas, fecha y ámbito; permitir guardar consulta como vista y revisar resultados sin chat.
12. **Cambios parciales:** que actualizar voz no invalide imagen sin causa; que cambiar look señale sus apariciones y derivados exactos. La vista de impacto debe explicar el motivo y distinguir cambio técnico, narrativo y estético.

## 15. Política operativa propuesta de estados y concurrencia

```text
Tarea:       pendiente → en trabajo → enviada a revisión → retake / terminada
Ejecución:   en cola → ejecutando → descargando → disponible / fallo / incierta
Selección:   candidato → elegido para un uso concreto → sustituido
Aprobación:  por decidir → aprobada / rechazada / retirada, sobre revisión exacta
Vigencia:    actual / dependencias cambiadas / excepción aceptada
```

Estos ejes son independientes. Una ejecución puede estar disponible y rechazada creativamente; una toma aprobada puede quedar desactualizada para un corte nuevo manteniendo su aprobación histórica. La pantalla cotidiana los resume sin ocultar la razón del bloqueo.

**Modelo de interacción propuesto, no copiado de proveedores:** edición breve con control de versión; publicación y aprobación como operaciones atómicas sobre una revisión. Reservas exclusivas solo donde el conflicto sea costoso —por ejemplo, una sesión de conformado—, con caducidad y recuperación auditada. No mantener un proyecto entero bloqueado mientras un proveedor tarda minutos en generar. Cada lote consume una instantánea de entradas; si estas cambian durante el trabajo, el resultado vuelve marcado para revisión.

```mermaid
flowchart LR
  E[Editar borrador desde revisión conocida] --> D{¿Cambió la base?}
  D -- sí --> C[Comparar y resolver conflicto]
  C --> E
  D -- no --> P[Publicar nueva revisión]
  P --> R[Revisar con notas por frame y criterio]
  R --> A[Aprobación por rol y revisión]
  A --> U[Usar en corte concreto]
  U --> I[Cambio posterior: mostrar impacto]
```

## 16. Validación pendiente con el equipo

Probar escenas reales de trabajo, no solo una demostración feliz: dos usuarios cambian el mismo look; una persona aprueba mientras llega otro candidato; se pierde conexión al publicar; se modifica el guion durante un lote; un cliente comenta un corte antiguo; se retoca Premiere mientras se exporta otro corte; un proveedor solo ve sus planos. Medir pérdida de cambios, tiempo para localizar contexto, errores de versión, aprobaciones ambiguas y gasto duplicado.

Ninguna fuente examinada permite certificar el comportamiento concurrente o transaccional de terceros solo a partir de palabras como «colaboración». Las políticas anteriores son requisitos para Cinetic y deben validarse en diseño y, después, implementación.

## 17. Registro de fuentes y límites de consulta

Todas consultadas el **29/11/2026**; fecha de consulta no equivale a lanzamiento.

| Fuente primaria | Fecha visible | Comprobación / límite |
|---|---|---|
| Autodesk review workflow | Sin fecha visible | Página abierta con transcripción del flujo de versiones, notas y cliente |
| Autodesk Permissions | Sin fecha visible | Ayuda abierta; roles y permisos por campos/capacidades |
| Autodesk external work | Sin fecha visible | Contenido recuperado en búsqueda oficial; aislamiento de proveedor |
| Autodesk AI/MCP anuncio | 18/11/2026 | Página abierta; distinguir alcance de cada producto |
| Autodesk Assistant FAQ | 05/11/2026 | Texto recuperado en búsqueda; apertura sin líneas legibles |
| ftrack Review | Sin fecha visible | Página abierta; comparación y revisión sincronizada |
| ftrack Status Permissions | 19/09/2025 | Ayuda abierta; transición por rol/workflow |
| Frame.io Versioning | 25/09/2026 | Ayuda V4 abierta; stacks frente a saves |
| Frame.io Comparison Viewer | 09/09/2026 | Ayuda V4 abierta; límites estático/vídeo |
| Frame.io Roles | 22/10/2026 | Ayuda abierta; herencia y proyectos restringidos |
| Kitsu Reviews/Breakdown/Roles/Edits | Sin fecha visible | Ayuda abierta; Edits conserva apartados TODO |
| Kitsu LICENSE | Texto AGPL v3; fecha normativa 19/11/2007 | Archivo oficial abierto; no es fecha de lanzamiento Kitsu |
| Storyboarder sitio/repositorio | Sitio muestra copyright 2019; sin fecha actual fiable | Referencia de UX; LICENSE tentativa 404 y vigencia no ensayada |
| Blender Studio Kitsu/Building Shots | Sin fecha visible | Recuperado por búsqueda oficial; apertura 402 |
| Blender Studio Tools repo | Actividad visible hasta noviembre 2026 | Búsqueda oficial identifica GPL-3.0; apertura 403 |
| OpenRV repo/LICENSE | Sin fecha visible | Abiertos; Apache 2.0 con excepciones de componentes |

Las URLs aparecen junto a los hallazgos para facilitar comprobación. No se reutilizaron guías Legacy de Frame.io para inferir V4: se siguieron los enlaces a documentación actual. No se fijan precios ni se recomienda comprar una plataforma en este frente. El objetivo es definir patrones y requisitos de Cinetic.
