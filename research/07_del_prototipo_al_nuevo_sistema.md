# 07 — Del prototipo al nuevo sistema: decisiones y migración

Corte: 29/11/2026. Propuesta por etapas, sin código de aplicación. Se apoya en [estado actual](../docs/sistema-actual.md), [demo](../docs/cinetic-sistema-actual-analisis-video.md), [preguntas pendientes](../docs/preguntas-pendientes.md) y hallazgos de [02](02_flujo_maestro.md)–[06](06_benchmark_plataformas.md).

## 1. Qué conocemos y qué no

Confirmado por documentación del propietario: origen True Crime Factory, capítulos de unos25 min, entrada en guion técnico con imágenes, ejecución local y dependencia de Magnific; el montaje automático abre en Premiere. Confirmado por la demo: ingesta, biblioteca, rasgos/looks, prompts por plano, preparación de Spaces/flujos, importación y revisión, modelos visibles, avisos de datos antiguos y trabajos a medias. **No demostrado por el vídeo:** cómo se hace el montaje, qué formato se intercambia, arquitectura, persistencia, permisos o automatización completa de continuidad.

No cerrar decisiones de implementación suponiendo respuestas que el equipo no ha dado: stack, almacenamiento, ChatGPT, rol exacto de Claude Code, Captur41, conexión a Magnific, modelos por intento, coste/semillas, conflictos, estado «Approved», fotograma de salida, audio/QC y reutilización entre capítulos. La migración comienza con inventario y lectura del código cuando se aporte; el informe no los inventa.

## 2. Función por función

