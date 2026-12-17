# 03 — Modelo de datos, memoria e invalidación

Corte de investigación: 29/11/2026. Estado: propuesta de diseño; no representa el esquema del código actual. Base: [prototipo](../docs/sistema-actual.md), [demo](../docs/cinetic-sistema-actual-analisis-video.md), [preguntas pendientes](../docs/preguntas-pendientes.md). Los esquemas de este documento son conceptuales; no se implementa la aplicación.

## 1. Decisión central: estructura audiovisual propia y versiones inmutables

El identificador estable del plano no será su nombre de archivo, su posición en una lista ni el ID de un nodo del proveedor. Conservar `P_013` como código legible, con UUID interno, aliases de importación y numeración editorial independiente. Un plano puede cambiar de secuencia, generar varias tomas o producir varias versiones sin perder su identidad. Un plano BIS es un plano nuevo con relación `derived_from_shot`, no una nueva versión confundida con el original.

Separar **obra narrativa** —qué sucede—, **plan de realización** —cómo se representa—, **material audiovisual** —qué archivo existe— y **estado operativo** —quién trabaja/aprueba y qué ejecución está pendiente—. La [Ontology for Media Creation de MovieLabs](https://movielabs.com/ontology-for-media-creation/) propone Participants, Tasks, Assets y Contexts para interoperar; Cinetic debe mapear esos conceptos sin intentar copiar toda una ontología en su primera versión. Consulta 29/11/2026; la página introductoria aún refiere OMC 2.6 de diciembre de 2024, por lo que no se toma como prueba de la última versión de todo el estándar.

Toda entidad editable tiene identidad estable y revisiones inmutables. Una revisión nueva no modifica los inputs de una generación ni un montaje ya aprobados. Los punteros «actual», «seleccionada» o «válida» son elecciones explícitas, auditadas y separadas de los archivos.

## 2. Jerarquía y entidades mínimas

| Entidad | Campos y propósito | Relaciones e invariantes |
|---|---|---|
| Organización/tenant | Nombre, políticas de datos, región, usuarios | Límite de seguridad y facturación; una productora no ve otra |
| Cliente/productora | Identidad, marcas, requisitos de entrega | Pertenece al tenant; no equivale automáticamente a usuario |
| ADN/tratamiento | Lenguaje, luz, cámara, paleta, montaje, grafismos, sonido, prohibiciones, referencias | Revisiones aprobadas; autor y vigencia; heredado mediante snapshot |
| Perfil de realización | Género, formato, duración objetivo, aspect ratio, ritmo, tono, reglas de cobertura, audio y QC | Hereda ADN con overrides trazables, no clasificación binaria |
| Proyecto/obra | Brief, objetivos, punto de partida, audiencia, idiomas, presupuesto y políticas | Puede ser pieza única o contener serie |
| Serie/temporada | Biblia, arco, reglas del mundo, reparto y calendario narrativo | Capítulos comparten versiones fijadas, no referencias flotantes |
| Capítulo/pieza | Guion, duraciones, perfiles de entrega, timeline | Contiene secuencias; pieza única usa la misma estructura sin temporada obligatoria |
| Secuencia narrativa | Unidad de acción y continuidad, localización, tiempo diegético, beats | No confundir escena de guion con escena/Space de proveedor |
| Escena de guion | Encabezado, interior/exterior, día/noche, acción, diálogo | Puede originar varias secuencias de realización; conservar mapeo N:M |
| Beat/evento | Acción/estado narrativo, causa y consecuencia, evento real o ficcional | Tiempo de historia separado del orden de montaje |
| Plano | ID, código, propósito narrativo, encuadre, sujeto, acción, cámara, timing, continuidad | Pertenece al corte/plan; puede proceder de rodaje, IA o composición |
| Toma/candidato | Interpretación alternativa de un plano, origen, duración útil, handles | Varias tomas por plano; una puede seleccionarse para un montaje |
| Revisión | Entidad, versión, autor, timestamp, diff, hash de contenido | Inmutable; no reutilizar número al deshacer |
| Documento/fuente | Archivo/texto original, hash, páginas y fragmentos, idioma | Cada extracción conserva puntero a página/imagen/texto; confianza y revisión |
| Ficha de biblioteca | Tipo personaje/localización/atrezo/elemento/estilo/voz, identidad, rasgos fijos | Nombres y aliases; orígenes y derechos; relaciones de continuidad |
| Look/estado | Ropa, pelo, maquillaje, daños, suciedad; estado físico de lugar/objeto | Asignación explícita a plano y tiempo diegético, no inferida solo de Sxx |
| Ancla de referencia | Frente, perfil, trasera, escala, turnaround, iluminación neutra, planta/layout | Asset aprobado; qué atributos fija y cuáles no fija |
| Aparición | Entidad, plano, look, visible/mencionada/fuera de campo, zona y rol | Una mención no obliga a dibujar la entidad en el plano |
| Estado del mundo | Lugar, posiciones, topología, iluminación, evento y tiempo narrativo | Checkpoints aprobados, recuperables para flashbacks y retornos |
| Asset | URI propia, checksum, tipo, procedencia, creación, licencia, restricciones | Original inmutable y derivados enlazados; no depender de URLs que expiran |
| Metadatos técnicos | Dimensiones, fps racional, duration/timebase, códec, bitrate, audio, color real/declarado | Metadatos medidos separados de lo pedido en prompt |
| Prompt/especificación | Intención estructurada, referencias, texto compilado, negative, versión de plantilla | Compilado por adaptador; conservar el texto exacto realmente enviado |
| Modelo/capacidad | Proveedor, ID, snapshot, endpoint, región, capabilities y límites, precio observado | Versionar catálogo y condiciones; `unknown` no es `false` |
| Generación/job | Request ID, inputs fijados, parámetros, seed solicitada/devuelta, presupuesto, estado | Un intento es distinto de un job lógico y de una toma seleccionada |
| Intento/facturación | Envío, retries, respuesta, consumo, moneda, impuestos, descuentos, coste final | Registrar intentos fallidos/cobrados; reconciliar antes de reenviar |
| Audio cue | Línea/voz, música, ambiente, SFX, fuente, idioma, emoción, in/out | Asset separado por stem y versiones; voz con ficha y autorización |
| Timeline/editorial | Tracks, clips, source ranges, transitions, markers, speed, snapshots | Tiempo racional sin redondeo flotante; original vs proxy vs master |
| Instancia de clip | AssetRevision, sourceIn/Out, timelineIn/Out, track, gain, effect intent | Varias instancias del mismo asset; no editar destructivamente el original |
| Tarea/ejecución | Responsable, dependencias, vencimiento, cola, SLA, reserva de coste | Creatividad por agentes; transiciones y validación por workflow |
| Aprobación/nota | Objeto y revisión exactos, rol, persona, decisión, fecha, frame/rango, motivo | Aprobación creativa, legal y técnica independientes |
| Consentimiento/licencia | Titular, facultades, territorio, duración, finalidad, restricción, evidencia | Sujeto real, voz, música, marca, stock y modelos; expiración y revocación |
| Entrega/manifiesto | Destino, spec versionada, assets, QC, aprobaciones y checksum | Paquete reproducible; entrega emitida no se reescribe al cambiar algo |

## 3. Esquema de relaciones

```mermaid
erDiagram
  CLIENTE ||--o{ ADN_REVISION : define
  ADN_REVISION ||--o{ PERFIL_REVISION : inspira
  PROYECTO ||--o{ CAPITULO : contiene
  SERIE ||--o{ CAPITULO : organiza
  CAPITULO ||--o{ SECUENCIA : contiene
  SECUENCIA ||--o{ PLANO : planifica
  PLANO ||--o{ TOMA : ofrece
  PLANO ||--o{ APARICION : requiere
  FICHA_REVISION ||--o{ APARICION : identifica
  LOOK_REVISION ||--o{ APARICION : caracteriza
  PLANO ||--o{ PROMPT_REVISION : describe
  PROMPT_REVISION ||--o{ GENERACION : origina
  MODELO_SNAPSHOT ||--o{ GENERACION : ejecuta
  GENERACION ||--o{ ASSET_REVISION : produce
  TIMELINE_REVISION ||--o{ CLIP : ordena
  ASSET_REVISION ||--o{ CLIP : abastece
  ASSET_REVISION ||--o{ APROBACION : recibe
  ENTREGA ||--o{ MANIFIESTO : fija
```

El diagrama no muestra todas las relaciones N:M; la tabla es la especificación conceptual principal. Las dependencias de invalidación referencian revisiones, no solo IDs de entidad.

## 4. Biblioteca: rasgos fijos, looks y evidencia

Conservar la separación del prototipo, ampliando el ámbito a cliente, proyecto, serie y capítulo. No compartir automáticamente fotografías, voces o LoRAs de un cliente con otro. Un elemento reutilizable necesita una concesión de uso explícita y un vínculo de linaje; compartir no debe copiar permisos indiscriminadamente.

Para creación original: propuesta textual de personaje/mundo → exploración visual divergente → selección del director → hoja canónica frontal/perfil/trasera, escala y expresiones → looks y pruebas de iluminación → prueba de identidad en tres planos difíciles → aprobación. No se necesita una persona real inicial. Para localizaciones: planta/topología, orientación, entradas/salidas, ejes, objetos clave y vistas ancla. Para productos/logos: el asset exacto aprobado puede requerir composición tradicional, en vez de pedir al modelo que reinvente tipografía o geometría.

El sistema mantiene **hechos narrativos aprobados**, **observaciones visuales verificadas** y **propuestas del agente** en espacios diferentes. Un error generado —otra puerta, otro uniforme o una cicatriz accidental— no actualiza por sí solo la ficha canónica. El enfoque [ATAS](https://arxiv.org/abs/2610.20571) (14/10/2026, preprint) separa memoria de escena y memoria de evento, y admite observaciones tras revisión y comprobaciones. Se adopta ese criterio como inspiración, no como una implementación ya validada en Cinetic.

La continuidad debe tener tiempo diegético. En un flashback, el personaje puede volver al look de un evento anterior aunque el plano esté más tarde en la timeline. Añadir `event_id`, `story_time`, `location_revision` y `look_assignment_revision` a cada shot specification. La última imagen del montaje no es necesariamente la referencia correcta del siguiente plano.

## 5. Grafo de dependencias e invalidación en cascada

Cada producto derivado registra: revisiones consumidas, campos realmente usados, parámetros de cálculo, compilador/adaptador y hash de entradas. Guardar edges tipados: `narrative`, `identity`, `look`, `location`, `timing`, `audio_sync`, `color`, `rights`, `technical_delivery`. Así se distingue un cambio de comentario de un cambio de cara o de duración.

Estados independientes: **histórico reproducible**, **actual respecto a dependencias**, **aprobado**, **seleccionado**, **entregado**. Un asset puede seguir aprobado para el corte anterior pero estar obsoleto respecto al nuevo guion. No borrar el aprobado; bloquear su publicación como actual salvo excepción trazada.

| Cambio | Impacto que revisar | Qué no invalidar automáticamente |
|---|---|---|
| Corrección ortográfica de nota privada | Nota/búsqueda | Imagen, vídeo o máster |
| Nombre/alias de personaje sin cambio de identidad | Etiquetas y textos visibles si afectados | Embeddings e imagen solo por renombrar |
| Rasgo fijo, rostro o model sheet canónico | Prompts y candidatos que consumieron ese atributo; vídeos derivados; clips seleccionados y entregas propuestas | Otros personajes; entregas históricas ya emitidas |
| Look en evento/secuencia | Apariciones con esa asignación; imágenes/vídeos y continuidad vecina | Planos de otro evento o encuadre donde el atributo no se ve, tras revisión |
| Layout de localización | Planos del espacio, retornos y ejes; referencia geométrica | Otra localización independiente |
| Dirección de movimiento/cámara | Prompt de vídeo y clip resultante | Still si encuadre y composición siguen válidos |
| Imagen válida de un plano | Vídeo, lip-sync sobre ese vídeo, VFX, color y corte que lo usa | Otras tomas no dependientes; audio musical sin timing afectado |
| Diálogo/voz/duración | Voz, alineación, lip-sync, subtítulos y montaje; música/SFX si cambia timing | Fondo de imagen si no existe dependencia narrativa |
| Orden o trim de montaje | Timeline, conform, sincronía de cues y mediciones de mezcla/máster | Archivo generado fuente, salvo que se pidan handles inexistentes |
| Transformación de color | Derivados de color y QC/máster | Diseño del personaje o guion |
| Perfil de entrega | Transcodes y pruebas técnicas afectadas | Generación fuente si cumple el nuevo requerimiento |
| Caducidad/revocación de derecho | Bloqueo de nuevas generaciones/publicaciones y revisión de paquetes afectados | No decidir automáticamente borrados legales de archivo sin política aplicable |
| Cambio de endpoint/modelo | Nuevas ejecuciones y comparativas | Históricos producidos con el anterior; quedan asociados a su snapshot |

Algoritmo conceptual: publicar revisión → calcular edges afectados → marcar `needs_review` u `outdated` → mostrar diff, alcance y presupuesto → la persona decide regenerar, conservar mediante excepción o ramificar → ejecutar solo dependencias necesarias → revisar → seleccionar → actualizar snapshot de corte. No lanzar automáticamente cientos de generaciones cobradas al editar una ficha.

Para un job que termina después de un cambio, comparar su input fingerprint con la rama actual. Conservar el resultado en la rama/revisión de origen y marcarlo como no actual. Nunca sustituir una imagen seleccionada con una respuesta tardía de un trabajo antiguo. Evitar ciclos: la recuperación de memoria puede consultar versiones anteriores, pero la derivación entre revisiones publicadas forma un DAG.

## 6. Contrato de generación independiente del proveedor

Separar especificación creativa —sujetos, acción, composición, cámara, look, sonido, duración— de las posibilidades del endpoint. Un adaptador declara `supports_image_ref`, `max_refs`, `first_frame`, `last_frame`, `video_edit`, `audio`, `seed`, `duration_set`, `aspect_ratios`, `resolution_native`, `resolution_upscaled`, `cancel`, `idempotency`, `webhook` y retención. Cada campo es `supported / unsupported / unknown` con versión y fuente.

Una prestación no soportada produce error o degradación visible. Ejemplo: si un plano exige primer y último fotograma, no enviarlo a un endpoint que solo acepta uno fingiendo equivalencia. Semilla no expuesta se registra como `not_exposed`, no como una semilla inventada. Reproducibilidad significa conservar receta e inputs; no garantiza salida bit a bit idéntica en APIs cerradas o hardware distinto.

Conservar especificación estructurada, plantilla de prompt, texto enviado, modelo solicitado, modelo realmente informado, request ID, datos de respuesta, timestamps, región, coste y outputs descargados con hash. No guardar claves secretas dentro del manifiesto.

## 7. Colaboración y ejecución durable

Propuesta: base transaccional compartida + almacenamiento propio de objetos + motor de trabajos durable + workers locales/cloud. PostgreSQL con control por tenant es candidato; su [Row-Level Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), consulta 29/11/2026, restringe acceso por fila pero tiene excepciones para superusuarios/owners: no sustituye el diseño y las pruebas de permisos. La tecnología concreta se decide tras conocer el código actual.

Edición con control optimista de revisión; si dos personas editan v8 no puede ganar silenciosamente la última escritura. Fusión de cambios no solapados y comparación asistida; para aprobaciones y selección de toma, transacción/compare-and-swap. Lease temporal para operaciones exclusivas; su caducidad no concede permiso para sobrescribir una versión congelada. Los servicios mantienen estado fuera del Mac del editor.

[Temporal](https://docs.temporal.io/workflows) documenta replay del historial para reanudar workflows; las [Activities](https://docs.temporal.io/activity-definition) pueden reintentarse y necesitan idempotencia. Consecuencia de diseño: persistir request ID antes de perder el contacto con un proveedor, reconciliar el estado y tratar la ejecución con resultado desconocido como `reconciling`, no reenviarla a ciegas. Un workflow durable no garantiza por sí solo un único cobro en un endpoint externo.

Estados operativos sugeridos: `draft → ready → queued → submitting → running → reconciling/downloading → completed → technical_check → human_review → approved/rejected`; además `failed`, `cancel_requested`, `cancelled`, `outdated`. «Completado» no equivale a «aprobado» ni a «actual». Medir colas, latencia, tasa de descarte, gasto por segundo aceptado y fallos por adaptador.

## 8. Memoria para agentes y modelos de identidad

El almacén canónico y el grafo de dependencias son la autoridad. Índices vectoriales, resúmenes y context windows son vistas derivadas para recuperar información, no la única copia de una biblia. Cada retrieval devuelve IDs/versiones/fuentes y ámbito autorizado. Mantener memoria narrativa, identidad, espacio, eventos, sonido y decisiones editoriales; no introducir todo el capítulo en cada prompt ni confiar en que un chat largo lo recuerde todo.

Técnicas candidatas: referencias múltiples/editing para iteración rápida; LoRA para identidad/estilo persistentes cuando compense curar dataset y entrenamiento; IP-Adapter para condicionamiento visual en familias compatibles; controles de pose/depth/layout para geometría. No son portables universalmente entre modelos. El [IP-Adapter original](https://github.com/tencent-ailab/IP-Adapter) y [StoryDiffusion](https://arxiv.org/abs/2405.01434) son antecedentes de 2023–2024, no prueba de que sigan siendo la mejor opción en 2026. La ficha [IP-Adapter-FaceID](https://huggingface.co/h94/IP-Adapter-FaceID) marca uso no comercial; revisar todas las dependencias/pesos antes de adoptarlo en una productora. No equiparar licencia del código a licencia de pesos, datos o rostros.

## 9. Criterios de aceptación del diseño de datos

- Reconstruir una toma y sus referencias a partir del manifiesto aunque cierre el proveedor.
- Abrir un capítulo antiguo con las fichas y looks que realmente consumió.
- Cambiar un look y obtener una lista explicable de planos afectados sin regenerar los demás.
- Dejar intacto el montaje de Premiere aprobado mientras se explora otra rama.
- Distinguir 237 planos fuente, gráficas, extras, tomas y resultados; cada contador declara su universo.
- Detectar assets sin derechos vigentes, inputs ausentes o endpoints retirados antes de gastar.
- Separar proxies de review y medios fuente: sustituir un proxy no cambia identidad narrativa ni rompe relink.
- Exportar un paquete completo sin datos de otros tenants ni claves del proveedor.

Pendiente sobre el sistema actual: stack, persistencia, usos de ChatGPT/Claude Code, relación Captur41/Magnific, mecanismos de sincronización/aprobación, modelos por plano, coste/semilla, formato de Premiere y reutilización de bibliotecas; ver [preguntas originales](../docs/preguntas-pendientes.md). Este esquema no rellena esas incógnitas.

## 10. Técnicas: qué aportan y dónde fallan

| Técnica | Evidencia primaria | Aplicación propuesta en Cinetic | Limitación que probar |
|---|---|---|---|
| Referencias múltiples + edición condicionada | BFL documenta FLUX.2 con referencias múltiples; su página distingue hasta 8 por API y 10 en Playground, aunque el titular dice 10. [Documentación BFL](https://docs.bfl.ai/flux_2/flux2_image_editing). | Primera vía para fijar personaje, look, objeto y lugar sin entrenar; mapear cada referencia a una función explícita. | Mezcla de identidades/ropa, copia de pose o fondo, límites diferentes según endpoint. No asumir que un collage equivale a entradas separadas. |
| Edición con pesos desplegables | La ficha Qwen-Image-Edit-2511 declara mejoras de consistencia, mitigación de deriva y licencia Apache 2.0. Son afirmaciones del autor, no resultados de Cinetic. [Ficha oficial](https://huggingface.co/Qwen/Qwen-Image-Edit-2511). | Candidato a comparación local/cloud controlada; alternativa a que todas las referencias dependan de una API cerrada. | Identidad con varias personas, vistas difíciles, memoria/latencia y cambios involuntarios de geometría. Revisar además dependencias y modelo exacto. |
| Edición multimodal por API | Google identifica actualmente Nano Banana 2.1, Pro y otras variantes; la opción Lite no está optimizada para referencias múltiples ni edición secuencial. [Documentación oficial](https://aistudio.google.com/docs/image-generation). | Adaptador para imágenes canónicas y edición con referencias cuando los contratos/privacidad sean adecuados. | No trasladar prestaciones de Pro/2.1 a Lite ni confundir el texto «nano banana 2» de la demo con un ID técnico confirmado. |
| LoRA / fine-tuning de sujeto | DreamBooth demuestra personalización a partir de pocas imágenes; LoRA reduce pesos entrenables, según Diffusers. [DreamBooth, 25/08/2022; revisión 15/03/2023](https://arxiv.org/abs/2208.12242), [Diffusers LoRA](https://huggingface.co/docs/diffusers/training/lora). | Evaluar cuando un reparto/estilo se reutiliza suficientemente y el descarte con referencias justifica curar dataset y mantener versiones. | Sobreajuste a ropa/fondo, identidad que cambia con pose, mezcla entre sujetos, coste de entrenamiento y compatibilidad limitada con familia/base. |
| IP-Adapter original | Adaptador de imagen compatible con texto; el repositorio original tiene Apache 2.0. [Tencent IP-Adapter](https://github.com/tencent-ailab/IP-Adapter). | Candidato para familias compatibles, combinable con controles espaciales; no es una abstracción universal para cualquier modelo. | Condiciona apariencia, no garantiza identidad exacta ni continuidad narrativa; comprobar pesos, encoder y modelo base concretos. |
| Pose/depth/layout | ControlNet documenta condiciones como bordes, profundidad y pose. [Repositorio original](https://github.com/lllyasviel/ControlNet). | Fijar bloqueo de actores, cámara y composición donde el texto sea insuficiente. | Un esqueleto no fija vestuario/rostro; un mapa de profundidad no conserva por sí solo la topología del decorado ni los detalles ocultos. |

**Interpretación:** la continuidad necesita combinar identidad, estado narrativo y geometría. Ninguna de estas técnicas reemplaza la biblia ni el control humano. No hay evidencia aquí para declarar un ganador absoluto en noviembre de 2026: son candidatos a un ensayo con planos propios.

### Licencias: tres nombres que no deben confundirse

- **IP-Adapter original:** el repositorio publica Apache 2.0; verificar licencia del checkpoint, encoder y base que efectivamente se desplieguen. Esto no equivale a autorizar automáticamente sus variantes FaceID.
- **IP-Adapter-FaceID:** su propia ficha restringe los modelos a investigación/no comercial por la dependencia de pesos InsightFace. No proponerlo como solución comercial disponible sin resolver esa autorización. [Ficha y sección Non-commercial use](https://huggingface.co/h94/IP-Adapter-FaceID).
- **InstantID:** el código es Apache, pero el README limita sus checkpoints a investigación y los modelos faciales InsightFace a investigación no comercial. [README oficial](https://github.com/instantX-research/InstantID). El repositorio de [InsightFace](https://github.com/deepinsight/insightface) separa código MIT de datos/pesos restringidos y ofrece contacto para licencias comerciales. Resolver InsightFace por separado no elimina automáticamente la restricción de checkpoints InstantID.

Propuesta operativa: cada receta de identidad lleva inventario de código, pesos, datos, encoder, derechos de referencias y contrato de servicio. La comprobación aplica también a reconocimiento facial usado solo para medir similitud. El consentimiento del personaje real y la licencia del modelo son requisitos diferentes.


## 11. Pruebas y criterios de aceptación propuestos

Ensayo inicial pequeño pero exigente: 3 personajes originales, 2 localizaciones, 2 objetos; 24 planos en 3 escenas con regreso al lugar, dos looks, plano conjunto, contracampo, movimiento, oclusión y flashback. Comparar referencias múltiples, fine-tune y referencias + controles con el mismo brief y un presupuesto fijado. No comparar solo la mejor imagen seleccionada de cada técnica: contar todos los intentos, correcciones, tiempo y coste hasta aceptación. Esta muestra evalúa continuidad; no demuestra escalabilidad a 25 minutos.

Criterios propuestos para el piloto, a acordar con realización:

1. **Cero errores críticos en planos seleccionados:** cambio de identidad, sujeto intercambiado, objeto narrativo equivocado, puerta/eje incompatible con la acción, look temporal incorrecto. Descartar o reparar antes de aprobar; no ocultar fallos en una media.
2. Revisión humana independiente de identidad, look, espacio, acción y estilo con escala 1–5; objetivo inicial ≥4 en cada dimensión aplicable. Registrar desacuerdos y motivo de excepción.
3. Evaluar inicio/medio/final y frames alrededor de oclusiones/giros; para aprobar, visualizar todo el clip a velocidad normal y revisar detalles. Una foto inicial correcta no aprueba el vídeo.
4. Comparar plano aislado, pares adyacentes y montaje de escenas. El espectador debe reconocer personajes y geografía sin explicación añadida. Similitud de embeddings puede alertar, pero no aprobar por sí sola; calibrar con ejemplos propios y licencia adecuada.
5. Ninguna generación consume una referencia revocada o de otro cliente. Cada seleccionado permite recuperar ficha/look/layout y revisiones realmente usados.
6. Cambiar un look de flashback afecta solo sus apariciones/dependientes; volver a abrir el corte anterior reproduce sus decisiones y medios. Ninguna edición dispara gastos masivos sin revisar el alcance.

Medir tasa de aceptación inicial, candidatos por plano aceptado, coste y minutos humanos por segundo útil, errores críticos por categoría, deriva tras N encadenados y recuperación después de reanclar. Repetir poses difíciles y cambiar iluminación; evitar que la consistencia se obtenga inmovilizando al personaje.

## 12. Casos límite de invalidación que debe cubrir el diseño

| Cambio o situación | Comportamiento propuesto |
|---|---|
| Renombrar un alias | Conservar identidad; actualizar textos y resolver ambigüedades, sin regenerar por defecto. |
| Fusionar dos fichas que resultan ser la misma persona | Previsualizar unión de apariciones/looks y resolver conflictos; no combinar automáticamente dos rostros ni perder revisiones históricas. |
| Descubrir que una ficha mezclaba gemelos/personajes | Separar identidad y revisar todos los planos dependientes; la similitud facial no autoriza fusionarlos. |
| Nueva cicatriz permanente desde un evento | Actualizar estados posteriores en tiempo de historia; preservar flashbacks anteriores. |
| Cambiar prenda no visible en primer plano | Marcar dependencia potencial; revisión puede conservar ese asset si documenta ausencia del atributo. |
| Objeto cambia de mano/propietario o se destruye | Revisar estado final e inicial de planos conectados, también capítulos posteriores; distinguir copia/réplica del mismo objeto. |
| Cámara cruza eje intencionadamente | Excepción creativa trazada; no corregir automáticamente una decisión aprobada. |
| Sustituir una imagen canónica con mismo nombre de archivo | Detectar hash/revisión; conservar original; mostrar derivados afectados. |
| Job antiguo termina tras cambiar ficha | Guardar en rama de origen y marcar no actual; no sustituir la toma elegida. |
| Cambio global de ADN | Proponer rama para nuevas piezas, evaluar adopción por proyecto; no invalidar masters entregados retroactivamente. |
| Permiso de referencia o voz caduca | Bloquear usos nuevos y señalar entregas afectadas para decisión; no borrar automáticamente históricos sin política. |
| Capítulo recortado/reordenado en Premiere | Mantener tiempo diegético y estados canónicos; el nuevo orden editorial no reescribe el pasado de la historia. |

La salida de cada impacto debe explicar causa, revisiones, planos, entregas propuestas y coste estimado de reparación. «Desactualizado», «rechazado» y «histórico entregado» son estados distintos. La lista anterior desarrolla escenarios de prueba; no prescribe una implementación ni rellena las preguntas técnicas pendientes del prototipo.