| Función/rasgo actual | Decisión | Justificación y resultado requerido |
|---|---|---|
| Plano→secuencia→capítulo | **Conservar** | Base de producción; añadir UUID, tiempos y relaciones sin perder nomenclatura visible |
| PDF y referencias numeradas | **Conservar** | Ruta valiosa para encargos completos; mantener originales, mapeos y validación revisable |
| Cotejo imagen PDF/archivo | **Conservar** | Detecta referencia incorrecta; registrar algoritmo/confianza y corrección humana, no solo porcentaje |
| Sinopsis, desglose y etiquetas | **Conservar** | Contexto compartido; añadir evidencia por fragmento, confidence y separación visible/mencionado |
| Fichas de personajes/lugares/atrezo/elementos | **Conservar** | Activo creativo central, independiente de cualquier proveedor |
| Rasgos fijos y looks | **Conservar** | Buen diseño actual; ampliar a tiempo narrativo, edad, objetos, estados y voz |
| Selección de imágenes base | **Conservar** | Identidad/estilo aprobados; nuevas fotos no borran fuente ni cambian canon silenciosamente |
| Avisos de rasgos e imágenes antiguas | **Rediseñar** | Convertir señales parciales en dependencias versionadas e impacto selectivo |
| Fichas sin secuencia/alias distintos | **Rediseñar** | Resolver aliases/fusiones con revisión y linaje; no inventar asociaciones por similitud |
| Prompts individuales y por lotes | **Conservar** | Dirección fina + escala; fijar inputs, coste y ámbito del lote |
| «Dirige la imagen / tu escena» | **Conservar** | Intención libre útil; compilar a especificación estructurada y mostrar diff |
| Controles de cámara/presets | **Rediseñar** | Contrato de intención separado de capacidades; no fingir cámara física exacta |
| Verificación descrito/no visible | **Conservar** | Evita forzar entidades fuera de campo; integrar evaluación contextual |
| Historial de prompts e imagen/vídeo | **Conservar** | Versiones inmutables, autores, dependencias y selects separados |
| Planos extra/BIS | **Rediseñar** | Separar plano adicional, toma alternativa y revisión; contar ámbitos correctamente |
| Biblioteca: nodos y apariciones | **Conservar** | Base de continuidad; añadir lista/grid, búsqueda y memoria por evento/capítulo |
| Línea temporal de apariciones | **Conservar** | No confundir con montaje; mantener como matriz de continuidad |
| Navegación de cuatro fases | **Rediseñar** | Incorporar desarrollo, storyboard/animatic, montaje, acabado, audio/QC/entrega sin perder acceso directo |
| Clasificación Entretenimiento/Ficción | **Sustituir** | Perfiles configurables con ADN de cliente y overrides por obra/secuencia |
| Guion técnico como única entrada | **Sustituir** | Rutas idea, guion literario, técnico y material real combinables |
| Parecido a personas reales como supuesto | **Sustituir** | Crear mundos/personajes/voces originales; ruta factual con garantías propias |
| Mac anfitrión como autoridad | **Sustituir** | Estado durable compartido, workers sustituibles y clientes de escritorio para NLE |
| Claude Code local como análisis visible | **Rediseñar** | Primero identificar implementación; interfaces de roles/LLM sustituibles con salidas validadas, privacidad y presupuesto |
| ChatGPT/Captur41 sin confirmar | **Rediseñar tras inventario** | No decidir sustitución de algo cuyo papel todavía se desconoce |
| Spaces por secuencia y flujos por plano | **Sustituir** | Secuencia, dependencias, trabajos y assets propios; grafo externo deja de ser autoridad |
| Generación por Magnific | **Sustituir** | Adaptadores API directos/agregadores/worker GPU; selección por capacidades y licencia |
| Reanudar trabajo incompleto | **Conservar** | Mejorar con request ID, reconciliación e idempotencia para evitar dobles costes |
| Importación de generaciones | **Rediseñar** | Descarga por job/asset IDs, checksum, versión de input y resultado tardío controlado |
| Montaje automático abierto en Premiere | **Conservar** | El equipo trabaja allí; documentar formato actual y validar fidelidad antes de cambiar exportador |
| Entrega XML + materiales | **Rediseñar** | Especificar xmeml/AAF/OTIO según ruta, manifests, handles y pérdidas; no «un XML» genérico |
| ADN de productora comercial | **Conservar** | Hacerlo tratamiento versionado con imagen, realización, montaje y sonido |
| Series y biblioteca reutilizable | **Añadir** | Ámbitos cliente/proyecto/serie/capítulo, permisos y canon fijado por revisión |
| Storyboard/animatic sin referencias | **Añadir** | Diseño original y bloqueo de timing barato antes de vídeos caros |
| Rodaje/archivo/híbrido | **Añadir** | Originales, proxies, metadatos, compositing, conform y procedencia |
| Audio integral | **Añadir** | Voz/actuación, doblaje/lipsync, música/SFX, DX/MX/FX, M&E y mezcla |
| Color/VFX/QC/máster | **Añadir** | Pipeline y profesionales, perfiles de destino y mediciones sobre archivo final |
| Multiusuario/aprobaciones/locks | **Añadir** | Roles, decisiones firmadas por versión, conflictos y compartición con cliente |
| Trazabilidad modelo/semilla/coste | **Añadir** | Registrar lo expuesto/no expuesto, todos los intentos, snapshots y manifest |
| Derechos/consentimiento | **Añadir** | Permisos por uso y proveedor, vencimiento y linaje hasta entrega |

Las palabras conservar/rediseñar no presuponen reutilización del código: una buena función puede requerir reimplementación después de revisar su calidad técnica.

## 3. Magnific: sustitución técnica pieza a pieza

La [investigación de plataformas](06_benchmark_plataformas.md) confirma que Magnific/Spaces abarca más que upscale. Migrar su papel como almacenamiento, lienzo, catálogo, ejecución y revisión; cambiar solo de modelo manteniendo allí el workflow no elimina la dependencia.

| Pieza actual | Pieza propia o abierta propuesta | Transición y verificación |
|---|---|---|
| Carpetas/proyecto/Spaces | IDs y jerarquía de producción en almacenamiento/control propios | Importar mapeos actuales, conservar nombres y enlace a procedencia |
| Canvas de nodos | DAG de tareas versionado + vista opcional de nodos | Priorizar producción por plano; usar ComfyUI como worker experimental, no como única base de aprobaciones |
| Texto conectado a generador | PromptSpec + compilador por endpoint | Comparar prompt realmente enviado y referencias efectivas |
| Catálogo opaco / modo Auto | Registro de capacidades/versiones/precios | Fijar motor o registrar modelo resuelto; ND visible si proveedor no lo devuelve |
| Modelo imagen | Dos rutas API elegibles + candidato abierto licenciado | Benchmark con fichas/looks y stills aprobados; no asumir igualdad estética |
| Modelo I2V | Adaptadores con inicio/final/referencias/audio según soporte | Replicar una secuencia con clips originales descargados y nuevos candidatos |
| Procesamiento masivo | Cola durable, cuotas, reservas de coste y reconciliación | Simular caída del worker y timeout; no emitir generación nueva hasta conocer job anterior |
| Historial/descarga | Asset store, hashes y manifiestos | Descargar históricos y probar restauración sin cuenta del servicio |
| Selección/review | Inspector de plano con versiones y aprobaciones | Conservar selects existentes; comparación y firma por revisión |
| Upscaling creativo/preciso | Etapa derivada opcional por tarea | Medir logos/texto, detalle inventado, flicker y tiempo/coste; no aplicar a todos por defecto |
| Cadena primer/último frame | Dependencias explícitas y anclas canónicas | Encadenar solo donde la puesta en escena lo requiere; reanclar continuidad larga |
| Vídeo con audio nativo | Audio provisional o sincronía específica + departamento sonoro propio | No asumir que hay stems editables; preservar toma aprobada de voz |
| Plugin a Premiere | Exportador/conector propio, formatos y medios portables | Apertura y edición real; plugin externo puede ser puente, no autoridad editorial |
| Cuenta y créditos | Presupuesto/cost ledger propio y conciliación con facturas | Registrar intentos cobrados, monedas, cuota y descuentos sin doble imputación |

[ComfyUI documenta](https://docs.comfy.org/development/comfyui-server/comms_routes) cola, history y WebSocket. Es una base útil para trabajos con recetas y GPU, pero la API de una instancia no resuelve por sí sola tenencia, derechos, aprobación, recuperación durable o planificación de series. Su incorporación es opcional y aislada con recetas/checkpoints/custom nodes fijados.

## 4. Orden de migración con puertas de salida

| Etapa | Alcance y entregables de diseño | Puerta para pasar / riesgo que reduce |
|---|---|---|
| 0 — Evidencia y contrato | Recibir código/config, formatos, proyecto pequeño y capítulo real; resolver preguntas P1–P14; copia restaurable y export de metadatos disponibles | Reconstruir un proyecto actual sin perder medios; conocer ruta Premiere y almacenamiento. No reconstruir a ciegas |
| 1 — Identidad y patrimonio | IDs propios, inventario y migración de guion/fichas/looks/medios/selecciones, derechos y snapshots | Reabrir/consultar históricos sin canvas externo; contadores claros; no alterar trabajos activos |
| 2 — Motor operativo | Estado compartido, auth por proyecto, trabajos, presupuesto, retries/reconciliación, storage y observabilidad | Caída/reanudación y dos editores sin pérdidas; misma operación no duplica cobro inadvertido |
| 3 — Primer motor desacoplado | Elegir tarea imagen o I2V de bajo riesgo, segundo proveedor y ruta de fallback explícita | Misma intención/referencias abre en ambos; rendimiento y descarte medidos; Magnific puente se puede apagar para esa tarea |
| 4 — Montaje Premiere | Paquete editable, XML/UXP/OTIO según validación, selects/handles/IDs y retorno como rama | Pruebas básicas, tasas, relink y edición humana pasan; secuencias existentes nunca sobrescritas |
| 5 — Creación y preproducción | Idea/guion sin referencias, mundos y cast originales, perfiles, storyboard/animatic | Piloto promo y escena vertical con aprobación de diseño/timing y continuidad |
| 6 — Serie y colaboración | Biblia compartida, tiempo de historia, invalidación selectiva, roles y compare | Dos capítulos comparten personaje/voz sin cambiar el primero; conflictos y cambios trazables |
| 7 — Audio e híbrido | Pipeline de voz/diálogo, lipsync, música legalmente elegible, stems, compositing y conform | Escena dialogada, toma real+IA y paquete de audio editable con revisión especializada |
| 8 — Broadcast y entrega | Perfil contractual SDR primero; color, mezcla, QC, master/package y archivo | Máster final cumple spec del cliente y editable reabre; HDR/IMF se habilitan solo con piloto propio |

Las etapas pueden solaparse cuando hay evidencia y equipo; el orden no es un calendario ni una estimación de esfuerzo. Para un objetivo de valor temprano, el primer recorrido vertical es **guion técnico actual → biblioteca importada → imágenes/vídeos por dos motores → revisión → Premiere editable**, conservando el equipo de postproducción para acabado. Después se amplía a creación original y ciclo completo. No es necesario resolver cine, series, publicidad, HDR e IMF en el primer hito, pero el modelo de datos no debe impedirlos.

## 5. Pilotos por negocio y criterios de adopción

1. **True crime actual:** tomar una secuencia representativa y después el episodio de25 min; conservar intención/identidad/vestuario y comparar horas de operador, descartes y coste del segundo útil contra el proceso actual.
2. **Creación original:** promo/teaser de formato sin fotos de personas reales; demostrar que puede inventar y fijar estética sin depender del parecido factual.
3. **Vertical short drama:** dos capítulos 9:16 con diálogo, hooks, cliffhanger y retorno de personajes/espacio; medir puesta en escena, subtítulos y continuidad, sin imponer una duración universal no documentada.
4. **Híbrido institucional/publicidad:** producto/logo real exacto, placa real, extensión/insertos IA y grafismos compuestos; aprobar marca, matching y derechos.
5. **Entrega profesional:** secuencia editable y paquete completo en Premiere, reabrir en otra estación, mezcla/QC y fichero final; un render bueno aislado no cierra el piloto.

Adopción: acuerdo del realizador y montador de que los seleccionados cumplen; ausencia de pérdidas o errores críticos; soporte a los permisos/destinos requeridos; mejora medible en coste o tiempo total y capacidad de cambiar motor. Definir baseline con el equipo antes de prometer ahorro porcentual. Si una ruta falla, conservar fallback manual y registrar límites, no ocultar fallos con automatización adicional.

## 6. Cinco decisiones de arquitectura prioritarias

1. **Canon, datos y assets propios:** plano estable y biblioteca versionada con rasgos/looks, tiempo narrativo y provenance; ninguna plataforma externa será la única copia.
2. **Orquestación durable y proveedor intercambiable:** creatividad por roles, ejecución por jobs con contratos de capacidades, reconciliación, presupuesto y trazabilidad completa de intentos.
3. **Continuidad y aprobaciones con dependencias:** snapshots, permisos y versiones inmutables; calcular impacto, no gastar ni sobrescribir históricos al editar una ficha.
4. **Premiere como destino y rama editorial humana:** modelo neutral de timeline, intercambio probado y conector desktop cuando proceda; no generar `.prproj` por ingeniería inversa como base.
5. **Audio, color, derechos y QC desde el diseño:** departamentos y perfiles de entrega versionados, no un filtro posterior para llamar broadcast a cualquier clip4K.

Tecnologías concretas de backend/frontend/cola/almacenamiento quedan pendientes de revisar el código y cargas; no convertir candidatos como PostgreSQL, Temporal, OTIO o ComfyUI en compromisos de implementación ya tomados.
