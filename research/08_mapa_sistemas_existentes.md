# 08 — Mapa de sistemas existentes y ajuste a Cinetic

Fecha de corte: 29/11/2026. Investigación pública y lectura estática de código; sin cuentas, instalaciones, llamadas de pago, generación ni pruebas de importación. Fuentes consultadas en esta fecha salvo fecha explícita. Documentación oficial acredita una capacidad descrita; código acredita implementación observada; marketing y resultados de autor no acreditan pruebas nuestras. No se han modificado los informes 01–07. Higgsfield y Magnific permanecen en [06](06_benchmark_plataformas.md); el estado actual y migración en [07](07_del_prototipo_al_nuevo_sistema.md).

## Resultado y corrección del mapa inicial

**Sí existen sistemas muy parecidos.** Los tres más próximos por razones diferentes son OpenMontage (planificación agéntica, material aportado, propuestas, presupuesto y checkpoints), invideo Agent + Editor (producción y edición agéntica) y Flova (plan, referencias, generación, revisión y timeline). Katalist, LTX Studio y FinalBit también cubren una parte importante. Kitsu/Zou merece evaluación como base parcial de seguimiento, además de referente UX.

No se ha acreditado en un único sistema la combinación completa de permisos de cada uso/transformación, reglas y recursos propios de cada proyecto, previsión conjunta de dinero/horas/tokens/rodaje, aprobación de cliente por versión y dependencia, operación durable con dos usuarios en servidor propio, Premiere editable y QC broadcast. Esto es una laguna de evidencia y ajuste, no una demostración de exclusividad comercial.

Correcciones: Katalist y Flova sí documentan XML hacia Premiere; invideo anuncia proyectos editables. Exportación no equivale a ida/vuelta sin pérdidas. LTX Studio, Desktop y pesos son tres capas distintas. Desktop tiene código XML real, con límites. AI Movie Studio 2 tiene XML parcial que omite audio. Una afiliación de autores a Eyeline no demuestra uso productivo en Netflix. Pesos accesibles no implican licencia comercial universal: HunyuanVideo 1.5 excluye España de su autorización pública examinada. No usar la lista inicial como especificación verificada.

La recomendación detallada está en [11 — Construir o reutilizar](11_construir_o_reutilizar.md), los patrones en [09](09_patrones_a_copiar.md) y los agentes en [10](10_agentes_investigacion.md). Son propuestas; prevalecen las [decisiones aprobadas](../docs/decisiones-y-trabajo-vigente.md) y el [paquete de producto](../docs/definicion-producto/README.md).

## Criterios y matriz comparativa

C=ciclo, K=control creativo, L=continuidad entre capítulos, I=independencia de proveedor, P=Premiere, A=audio, B=broadcast, O=colaboración/aprobaciones, T=trazabilidad, F=flexibilidad de género/entrada, M=madurez.

0=fuera del alcance o exclusión explícita en la superficie examinada; 1=parcial/experimental; 2=capacidad significativa documentada; 3=cobertura fuerte en su ámbito. ND=no determinado, nunca cero por defecto. Las cifras son juicio de ajuste, no medición de calidad. B=1 reconoce formatos/controles, no QC; I=1 puede ser multimodelo dentro de una plataforma cerrada. L=2 reconoce biblioteca/contexto o gestión episódica, sin demostrar una serie generada completa. P=2 puede ser integración o exportación, según ficha. No sumar filas ni comparar un modelo con una aplicación como si fuesen sustitutos.

### Plataformas de producción, edición y seguimiento

| Sistema | C | K | L | I | P | A | B | O | T | F | M |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| LTX Studio | 2 | 2 | 2 | 1 | ND | 2 | 1 | 2 | 1 | 3 | 2 |
| Google Flow | 2 | 2 | 1 | 0 | ND | 1 | 1 | 1 | 1 | 3 | 2 |
| Katalist | 2 | 2 | 1 | 1 | 2 | 2 | ND | 2 | 1 | 2 | 2 |
| invideo Agent + Editor | 2 | 3 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | 3 | 2 |
| Flova 1.5 | 2 | 3 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | 3 | 2 |
| Runway | 1 | 3 | 1 | 1 | ND | 2 | 1 | 2 | 2 | 2 | 3 |
| Luma App/Agents | 2 | 3 | 1 | 1 | ND | 2 | 1 | 1 | 2 | 3 | 2 |
| Premiere + Firefly | 2 | 3 | 1 | 1 | 3 | 3 | 2 | 3 | 1 | 3 | 3 |
| Firefly Boards/Timeline | 2 | 2 | 1 | 1 | 2 | 2 | 1 | 2 | 1 | 3 | 2 |
| Artlist UXP | 1 | 2 | 1 | 1 | 2 | 2 | 1 | ND | 1 | 2 | 2 |
| Filmustage | 1 | 2 | 1 | 1 | ND | ND | ND | 2 | 1 | 2 | 3 |
| FinalBit | 2 | 2 | 2 | 1 | ND | 1 | ND | 2 | 1 | 3 | 3 |
| Boords | 1 | 3 | 1 | 1 | 2 | 1 | ND | 3 | 1 | 2 | 3 |
| Kitsu/Zou | 1 | 3 | 2 | 3 | ND | ND | ND | 3 | 1 | 2 | 3 |
| Frame.io | 1 | 3 | 1 | 1 | 2 | 1 | ND | 3 | 1 | 2 | 3 |

### Bases, ejecutores y modelos (no equivalentes entre sí)

| Sistema | Ciclo | Control | Continuidad series | Independencia | Premiere | Audio | Broadcast | Colaboración/aprobación | Trazabilidad | Género/entrada | Madurez |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| OpenMontage | 2 | 2 | 1 | 3 | 0 | 2 | 1 | 1 | 2 | 3 | 2 |
| AI Movie Studio 2 | 2 | 2 | 1 | 3 | 1 | 2 | 0 | 0 | 2 | 2 | 1 |
| ComfyUI (motor) | 1 | 2 | 1 | 3 | 0 | 1 | 0 | 0 | 2 | 2 | 3 |
| LTX-2.5 (modelo/pipelines) | 1 | 2 | 1 | 2 | 0 | 1 | 0 | 0 | 2 | 2 | 2 |
| Wan2.2 (modelo/pipelines) | 1 | 2 | 1 | 3 | 0 | 0 | 0 | 0 | 2 | 2 | 2 |
| HunyuanVideo 1.5 (modelo) | 1 | 2 | 1 | 1 | 0 | ND | 0 | 0 | 2 | 2 | 2 |
| OpenX Flow | 2 | 1 | 1 | 2 | 0 | 1 | 0 | 0 | 1 | 2 | 1 |
| VideoClaw — HITsz-TMG | 2 | 2 | 1 | 2 | ND | 1 | ND | 1 | 1 | 2 | 1 |
| VideoClaw — MindDock | 1 | 1 | ND | 2 | ND | 1 | ND | ND | 1 | 2 | 1 |
| FrameWork — arkdutt | 1 | 2 | ND | 1 | 0 | 0 | 0 | ND | 1 | 2 | 1 |

| LTX Desktop | 1 | 2 | 1 | 1 | 1 | 1 | ND | 1 | 1 | 2 | 1 |

Hunyuan queda excluido como candidato local en España bajo la licencia examinada, independientemente de su puntuación. Confianza mayor para OpenMontage, AI Movie Studio y Desktop por lectura de código; menor para proyectos experimentales con pocas revisiones. Ninguno se ha ejecutado.

### Investigación (madurez de transferencia, no de publicación científica)

| Sistema | C | K | L | I | P | A | B | O | T | F | M |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| MovieAgent | 1 | 1 | 1 | 1 | ND | 1 | ND | ND | 1 | 1 | 1 |
| MAViS | 2 | 1 | 1 | 2 | ND | 2 | ND | ND | 1 | 2 | 1 |
| OmniAgent | 2 | 1 | 1 | 1 | ND | 1 | ND | ND | 1 | 2 | 1 |
| ScriptAgent | 1 | 2 | 1 | 2 | ND | 1 | ND | ND | 1 | 1 | 1 |
| DreamFactory | 1 | 1 | 1 | 1 | ND | ND | ND | ND | 1 | 1 | 0 |
| FilmAgent | 1 | 2 | 1 | 1 | ND | 1 | ND | ND | 1 | 1 | 1 |
| MM-StoryAgent | 1 | 1 | 1 | 2 | ND | 2 | ND | ND | 1 | 1 | 1 |

Madurez 0 de DreamFactory significa ejecutabilidad actual no verificada, no falta de valor científico. ND evita convertir silencio del paper sobre Premiere/QC/roles en prueba de inexistencia. Fichas y evidencias a continuación.

## A1. LTX Studio

- Qué/estado/fecha: suite web cerrada activa para cine, publicidad y equipos. ltx.studio redirige a ltx.io/studio. Blog Elements del 28/10/2025; documentación consultada el 29/11/2026.
- Flujo e interfaz: guion, concepto, imagen o vídeo → escenas/storyboard → controles y generación → timeline → diseño sonoro. Gen Space permite explorar; Elements organiza referencias; storyboard y timeline estructuran la producción. Es descripción oficial, sin recorrido probado. [Producto](https://ltx.io/studio).
- Continuidad: Elements admite personajes, objetos, logos, fuentes, estilos y otros. Se pueden generar o subir imágenes, nombrarlas, guardarlas desde Gen Space y reutilizarlas entre escenas/proyectos mediante referencias @. Esto no garantiza identidad en cada toma ni continuidad temporal de una serie. [Elements, 28/10/2025](https://ltx.io/blog/getting-started-with-elements).
- Modelos/API: distinguir Studio cerrado, modelo LTX-2.5 con pesos y API, y Desktop. El fabricante fecha LTX-2.5 el 11/08/2026 y describe generación audiovisual y multiplano. Licencia propia, no Apache: anuncia uso gratuito bajo 10 M USD de ingresos empresariales y licencia comercial por encima. Los pesos abiertos no abren el Studio. [Información oficial de octubre de 2026](https://ltx.io/llm-info).
- Audio: Sound Design y audio-to-video anunciados; el modelo genera sonido sincronizado. Biblioteca de voces con permisos y mezcla broadcast: no verificadas.
- Montaje/Premiere: timeline confirmado. CineD describe XML del Studio el 16/01/2026; no se localizó guía primaria equivalente. Por rigor, Premiere queda ND, con pista secundaria. No trasladar funciones de Desktop al Studio. [Contraste secundario](https://www.cined.com/ltx-studio-takes-its-next-big-step-editing/).
- Calidad/QC: la API LTX-2.5 tiene matriz por variante, resolución, fps y duración: Fast llega a 20 s en ciertos modos 720p/1080p; 4K y Pro suelen limitarse a 6–10 s. HDR depende de la ruta/adaptador. No afirmar «20 s, 4K y HDR en todos los modos». QC final no acreditado. [Matriz API](https://docs.ltx.io/models/ltx-2-5), [compatibilidad HDR](https://docs.ltx.io/open-source-model/reference/workflow-asset-compatibility/).
- Colaboración/traza/negocio: Elements compartidos y trabajo de equipo anunciados. No se acreditan aprobación formal por versión, cascada ni registro completo de semilla y coste del Studio. API del modelo no significa API de proyectos Studio. Suscripción y contexto propios generan dependencia.
- Veredicto: copiar Elements tipados, referencias @ y paso storyboard/timeline; mejorar con versiones, rasgos fijos/looks y permisos propios. Integrar el motor mediante adaptador; Studio no es una base abierta.

## A2. Google Flow

- Qué/estado/fecha: estudio creativo Google activo, más amplio que el Scenebuilder original de 2025. Consulta del 29/11/2026; funciones según plan, región y dispositivo.
- Flujo/interfaz: proyectos con agente; creación y edición mediante Ingredients, Frames y extensión; secuencias en Scenebuilder. La página actual añade herramientas creadas en lenguaje natural, Characters y Avatars. Una guía antigua no describe necesariamente todo el producto. [Producto](https://labs.google/fx/tools/flow).
- Continuidad: ingredientes reutilizables y fotogramas guardados como referencia, inicio o final. El historial permite conservar una versión antes de añadirla a Scenebuilder. Biblioteca episódica con looks y versiones: no probada. [Guía operativa](https://support.google.com/labs/answer/16935718?co=GENIE.Platform%3DDesktop&hl=en-OM).
- Modelos/API: Gemini Omni, Nano Banana y Veo 3.1 dentro del ecosistema Google. Independencia 0 por dependencia explícita del proveedor. Las APIs de Veo/Gemini no acreditan una API del proyecto Flow ni de sus decisiones.
- Audio: Veo anuncia audio nativo. Sonido dentro de clips no equivale a stems, biblioteca de voces o mezcla larga. Flow Music debe tratarse separadamente.
- Montaje/Premiere: Scenebuilder ordena, recorta, previsualiza y descarga escenas. XML/OTIO y roundtrip a NLE: ND, sin afirmar imposibilidad universal.
- Calidad/QC: créditos distinguen generación y escalado a 1080p/4K según plan. No equiparar 4K escalado con origen 4K o conformidad broadcast. Una petición puede generar varios vídeos y facturarse por cada generación. [Consumos](https://support.google.com/flow/answer/16526234?co=GENIE.Platform%3DDesktop&hl=en).
- Colaboración/traza/negocio: herramientas compartibles, historial y consumos parciales documentados. Aprobación formal del cliente, semilla y coste por plano exportable: no verificados. Cuenta, planes y créditos propios generan dependencia.
- Veredicto: copiar fotograma → ingrediente y conservación de versiones; mejorar estados y precisión de costes/calidad. Integrar eventualmente APIs Google, conservando en Cinetic el registro canónico.

## A3. Katalist

- Qué/estado/fecha: plataforma cerrada activa de guion/storyboard/vídeo. Guía Premiere del 16/07/2025; audio del 05/10/2026; precios consultados el 29/11/2026.
- Flujo/interfaz: asistente de guion → storyboard con personajes/estilo → generación → cambio a Timeline → audio → exportación. Límites por proyecto, personaje y fotograma según plan. [Planes/capacidades](https://www.katalist.ai/katalist-pricing).
- Continuidad/modelos/API: personajes personalizados y estilos; catálogo comercial incluye Runway, Veo, Kling, Pixverse, Wan, Sora y LTX. No prueba que todos sigan disponibles; comprobar especialmente Sora. API anunciada en Enterprise, sin contrato público inspeccionado que permita atribuirle todas las funciones de proyecto.
- Audio: TTS o carga MP3/WAV desde Timeline. La guía actual dice que la creación inicial ya no añade automáticamente audio del guion. Lip-sync anunciado por planes; sonido completo no probado. [Ayuda de audio](https://help.katalist.ai/en/articles/12743528-how-can-i-add-and-customize-a-voiceover-in-katalistai).
- Montaje/Premiere: guía oficial confirma ZIP con XML y medios, con planos en secuencia al importar en Premiere. No identifica dialecto XML ni fidelidad de transiciones, retimes, stems o handles. No es .prproj ni acredita ida/vuelta. FCP figura en Enterprise sin guía equivalente localizada. [Exportación Premiere](https://help.katalist.ai/en/articles/11785146-how-to-export-a-katalist-project-for-adobe-premiere-pro).
- Calidad/colaboración/traza: colaboración en tiempo real y dos asientos anunciados en Unlimited; ZIP/PPT y 200+ frames. Resolución contractual, QC, aprobación granular y coste/semilla por plano: no verificados.
- Negocio: suscripción y créditos. La página mezcla variantes mensuales/anuales; no fijar cotización solo con texto indexado. Exportar timeline/medios reduce dependencia editorial, pero no exporta necesariamente personajes y contexto.
- Veredicto: copiar storyboard → timeline y paquete XML/medios; mejorar manifiesto, IDs e informe de pérdidas. Comparar en piloto, sin considerarlo base de servidor propio.

## A4. invideo Agent + Editor

- Qué/estado/fecha: servicio activo. FAQ Agent One del 09/09/2026 y exportación del 05/10/2026. Distinguir agente productor y NLE agéntico de las funciones antiguas de plantillas.
- Flujo: idea/tratamiento/guion → desglose, personajes y storyboard → planos → montaje/revisión. La FAQ documenta contexto persistente y selección de modelo por plano. [Agente](https://invideo.io/faq/what-is-invideo-agent-one-and-what-makes-it-stand-out-as/).
- Interfaz/control/continuidad: dirección conversacional y Context como biblia; distintos niveles para pedir permiso. El fabricante promete continuidad entre sesiones y más de 200 modelos. Las afirmaciones sobre identidad del plano 1 al 40 o 920 tareas son casos comerciales, no benchmarks nuestros. No se acredita biblioteca multicliente aislada con versiones y dependencias. [Filmmaking](https://invideo.io/make/ai-filmmaking/).
- Audio/montaje: Editor anuncia pistas, mezcla, limpieza, multicam, color, keyframes y curvas Bézier. Salida H.264 MP4, audio WAV/AAC/Opus y proyectos editables Premiere/FCP/Resolve; para Resolve menciona OTIO. La FAQ pide revisar efectos y ajustes al pasar de editor. No inferir dialecto exacto de Premiere ni roundtrip completo. [Editor](https://invideo.io/make/agentic-video-editor/), [exportación](https://invideo.io/faq/can-i-export-my-finished-edit-or-continue-working-in-another-editor-after-using-agentic-extend/).
- Calidad/QC: color, mezcla y formatos útiles; QC normativo, loudness y máster broadcast no acreditados.
- Colaboración/traza: edición y revisión simultáneas; enlace con comentarios por fotograma; trabajos que siguen con pestaña cerrada. El sitio enumera historial reproducible de acciones manuales/agente. [Historial/editor](https://invideo.io/editor/).
- Automatización: Codex, Claude Code y otros mediante CLI/MCP; stock y biblioteca, timeline, checkpoints, ramas y revisión. Por tanto, «agente de programación como director» tampoco es exclusivo de OpenMontage. [Integración de agentes](https://invideo.io/agents/).
- Negocio: edición manual anunciada gratis y agentes/generación por créditos. Datos y trabajos en cloud. Exportación completa de prompts, semillas y costes, o instalación propia: no verificadas.
- Veredicto: uno de los más parecidos. Copiar dirección/manual, memoria compartida, checkpoints y revisión conectada. Probar Premiere; no atribuirle planificación económica, derechos y autoridad del cliente sin evidencia adicional.

## A5. Flova 1.5

- Qué/estado/fecha: agente activo; catálogo revisado el 26/11/2026 y colaboración añadida el 18/11/2026. Consulta del 29/11/2026. Flova y FLORA son productos distintos.
- Flujo/interfaz: idea/guion/medios → guion/storyboard propuesto → confirmación para tareas complejas → generación/montaje → cambios localizados → exportación. Las tareas simples pueden ejecutarse directamente: una instrucción conversacional no prueba un bloqueo determinista de producción. Chat, lista, canvas, editor y Docs; referencias @ y Skills reutilizables. [Introducción](https://www.flova.ai/en/docs/introduction/understanding-flova/).
- Continuidad/modelos/API: familias de imagen, vídeo y audio con referencias y lip-sync; selección manual o por agente. El catálogo distingue proyectos nuevos/antiguos y advierte revisar parámetros al cambiar modelo. No acredita igualdad entre catálogo de interfaz y API ni reproducción por semilla. [Modelos, 26/11/2026](https://www.flova.ai/en/docs/features/generation/models/).
- Audio: voces, música, lip-sync y audio nativo según modelo; edición y exportación. Mezcla QC y permisos contractuales de voces por proyecto: no acreditados.
- Montaje/Premiere: Editing Project genera ZIP con carpeta CapCut, PremierePro.xml, medios y SRT cuando procede; en macOS añade FinalCutPro.fcpxml. No .prproj. Exporta la revisión actual y no actualiza archivos tras cambios posteriores. Project Files omite conversaciones y prompts no ejecutados: no es copia restaurable del proyecto. [Exportación](https://flova.tv/en/docs/features/editing/export/).
- Calidad/QC: resolución/duración dependen del modelo. El borrador Seedance 2.5 permite explorar y recalcula el coste al abrir conversión a final. No asumir 4K o QC en todas las rutas. [Borrador/final](https://www.flova.ai/en/docs/features/generation/sample-mode/).
- Colaboración/traza: permisos para ver/editar, comparación de versiones y resolución de conflictos; CLI/MCP para agentes; avisos de créditos/pasos bloqueados, ajustes preservados al regenerar y alertas de consumo LLM. [Changelog](https://www.flova.ai/en/docs/changelog/).
- Negocio: suscripción/créditos; precios detallados por modelo dentro del perfil, no verificados sin cuenta. ZIP interoperable no contiene todo el contexto. Despliegue propio de la plataforma: no verificado.
- Veredicto: copiar aprobación previa, Docs/chat/canvas, Skills y borrador/final. Mejorar exportación completa, gobernanza, permisos por transformación y decisiones versionadas.

## A6. Runway app + Dev Workflows

- Qué/estado/fecha: plataforma comercial profesional activa y API documentada. Guía de endpoints Workflows de octubre de 2026; catálogo actualizado en noviembre.
- Flujo/interfaz: grafo de entrada → LLM/prompts → modelos de medios → utilidades → salidas. Nodos que pueden probarse visualmente y publicación como endpoint privado versionado. Utilidades para extraer fotogramas, concatenar clips, añadir audio o procesar JSON. No constituye por sí solo un planificador de horas y rodaje. [Workflows](https://docs.dev.runwayml.com/workflows/).
- Control/continuidad: References, imagen/vídeo y transformación Aleph. Nodos 3D .GLB renderizan siete ángulos, pero sus workflows no son publicables actualmente como API/apps. Biblioteca canónica episódica: no verificada. [Guía operativa](https://help.runwayml.com/hc/en-us/articles/45763528999699-Introduction-to-Workflows).
- Modelos/API/audio: catálogo real de varios proveedores: Runway, Aleph, Seedance, Veo, Kling y otros; ElevenLabs para voz/SFX/música y Seed Audio. Usar contratos de endpoint, sin trasladar nombres de interfaz automáticamente. [Catálogo API](https://docs.dev.runwayml.com/guides/models/).
- Montaje/Premiere: concatenar clips o añadir audio no acredita NLE editable. XML/OTIO para proyecto Premiere: ND.
- Calidad/QC: depende del modelo y endpoint. Aleph transforma metraje; HDR/escaladores no acreditan QC ni aceptación broadcast.
- Colaboración: workflows compartidos en workspace y, para Enterprise, por proyecto. Los destinatarios requieren cuenta Runway. Aprobación del cliente por versión/cascada: no acreditada.
- Trazabilidad: ID distinto por publicación, errores por nodo y coste. Semilla según modelo; Gen-4 Image admite fija/aleatoria. Para decisiones condicionales entre pasos, la documentación pide orquestación externa. [Semillas](https://help.runwayml.com/hc/en-us/articles/37053594806419-Creating-with-Gen-4-Image).
- Negocio/veredicto: multimodelo bajo API/grafo, créditos y cuenta propios; no es un estándar portable. Integrar como adaptador o subpipeline versionado. Copiar contratos por capacidad y diagnóstico por nodo; conservar decisión y persistencia en Cinetic.

## A7. Luma App/Agents + Ray3.2

- Qué/estado/fecha: App/Agents actuales; referencia del 19/11/2026 y migración de Boards/Canvas documentada en octubre. Ray3.2 es de junio de 2026. La documentación Ray2 sigue indexada: no usarla como contrato actual.
- Flujo: concepto/material → planificación, generación y refinamiento de alternativas → edición en proyecto. Contexto compartido entre formatos/equipos anunciado, sin prueba de producción completa. [Referencia actual](https://lumalabs.ai/llm-info).
- Interfaz: Boards con Canvas infinito para originales y resultados; clic derecho o barra para crear imagen/vídeo/audio; modelo elegido manualmente o por agente. La ayuda advierte que el agente puede no escoger el más barato. [Tutorial](https://luma-ai.support.site/article/part-1-set-up-your-workspace), [migración](https://luma-ai.support.site/article/moving-from-dream-machine-to-luma-agents-boards-and-the-canvas).
- Continuidad/modelos: referencias/keyframes y edición Ray; la App agrega Luma y terceros, como Seedance y MiniMax; audio ElevenLabs/Seed Audio. Corregir descripción antigua de proveedor exclusivamente monomodelo. Biblioteca canónica de looks/episodios: no acreditada. [Selección de modelos, 15/10/2026](https://luma-ai.support.site/article/which-model-should-i-use).
- API/traza: docs.agents.lumalabs.ai; generación asíncrona con ID, file_id/generation_id, identificador de usuario para consumo y retención gestionada como complemento. El contrato inspeccionado enumera uni-1/uni-1-max/ray-3.2: no atribuirle todo el catálogo de terceros de la App. [Contrato](https://docs.agents.lumalabs.ai/api/python/resources/generations/methods/create/).
- Audio/montaje: audio y edición anunciados. Edit Threads antiguo agrupa versiones de resolución/audio por asset. No se encontró XML/OTIO para Premiere ni mezcla broadcast. [Edit Threads](https://lumalabs.ai/learning-hub/how-to-use-edit-threads).
- Calidad: página comercial Ray3.2 anuncia 1080p, V2V hasta 20 s, 16 keyframes y HDR/EXR de 16 bits. El contrato inspeccionado restringe origen V2V a 18 s y documenta hasta 64 anclajes de edición. Hay diferencias entre superficies: validar endpoint, modelo y plan; no imponer una cifra universal. [API comercial](https://lumalabs.ai/api).
- Colaboración/negocio: contexto Team/Enterprise anunciado; aprobación formal por versión no verificada. Suscripción App y créditos API separados; sin pesos abiertos de Ray acreditados. HDR para VFX no implica QC o NLE.
- Veredicto: copiar originales/derivados, ramas de variantes, borrador y retención explícita. Integrar Ray mediante adaptador y probar archivos HDR; evitar diseñar contra la API antigua.


## B. Edición profesional con generación integrada

### Adobe Premiere Pro + Firefly

- **Qué es, estado y fecha:** NLE profesional con generación y asistente; documentación de Generative Media Tool actualizada 10/11/2026 y FAQ del asistente 18/11/2026. La disponibilidad en Zoopa depende de versión/cuenta y no se ha probado.
- **Flujo:** material propio y montaje → selección de rango/referencias → generación → clip editable → edición y exportación. El asistente también organiza medios y prepara cortes; no demuestra planificación global por permisos, estilo y coste.
- **Interfaz:** timeline y panel conversacional. Rangos del montaje delimitan acciones y referencias. **Continuidad:** contexto editorial y referencias; biblia persistente entre capítulos/clientes no acreditada.
- **Modelos/API:** Adobe y socios admitidos, catálogo administrable; no se admite conectar un modelo propio al AI Assistant. UXP permite integración de herramientas de edición, sin implicar API para toda función generativa de la interfaz.
- **Audio:** la herramienta documenta SFX, música y ambientes; la factibilidad de voz de proyecto/ElevenLabs requiere integración separada. **Montaje/exportación:** nativo Premiere; no hace falta recrear un NLE web para el acabado. Intercambio externo sigue contrato y pruebas de [02](02_flujo_maestro.md).
- **Calidad/límites:** capacidades de exportación profesionales no certifican un resultado IA. QC final, derechos y perfil de entrega siguen siendo necesarios. **Colaboración/aprobación:** el ecosistema ofrece Productions/Team Projects/Frame.io; conversaciones compartidas entre equipo no disponibles en FAQ. Permiso del asistente para actuar no equivale a aprobación creativa del cliente.
- **Trazabilidad/negocio:** FAQ describe herramientas/modelos usados y crédito consumido; exportación de chats aún exploratoria. Suscripción y créditos Adobe, ejecución parcialmente cloud. No independencia de proveedor completa.
- **Veredicto:** integrar acabado y acceso al montaje; copiar contexto explícito y acciones revisables; evitar usar la conversación como registro único de producción o depender de una futura API.

Fuentes: [Generative Media Tool](https://helpx.adobe.com/premiere/desktop/edit-projects/edit-with-generative-ai/generative-media-tool-overview.html), [FAQ AI Assistant](https://helpx.adobe.com/premiere/desktop/premiere-ai-assistant/assistant-faq.html), [UXP changelog](https://developer.adobe.com/premiere-pro/uxp/changelog/). El changelog ya incluye27.0, UXP9.4 y cambios incompatibles: fijar la versión real del estudio, no presuponer26.x por documentos anteriores. La [nota MAX](https://news.adobe.com/news/downloads/pdfs/2026/11/creative-cloud-release-max-2026.pdf) sitúa Local MCP en beta privada a comienzos de2027; no tratar la demostración como acceso público actual.

### Firefly Boards y Timeline / Video Editor

- **Qué es/estado:** ideación y edición web generativa; Timeline identificado como beta por ayuda del10/11/2026. **Flujo/interfaz:** canvas de referencias/moodboard → generación/organización → timeline → transferencia a Premiere. No es el mismo producto que el modelo Firefly ni que Premiere.
- **Continuidad/modelos/API:** elementos/referencias y modelos propios/socios del catálogo; no acreditado canon versionado entre series ni equivalencia entre capacidades web y API. **Audio:** timeline admite medios sonoros, pero mezcla final/stems/QC requieren verificar el caso concreto.
- **Montaje/exportación:** dos rutas distintas: Boards envía assets a bins; Timeline envía una secuencia editable. **Calidad/límites:** transferencia documenta pérdidas en texto, fuentes, efectos, captions y transiciones; audio separado puede aparecer ausente. No prometer roundtrip sin pérdidas.
- **Colaboración/aprobación:** Boards sirve a ideación compartida; puertas contractuales de producción no verificadas. **Trazabilidad/negocio:** ecosistema Adobe/cloud/créditos; seed, costes por intento y export de historial completo no acreditados en estas rutas.
- **Veredicto:** copiar transición entre ideación, plan y montaje; integrar como ruta opcional; evitar confundir «abrir medios en Premiere» con exportar una secuencia o con sincronización de vuelta.

Fuentes: [Boards a Premiere,18/08/2026](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/import-media-from-firefly-boards.html), [Timeline a Premiere,10/11/2026](https://helpx.adobe.com/firefly/web/firefly-video-editor/finalize-and-export/send-videos-to-premiere-desktop.html), [Firefly a bins,18/08/2026](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/import-media-from-adobe-firefly.html).

### Artlist AI Toolkit para Premiere

- **Qué es/estado:** plugin comercial UXP para Premiere26.0+ en Windows/macOS según página vigente; guía de soporte con requisitos de plan parcialmente distintos de la página comercial. **Flujo/interfaz:** panel dentro de Premiere → generar o transformar → biblioteca → usar en edición.
- **Continuidad/modelos/API:** biblioteca de creaciones y controles de servicio; no acreditadas biblia de serie ni API pública equivalente al panel. **Audio:** generación de música y voz; además imagen/vídeo, lipsync/avatar y upscale.
- **Montaje/exportación/calidad:** assets se usan dentro del editor; no demuestra un exportador neutral ni QC broadcast automático. **Colaboración/aprobaciones:** no verificadas puertas de cliente/proyecto en el plugin. **Trazabilidad/negocio:** cuenta y créditos Artlist; plan/disponibilidad concreta por confirmar, no se cotiza.
- **Veredicto:** referencia concreta de panel UXP, biblioteca y transferencia de medios; no base del producto Cinetic. «Broadcast-quality» comercial no sustituye mediciones del máster.

Fuentes: [Plugin y requisitos](https://artlist.io/plugins), [guía oficial](https://help.artlist.io/hc/en-us/articles/38342974297373-Using-the-Artlist-AI-Tools-Premiere-Pro-Plugin). Fecha de consulta29/11/2026; sin prueba instalada.

## C. Preproducción, revisión y seguimiento

### Filmustage

- **Qué es/estado:** SaaS activo de preproducción; fuentes oficiales de junio y octubre2026. **Flujo:** PDF/FDX o proyecto manual → breakdown revisado → DOOD/plan de rodaje → presupuesto → informes/órdenes y storyboard. **Interfaz:** pestañas Script, Summary, Reports, Analysis, VFX, Scheduling, Call Sheets, Budgeting y Storyboards; AI Dude trabaja con datos de proyecto.
- **Continuidad:** seguimiento de elementos del guion; no acreditada continuidad generativa entre episodios. **Modelos/API:** AI Dude/IA interna y créditos Dude Coins; modelo resuelto, seed y API de producción interoperable no verificados. **Audio:** identifica necesidades de producción; no acreditada síntesis/mezcla completa.
- **Montaje/exportación:** presupuesto PDF/XLSX/MMBX; no se verificó timeline Premiere. **Calidad/límites:** presupuesto aproximado con datos y supuestos visibles; no garantía de ahorro ni optimización de generación por tokens. **Colaboración:** hay acceso compartido, pero FAQ limita presupuesto y call sheets al propietario; verificar consecuencias para los dos usuarios y revisores de Cinetic.
- **Trazabilidad/negocio:** Budget Hints explica lógica/fuentes; regeneración recalcula cifras existentes sin deshacer según guía. Free/manual y pago/coins para IA. No es servidor propio.
- **Veredicto:** copiar vínculo desglose→recursos→presupuesto y explicación de estimaciones; mejorar con versiones/diff y previsión de intentos IA. No confundir Max Project Budget con demostración de satisfacer todas las reglas de realización a coste óptimo.

Fuentes: [AI Budget,05/06/2026](https://help.filmustage.com/en/articles/11462013-generate-ai-budget), [export,05/06/2026](https://help.filmustage.com/en/articles/10249502-export-the-budget), [FAQ,07/10/2026](https://help.filmustage.com/en/articles/14184155-frequently-asked-questions), [AI Dude](https://help.filmustage.com/en/articles/13721195-what-is-ai-dude). Consulta29/11/2026; sin cuenta ni ejecución.

### FinalBit, antes NolanAI

- **Qué es/estado:** SaaS de escritura, preproducción y vídeo; rebranding confirmado y releases de 2026. No es solo una herramienta de breakdown.
- **Flujo/interfaz:** guion PDF/FDX → etiquetas de producción → storyboard global → Scene Workflow con Director’s Vision → personajes/localizaciones y planos → clips → timeline y exportación HD. La guía de escena es del 14/07/2026.
- **Continuidad:** Character Profiles incluye cara, cuerpo y vestuario; release de 06/06/2026 incorpora episodios, apariciones y planificación cruzada. No demuestra identidad perfecta, looks históricos o invalidación selectiva de canon.
- **Modelos/API:** guía de julio de 2025 describe selector de varios generadores; sirve como evidencia de diseño multimodelo, no catálogo vigente garantizado. API pública de producción no verificada. **Audio:** biblioteca de voces y TTS anunciados en junio de 2025; sin prueba de stems, autorizaciones portables o mezcla broadcast.
- **Montaje/exportación:** clips individuales y timeline que entrega un vídeo HD único, documentado 06/05/2026. XML/OTIO y Premiere editable no verificados. **Calidad/límites:** no aceptar «perfect continuity» como resultado medido ni HD como QC de máster.
- **Colaboración/aprobaciones:** releases anuncian colaboración y versiones; no se acreditó aprobación contractual por versión con dependencias. **Trazabilidad/negocio:** historia de imágenes y estimación de créditos; semilla, ledger de intentos y control propio no acreditados. Producto cerrado con planes/créditos.
- **Veredicto:** copiar mapa global→escena, perfiles y continuidad organizativa episódica; incluir en piloto comparativo. No se verificó que permita instalar el producto en servidor propio ni resolver permisos y restricciones económicas globales.

Fuentes: [rebranding](https://www.finalbitai.com/nolan-ai), [breakdown](https://help.finalbitai.com/en/articles/14051033-how-to-upload-my-script-for-breakdown-with-finalbit), [scene workflow](https://help.finalbitai.com/en/articles/15935544-what-is-storyboard-to-video-workflow-in-finalbit), [personajes](https://help.finalbitai.com/en/articles/15003201-how-do-i-keep-my-characters-consistent-across-different-storyboard-frames-and-video-clips), [episodios](https://www.finalbitai.com/releases/micro-drama-episodic-production-tools), [exportación](https://help.finalbitai.com/en/articles/15003181-can-i-export-the-generated-video-to-share-with-my-team), [voces](https://www.finalbitai.com/releases/veo-3-voice-library-and-smarter-workflow-v3-7-1), [releases](https://www.finalbitai.com/releases). Consulta 29/11/2026, sin prueba autenticada.

### Boords

- **Qué es/estado:** SaaS activo de guion/storyboard/animatic y revisión; documentación viva, consulta29/11/2026. **Flujo:** script → frames → imagen subida/generada → animatic → revisión/versiones → exportación. **Interfaz:** Home Grid/Board/List; mapa del storyboard y generador lateral Canvas/Camera/Restyle; vista Edit/Review separada.
- **Continuidad/modelos:** referencias, cast y estilos; menú de modelos con compatibilidad explícita y límites. No acreditada continuidad factual/serie larga por sí sola. **API:** API pública beta y MCP; los webhooks de estados no cubren todas las ediciones UI, que requieren reconciliación/polling. API no incluye generación de imágenes propia según guía, aunque puede subir imágenes externas. No equiparar API, MCP y UI.
- **Audio:** pista sonora y timing para animatic; no se acreditó mezcla profesional integral. **Montaje/exportación:** XML+assets para Premiere/Resolve y JSX+assets para After Effects; export documenta 25 fps, inicio 01:00:00:00, frames fijos y soundtrack; el MP4 del animatic tiene límite de 13 minutos/500 frames. No asumir vídeo multilayer completo ni roundtrip.
- **Calidad:** útil como previz/pitch; límites de frames ausentes/SVG y audio a comprobar. **Colaboración/aprobaciones:** estados por board/frame, versiones que reinician en Draft, comentarios internos/cliente, actividad y enlaces de revisión; guía de noviembre2026 describe sign-off registrado. Estado marcado por operador no prueba por sí solo autoridad del cliente.
- **Trazabilidad/negocio:** versiones, revisiones y actividad; tokens/semillas/coste por intento completo no acreditado. SaaS y créditos, exportación NLE en plan de pago. **Veredicto:** referente fuerte de aprobaciones tempranas, versiones y animatic portable; mejorar condiciones y dependencias de aprobación y evitar copiar flags approved a imágenes modificadas.

Fuentes: [ciclo/versiones](https://boords.com/docs/editing-storyboards), [compartir](https://boords.com/docs/sharing-links), [generación](https://boords.com/docs/ai-image-generator), [API](https://boords.com/docs/public-api), [exportaciones](https://boords.com/docs/export-formats), [sign-off,grabado noviembre2026](https://boords.com/learn/hand-off-the-approved-board).

## Referentes adicionales: Kitsu y Frame.io

### Kitsu / Zou

- **Qué es/estado:** seguimiento y colaboración para producción audiovisual, frontend Kitsu y backend Zou abiertos; repositorio activo y documentación vigente consultados29/11/2026. **Flujo:** producción configurable → assets/episodios/secuencias/planos → tareas/asignación → previews/revisión → seguimiento y presupuesto. No es por sí mismo generador de películas.
- **Interfaz:** las seis capturas del propietario muestran calendario, tabla de tareas con inspector, matriz assets↔planos, informes de estados en barras/tartas y actividad. Son referencias suministradas, no sesión autenticada. Reutilizar patrón de matriz/inspector; no imponer departamentos3D a producciones híbridas.
- **Continuidad:** breakdown vincula recursos a planos y biblioteca; no acredita consistencia visual generativa automática. **Modelos/API:** REST/Zou y extensibilidad; el tracker no aporta una selección de modelos de vídeo propia. **Audio:** gestiona material/previews/tareas; síntesis y mezcla no verificadas como núcleo.
- **Montaje/exportación/calidad:** no se verificó ida/vuelta Premiere ni QC de máster como capacidad integral. **Colaboración/aprobaciones:** tareas, comentarios, revisiones conservadas y Approved documentados; probar alcance, autoridad y bloqueo dependiente.
- **Trazabilidad/presupuesto:** forecast versionado de personal, software y hardware, comparación con reales; registro de consumo por intento de modelo no acreditado. **Licencia/lock-in:** AGPL-3.0 según repo; autoalojamiento viable, revisar licencia y perímetro si se modifica/distribuye/integra. No concluir que cualquier llamada API impone una licencia a todo Cinetic.
- **Veredicto:** candidato serio para integrar seguimiento/biblioteca/presupuesto, además de referente UX. Comparar coste de adaptación y dos autoridades de datos frente a núcleo propio; no decidir fork solo por parecerse sus pantallas.

Fuentes: [assets](https://kitsu.cg-wire.com/guides/production/manage-assets/), [presupuesto](https://kitsu.cg-wire.com/guides/tracking-reporting/budget/), [revisión](https://kitsu.cg-wire.com/guides/review-publishing/review/), [repo y licencia](https://github.com/cgwire/kitsu). No se ha instalado ni probado. Su previsión de personal mensual usa 20 jornadas: no trasladar ese supuesto al calendario real sin configurarlo.

### Frame.io

- **Qué es/estado:** producto comercial de organización/revisión de medios; V4 documentado16/06/2026. **Flujo/interfaz:** colecciones/assets → visor y comentarios por rango → versiones/comparación → revisión compartida e integración editorial. No planifica automáticamente guion, recursos y generación.
- **Continuidad/modelos/API/audio:** versiones de medios, no biblia generativa; no se acreditó un motor de generación propio como función del flujo citado; visor admite vídeo/audio/imagen/documentos, no mezcla/síntesis. API e integración editorial requieren contratos específicos; no se ha autenticado.
- **Montaje/exportación/calidad:** integración Premiere documentada, no equivale a roundtrip de un timeline generado desde guion ni a QC broadcast automático. **Colaboración/aprobaciones:** comentarios, permisos, sharing y comparación son su aportación principal.
- **Trazabilidad/negocio:** metadatos y versiones; no acreditar seeds/tokens/ledger de generación. Servicio cloud comercial. **Veredicto:** copiar claridad de review; integrar opcionalmente si simplifica relación con cliente. No usarlo como supuesto planificador de producción.

Fuentes: [comparativa V4,16/06/2026](https://help.frame.io/en/articles/9084073-frame-io-v4-legacy-feature-comparison), [descripción Adobe](https://helpx.adobe.com/legal/product-descriptions/frameio.html). La investigación previa de [interfaz](04_interfaz.md) aporta el contexto; no se repite su benchmark completo.

## D1. OpenMontage — análisis a fondo

### Identidad, estado y procedencia

Repositorio solicitado `calesthio/OpenMontage`, actualmente redirigido a [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage). Snapshot revisado: `2e003e65fa99a0f329478a2c1cdcf26bc481933a`, commit 16/11/2026 06:55:20 UTC. API pública consultada 29/11: última subida 16/11; 363 elementos abiertos contando issues y PR; GitHub diferencia 105 issues y 258 PR. El número no es indicador directo de defectos. Árbol: 13 manifiestos (12 flujos productivos y uno smoke), 222 archivos Python bajo tools incluyendo helpers, 206 archivos Python bajo tests. No confundir módulos con herramientas utilizables ni instrucciones con agentes simultáneos. [Snapshot](https://github.com/OpenMontageInc/OpenMontage/tree/2e003e65fa99a0f329478a2c1cdcf26bc481933a), [API de metadatos](https://api.github.com/repos/calesthio/OpenMontage), [árbol](https://api.github.com/repos/calesthio/OpenMontage/git/trees/main?recursive=1).

### Ficha uniforme

- Qué es/para quién: toolkit de producción operado por un agente de programación con acceso al sistema de archivos y herramientas. No es una aplicación SaaS multiusuario lista para el estudio. Repositorio activo, con flujos de distinta estabilidad y demos de autor; la arquitectura publicada está fechada 25/10/2026.
- Flujo: entrada de idea, referencia audiovisual o material propio → descubrimiento de herramientas → conceptos/propuesta/coste → guion → scene_plan → recursos → decisiones de edición → composición → paquete de publicación. Variantes documental recuperando archivo, híbrido, doblaje/localización, avatar, animación, clips y captura de pantalla.
- Interfaz: conversación en el IDE y Backlot, tablero local de lectura con biblioteca de proyectos, etapas, guion, tira de planos, decisiones, gasto, actividad y replay del proceso. No es una biblioteca de continuidad compartida por sí misma.
- Continuidad: esquema de personajes, intención narrativa y lenguaje de cámara, referencias en prompts y playbooks; agrupación de proyectos por etiqueta `series`. No acredita canon versionado entre clientes/capítulos ni control semántico completo de raccord.
- Modelos/API: registry de herramientas con proveedor, capacidad, dependencias y adaptadores locales/API; selectores TTS/imagen/vídeo. La sustitución puede requerir traducir parámetros; soporte declarado no equivale a paridad entre modelos.
- Audio: herramientas ElevenLabs y otros TTS, música, mezcla, subtítulos y lipsync. Sirve como referencia técnica de integración; no acredita biblioteca de voces por proyecto con derechos ni mezcla broadcast final.
- Montaje/exportación: FFmpeg, Remotion y HyperFrames componen vídeo. `export_bundle` empaqueta vídeo, metadata, descripción, etiquetas y materiales de publicación; no es exportación de timeline NLE. Búsqueda de símbolos completos Premiere/OTIO/xmeml/FCPXML/EDL en tools/lib/backlot/schemas del snapshot no halló un adaptador. No afirmar ida/vuelta Premiere.
- Calidad/límites: validadores de composición, análisis visual/audio y perfiles de salida para plataformas. No hay evidencia de cumplimiento de un pliego broadcast de Cinetic. Las demos y presupuestos publicados son ejemplos de autor, sin nuestros costes humanos ni reintentos medidos.
- Colaboración/aprobaciones: checkpoints por etapa y aprobación humana; Backlot solo muestra y no es la consola que aprueba. Sin evidencia de identidades cliente/roles multiusuario ni edición concurrente transaccional.
- Trazabilidad: ToolResult y manifest admiten prompt/modelo/semilla/coste; eventos y decisiones. Campos opcionales y datos aportados por adaptadores, no garantía de que todos los proveedores devuelvan semilla o gasto exacto.
- Licencia/lock-in: AGPL-3.0 en el snapshot. Las herramientas/proveedores/medios y renderers añaden sus propias condiciones. No hay obligación técnica de usar un proveedor único, pero el agente/IDE sigue siendo el plano de control.
- Veredicto: copiar contratos, propuestas previas, bitácora de decisiones y tablero observable; mejorar permisos, autoridad de aprobaciones, cómputo de horas y durabilidad; reutilizar adaptadores solo tras revisar licencia/dependencias; evitar que un chat con acceso a archivos sea la autoridad final de presupuestos, aprobaciones y recuperación de Cinetic.

Fuentes de flujo y arquitectura: [AGENT_GUIDE](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/AGENT_GUIDE.md), [arquitectura](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/ARCHITECTURE.md), [pipelines](https://github.com/OpenMontageInc/OpenMontage/tree/2e003e65fa99a0f329478a2c1cdcf26bc481933a/pipeline_defs). El resto de la ficha se desarrolla con evidencia específica a continuación.

### Qué hace realmente su código y qué implicaría reutilizarlo

**Control.** El agente de IDE lee YAML/Markdown, ejecuta herramientas Python y registra el estado; no hay un servicio central que despache por sí mismo cada transición. Esto reduce complejidad de prototipado y facilita intervención creativa, pero para Cinetic exige separar propuesta creativa de autorización/ejecución fiable. Sustituir Claude Code por Codex no convierte el toolkit en aplicación autónoma de servidor.

**Checkpoints.** `lib/checkpoint.py` comprueba predecesores completados/aprobados, rechaza saltarse puertas declaradas y conserva historial al reemplazar checkpoints. Usa fichero temporal + `os.replace` para la escritura principal. Son controles reales, superiores a una instrucción verbal. Pero `human_approved=True` lo suministra quien llama la utilidad; no autentica persona, cliente o autoridad de gasto. La atomicidad de un fichero no implica transacción entre trabajos, assets, presupuesto y aprobaciones. No se ha acreditado invalidación selectiva completa ni deduplicación ante caída después de una llamada facturable. [Código de checkpoints](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/lib/checkpoint.py), [pruebas de predecesores](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tests/lib/test_checkpoint_prerequisites.py).

**Coste.** `CostTracker` implementa estimar → reservar → conciliar importe real, holdback, límites y aprobación de primera herramienta pagada/acción relevante. Tiene políticas de cap/warning según configuración. Es patrón valioso para Cinetic. Sin embargo, guarda lista en memoria y sobrescribe JSON; no se observa bloqueo/transacción para dos procesos que reserven simultáneamente. Tampoco equivale al presupuesto profesional global con trabajo humano, grabación, permisos, preparación, esperas, revisión y margen. [Código de costes](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tools/cost_tracker.py), [tests del gobierno económico](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tests/tools/test_cost_tracker_governance.py).

**Material disponible y derechos.** `source_media_review` obliga a inspeccionar medios aportados, extrae características y registra posibilidades/problemas; `scene_plan.required_assets.source` distingue generate/source/provided/record. El catálogo de clips conserva procedencia/licencia y permite búsqueda por embeddings y diversidad. Esto sí se aproxima al TCF recuperado. No se observa un modelo que autorice cada uso derivado por territorio, vigencia, transformación y cliente, ni revocación propagada a versiones dependientes. [Revisión de material](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/lib/source_media_review.py), [esquema de revisión](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/schemas/artifacts/source_media_review.schema.json), [corpus](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/lib/corpus.py), [scene_plan](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/schemas/artifacts/scene_plan.schema.json).

**Propuesta, estilo y decisiones.** `proposal_packet` recoge alternativas conceptuales, herramientas, coste, veredicto de presupuesto y aprobación; un playbook configura lenguaje visual, movimiento, ritmo, audio y calidad. `decision_log` registra selección y alternativas descartadas. Son buenas bases conceptuales. Falta acreditar solucionador o comprobación determinista global de reglas como «tras un bloque animado, declaración real/fotorrealista», catálogo permitido versionado por proyecto y viabilidad conjunta horas/dinero. La bitácora afirma append-only por contrato al agente; un JSON editable no es un registro inmutable con autoridad de usuario. [Propuesta](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/schemas/artifacts/proposal_packet.schema.json), [playbook](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/styles/clean-professional.yaml), [decisiones](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/schemas/artifacts/decision_log.schema.json).

**Backlot y servidor.** FastAPI + watchfiles + SSE observan carpetas. Bind y Host headers limitados a localhost mitigan DNS rebinding. El tablero es de lectura; sus series son una etiqueta para agrupar tarjetas. Abrirlo en la LAN requeriría diseño de acceso, no simplemente cambiar host. Conviene copiar panel derivado de eventos y replay; sustituir su fuente de estado por la API canónica de Cinetic. [Backlot README](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/backlot/README.md), [servidor](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/backlot/server.py), [estado](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/backlot/state.py).

**Calidad y mantenimiento.** Hay JSON Schema, herramientas con contratos/errores, caché según determinismo, instrumentación y muchos tests específicos (paths, aislamiento, semillas, timestamps, mezcla, proveedores). CI instala ffmpeg y corre lint/tests en Python 3.11. No se han ejecutado ni inspeccionado todos los adaptadores: no afirmar suite verde ni cobertura de API viva. La presencia de contract tests no prueba resultados audiovisuales profesionales. [BaseTool](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tools/base_tool.py), [CI](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/.github/workflows/ci.yml), [tests](https://github.com/OpenMontageInc/OpenMontage/tree/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tests).

**Incidencias vigentes.** PR [981](https://github.com/OpenMontageInc/OpenMontage/pull/981), 24/11, propone continuidad entre tomas y afirma que esa protección falta en el flujo cinematic actual; está abierta, no incorporada al snapshot. PR [987](https://github.com/OpenMontageInc/OpenMontage/pull/987), 28/11, propone endurecer instaladores/dependencias; no equivale a auditoría independiente. Issue [986](https://github.com/OpenMontageInc/OpenMontage/issues/986), 28/11, identifica divergencia entre guía y skills de preflight y estima contexto innecesario; los 30.000 tokens citados son estimación del autor, no medición nuestra. Refuerzan revisar contratos y costes de contexto antes de adoptar, sin deducir que todo el proyecto sea inseguro o inservible.

**Licencias.** La [AGPL-3.0](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/LICENSE) permite uso comercial con obligaciones; un fork servido por red puede exigir ofrecer código correspondiente a sus usuarios. El alcance de una integración independiente depende de cómo se combine y distribuya: una API no «contamina» automáticamente todo, ni garantiza exención. Verificar el diseño/licencias concretas antes de copiar código o vender una versión; conservar atribuciones. Modelos, contenidos, nodos y renderer tienen contratos separados. No confundir gratuito por generación con gratuito el agente, la GPU o el trabajo humano.

## D2. AI Movie Studio 2

Origen primario localizado: [Heroesjouney/AIMovieStudiov2](https://github.com/Heroesjouney/AIMovieStudiov2), autor Nathan McConnell según README. No es un producto oficial de ComfyUI; ComfyUI Wiki es una referencia secundaria. Snapshot `609c66f31586f56a7ccdea03618f489dce426c2a`, 16/11/2026 01:55:36 UTC. API pública: 108 commits mostrados por GitHub, 0 issues abiertos en la consulta; eso no acredita ausencia de defectos. [API](https://api.github.com/repos/Heroesjouney/AIMovieStudiov2).

- Qué es/para quién: estación de trabajo web local para creación audiovisual; WIP explícito y pipelines experimentales, no sistema de estudio probado.
- Flujo/interfaz: guion importado → escenas → personajes/localizaciones/props → storyboard y cámara 3D → imágenes → vídeos/tomas → audio → timeline/export. Capturas públicas muestran workspace, inspector y Camera Director; no se usó la aplicación.
- Continuidad: recetas de referencias ordenadas (establecimiento, localización, personajes/props y enlaces), prompts que vinculan identidad a número de imagen; asset con UUID, versión, vistas/expresiones/vestuario y voz de referencia; StyleBible de proyecto y semilla por plano. Buena afinidad con fichas/looks Cinetic, sin demostrar memoria aprobada entre capítulos.
- Modelos/API: drivers de imagen/vídeo/audio para ComfyUI, fal y Replicate con capacidades y límites declarados. El código define máximos de referencias y modos T2V/I2V/R2V/IA2V; rechaza excesos en vez de eliminar referencias silenciosamente.
- Audio: rutas de TTS/voz de referencia, música/foley y pistas de timeline; integración ElevenLabs habitual de Zoopa no comprobada aquí. No sustituir biblioteca de voces, permisos ni mezcla profesional por un campo reference_audio.
- Montaje/exportación: exporta EDL y XML `xmeml version=4`, no FCPXML. La lectura de `routes_export.py` muestra un único `<track>` al que añade todos los videoTracks y ninguna exportación de audioTracks; strings XML interpoladas sin escaping explícito. No conserva por sí mismo una timeline multipista audiovisual completa y no acredita roundtrip Premiere.
- Calidad/límites: Long Take experimental enlaza keyframes por FLF2V y ffmpeg. No asegura raccord ilimitado ni corrección del audio/color/master. Resolución depende de driver/receta.
- Colaboración/aprobación: backend sin autenticación; auth frontend desactivada con dummy Local User. El antiguo esquema localStorage/hash JS tampoco es solución válida al reactivarlo. No tiene el modelo cliente/aprobaciones del paquete Cinetic.
- Trazabilidad: prompt/modelo/semilla/referencias en resultados/tomas; no se observa presupuesto integral ni libro transaccional de gasto.
- Licencia/lock-in: AGPL-3.0 y licencias adicionales de modelos/nodos. Configuración local y claves propias favorecen sustitución.
- Veredicto: excelente referencia de UX de planos/cámara y drivers; candidato a extraer módulos si encaja AGPL. No adoptar como backend multiusuario ni dar por resuelta exportación Premiere. La inversión en auth, jobs durables, permisos, aprobación y export puede superar ventaja de un fork amplio.

Fuentes de funciones generales (WIP, interfaz, Long Take): [README](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/README.md). Evidencia de continuidad y drivers: [prompt_builder](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/core/logic/prompt_builder.py), [assets](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/core/schemas/asset.py), [StyleBible](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/core/schemas/style_bible.py), [contrato driver](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/core/drivers/base.py), [tomas](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/core/schemas/shot.py).

Evidencia de límites: [exportación](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/api/routes_export.py), [auth pendiente](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/docs/AUTH_TODO.md), [app.py](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/app.py), [timeline/render](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/backend/api/routes_timeline.py), [licencia](https://github.com/Heroesjouney/AIMovieStudiov2/blob/609c66f31586f56a7ccdea03618f489dce426c2a/LICENSE). Render jobs se guardan en diccionario de proceso; persistencia al cambiar de pestaña no equivale a recuperación tras reinicio del servidor. Rutas usan JSON de proyecto: concurrencia/rollback no acreditados. No se encontró suite de tests dedicada en el árbol revisado; Docker build CI no demuestra aceptación funcional.

## D3. ComfyUI como ejecutor sustituible

- Qué es/estado: motor/API/editor de grafos mantenido, no plataforma completa de producción. [Repositorio oficial](https://github.com/Comfy-Org/ComfyUI), rama master consultada 29/11/2026; GPL-3.0. Versiones de nodos/modelos separadas.
- Flujo/interfaz: receta de nodos + inputs → cola → ejecución → salidas; canvas técnico, útil para especialistas. Cinetic debe ocultarlo tras recetas aprobadas y controles de plano cuando el usuario no necesite editar nodos.
- Continuidad: referencias, máscaras y LoRA dependen de modelos/recetas; no canon editorial entre capítulos.
- Modelos/API: self-host GPU o endpoints alojados. API clásica publica `/prompt`, `/history`, `/queue`, `/ws`, uploads y progreso; existen rutas de userdata/users, pero no equivalen a roles editoriales y aprobación Cinetic. [API del servidor](https://docs.comfy.org/development/comfyui-server/comms_routes).
- Audio: posibles nodos de audio; no mezcla/rights/biblioteca por proyecto universal.
- Montaje/exportación/calidad: outputs de nodos, no intercambio Premiere ni QC broadcast integral. Conservar workflow hash, checkpoint hash, nodos/versiones, seed solicitada y efectiva, parámetros, entradas y coste computacional; seed fija no asegura reproducibilidad bit a bit entre hardware/versiones.
- Colaboración: cola ejecutora no gobierna presupuesto/aprobaciones; Cinetic necesita identidad y job canónico propios.
- Seguridad: política oficial asume localhost, usuarios con acceso confiables y custom nodes como código Python arbitrario. Exponer LAN/Internet exige auth/proxy/red y aislamiento; no compartir instancia de nodos libres con ficheros/secretos de clientes. [Política de seguridad](https://github.com/Comfy-Org/ComfyUI/blob/master/SECURITY.md).
- Licencia/coste: GPL del ejecutor, otras licencias para modelos/nodos y facturación si hosting. GPU propia añade compra/amortización, energía, operación, memoria, almacenamiento y capacidad ociosa. No estimar coste solo con segundos de GPU.
- Veredicto: integrar por API como worker opcional con recetas/nodos permitidos fijados; no usar como fuente canónica de permisos, estado editorial ni aprobacíon.

Novedad que afecta al diseño: Comfy Cloud documenta **v1 deprecada a favor de Comfy API v2**, con diferencias de superficie; v1 mantiene algunas capacidades de cuenta/cola y requiere suscripción pagada. Evaluar v2/SDK para nuevas integraciones y fijar contrato, sin prometer que cualquier receta local funciona igual en cloud. [Cloud v1](https://docs.comfy.org/development/cloud/overview), [API v2](https://docs.comfy.org/api-reference/v2/overview). [Replicate publica ejecución de workflows API JSON](https://replicate.com/docs/guides/extend/comfyui/) y su [modelo mantenido por comfyui](https://replicate.com/comfyui/any-comfyui-workflow); la guía antigua menciona fofr y lista pesos/nodos que no equivalen a catálogo actualizado completo. Verificar versión e inputs disponibles del endpoint elegido. Fal/Replicate en AI Movie Studio son drivers de modelos alojados: eso no prueba que fal ejecute cualquier workflow arbitrario de ComfyUI. No se ha verificado ese contrato genérico de fal en esta revisión.

## D4. Pesos abiertos: LTX-2.5, Wan2.2 y HunyuanVideo 1.5

### LTX-2.5

- Qué es/estado: modelo/pipelines audiovisuales, no base de aplicación ni equivalente a LTX Studio. Release 11/08/2026; documentación y licencia revisadas 29/11.
- Flujo/interfaz: texto/imagen/vídeo/audio → inferencia CLI/Python/ComfyUI → clip/sonido; self-host y API comercial. No roles, aprobaciones ni biblioteca cliente.
- Continuidad/modelos: multishot nativo declarado y keyframes/LoRA; permite experimentar con identidad entre cortes, sin prueba de continuidad de una serie completa. Se integra como proveedor intercambiable, no se modifica todo el dominio para adaptarlo.
- Audio/export/calidad: generación audiovisual sincronizada y pipelines de upscale. Tarjeta muestra salida 4K mediante etapas de upscale; no inferir detalle nativo uniforme ni máster broadcast/HDR correcto por la etiqueta. Restricciones de receta, tamaño divisible por 32 y frames `8n+1`; material generado puede fallar seguimiento o hechos. Nuestro piloto visual/audio y QC siguen pendientes.
- Trazabilidad: controlar pesos/hashes, receta, seed y herramientas; no usuario/coste/proyecto salvo capa propia.
- Licencia/hosting: código de inferencia/entrenamiento Apache-2.0 separado de pesos Community License. Texto enmendado 11/11/2026: entidades con ingresos anuales **al menos 10 M USD**, agregando grupo, requieren acuerdo comercial para usos no exentos; usos y transferencia de fine-tunes sujetos al texto completo. No asumir ingresos de Zoopa ni elegibilidad. Modelo 22B + encoder Gemma4 12B + decoders/upscalers: cuantización/offload ayuda, pero latencia/memoria/concurrencia se miden con receta real.
- Veredicto: candidato de generación local/API y experimentos de multishot/LoRA. No comprar GPU por una demo ni confundir pesos accesibles con licencia permisiva universal.

Fuentes: [código LTX-2](https://github.com/Lightricks/LTX-2), [model card oficial](https://huggingface.co/Lightricks/LTX-2.5), [licencia pesos enmendada](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x), [licencia código](https://github.com/Lightricks/LTX-2/blob/main/LICENSE). La model card es pública, pero la descarga de pesos exige aceptar condiciones en Hugging Face; no se ha aceptado ni descargado.

### Wan2.2

- Qué es/estado: familia de modelos y pipelines públicos, con variantes T2V/I2V/TI2V y otras tareas; no aplicación de estudio.
- Flujo/interfaz/continuidad: prompt/referencia → CLI/Python/ComfyUI → clip; continuidad depende de condicionamiento/receta, no catálogo entre capítulos ni aprobaciones.
- Modelos/audio/export: self-host y endpoints de terceros, sin equivalencia automática entre variantes ni con el servicio posterior WAN3.0. Wan2.2 base no aporta audio completo, timeline NLE ni QC.
- Calidad/trazabilidad: TI2V-5B admite 720 nominal (ejemplos 1280×704) y 24GB VRAM con offload; el README declara clip de 5s en menos de 9min en GPU de consumo en su configuración. Declaración de autor, no rendimiento garantizado en servidor Zoopa ni coste por minuto aprobado. A14B exige otra memoria/ejecución.
- Licencia/hosting: Apache-2.0 declarada; comprobar checkpoint y componentes adicionales concretos, no extrapolar a cualquier LoRA o servicio Wan. La licencia no elimina derechos de imagen/voz/archivo.
- Veredicto: reutilizar motor/modelo como candidato económico si supera piloto, sin prometer calidad broadcast o velocidad sin medir.

Fuentes: [README oficial](https://github.com/Wan-Video/Wan2.2), [licencia](https://github.com/Wan-Video/Wan2.2/blob/main/LICENSE.txt). Véase límites previos en research/05, sin modificarlos.

### HunyuanVideo 1.5

- Qué es/estado: modelo/pipelines abiertos de Tencent (release pública 21/11/2025); no plataforma de producción.
- Flujo/interfaz/continuidad: texto/imagen → receta → clip; referencias y técnicas de condicionamiento no equivalen a continuidad editorial/serie.
- Modelos/audio/montaje/calidad: potencial worker de vídeo; resolución/latencia dependen de checkpoint y destilación. Audio completo, Premiere, QC, aprobación y usuarios no resueltos por el modelo; no se ha ejecutado benchmark.
- Trazabilidad/coste: como otros self-host, hashes y parámetros posibles, costes operativos a medir.
- Licencia: Community License **excluye UE, Reino Unido y Corea del Sur**. España queda fuera de la autorización pública descrita. No seleccionarlo para self-host en Zoopa con esa licencia; requerir otra autorización aplicable antes de reconsiderar. Contratar un endpoint alojado no subsana automáticamente su elegibilidad, debe verificarse el contrato del servicio.
- Veredicto: referencia técnica, bloqueado como candidato local bajo la licencia pública examinada.

Fuentes: [repositorio](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5), [licencia oficial](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE). No generalizar esta conclusión a todos los modelos denominados Hunyuan ni confundir licencia de código de wrapper con pesos.

## D5. Otros proyectos verificables y desambiguación

### OpenX Flow

- Qué es/estado: pipeline autónomo sin UI, MIT; snapshot `19a73be7a86bbdf7c1b0d2f271e8d14fcc608136` de 23/07/2026; no nueva actividad de main posterior observada. Versión en manifest 0.9.1.
- Flujo/interfaz: tema → guion → clips Wan2.2 de 5s enlazados por último fotograma → narración/subtítulos/ensamblado → publicación social; CLI/API/MCP en estructura.
- Continuidad/modelos: encadenamiento temporal y banco de personajes, principalmente generación propia Wan; el último fotograma no garantiza continuidad semántica ni es apropiado para todo corte narrativo.
- Audio/export/calidad: TTS/transiciones/publicación; no evidencia Premiere ni QC broadcast. Música figura también como issue abierta: distinguir visión de parte implementada.
- Colaboración/trazabilidad: almacenamiento/proyectos/undo en árbol, pero sin evidencia aprobación cliente por versión o concurrencia profesional.
- Negocio/coste: servicio gestionado en prelaunch. README incluye objetivos de 1h de película por 60–180 USD, pero docs/costs/projections son proyecciones, no nuestro coste medido con humanos/descartes/permisos.
- Veredicto: estudiar backend de generación paralela/último fotograma/undo, evitar filosofía «No human in the loop» como patrón de producto Cinetic.

Fuentes: [README](https://github.com/OpenX-Inc/flow), [proyecciones](https://github.com/OpenX-Inc/flow/blob/main/docs/costs/projections.md), [API de commits](https://api.github.com/repos/OpenX-Inc/flow/commits?per_page=3), [issues](https://github.com/OpenX-Inc/flow/issues), [MIT](https://github.com/OpenX-Inc/flow/blob/main/LICENSE).

### VideoClaw — dos proyectos distintos

**HITsz-TMG/VideoClaw**: MIT; repositorio que también contiene FilmAgent histórico. Ficha: sistema de dirección asistida con WebUI Next.js/backend Python; idea/sinopsis → guion → personajes/localizaciones → storyboard → referencias → clips (primer fotograma/primer-último/referencias) → montaje final; el usuario puede intervenir. Docs muestran modelos configurables Wan/Kling/etc., TTS y continuación de capítulos. No acreditado: presupuesto de horas/dinero, permisos de transformación, canon multiusuario, XML/OTIO/Premiere o QC broadcast. Estado de investigación/prototipo público, no verificado mediante ejecución. Copiar fases visibles y modos explícitos de referencia; no asumir que vídeo final exportado es timeline editable. [Repo](https://github.com/HITsz-TMG/VideoClaw), [README inglés](https://github.com/HITsz-TMG/VideoClaw/blob/main/README_EN.md), [licencia](https://github.com/HITsz-TMG/VideoClaw/blob/main/LICENSE). Para arquitectura FilmAgent, coordinar con bloque E y evitar duplicación.

**MindDock/videoclaw**: otro repositorio, Apache-2.0, 8 commits mostrados; CLI/YAML ClawFlow y WebUI en árbol. Ficha: orquestación multimodelo con estrategia de calidad/velocidad/coste → generación por plano → posproducción/publicación anunciada. Audio/trace/model routing descritos, sin comprobar funcionamiento o exportación NLE. No acreditar multicliente, QC ni presupuesto completo por claims «Agent OS». Madurez temprana, identidad no confundible con el anterior ni con dominios comerciales homónimos. Estudiar contratos de selección y reanudación si interesa; prioridad inferior a OpenMontage/ComfyUI. [Repo](https://github.com/MindDock/videoclaw), [README](https://github.com/MindDock/videoclaw/blob/main/README.md), [licencia](https://github.com/MindDock/videoclaw/blob/main/LICENSE).

### FrameWork — arkdutt/FrameWork

Fichas comparables: demo de preproducción con cinco agentes (clasificador, guion, storyboard, shotlist y cambios) sobre Gemini/Pollinations; Next.js/FastAPI/MongoDB; prompt o guion → screenplay/storyboard/shotlist; UI editable y progreso WS. Audio, película, NLE y QC fuera de alcance observado. Reanaliza cambios y propone regeneración descendente; la regla de 3% es heurística, no sustituto de análisis de dependencias (un nombre o una negación puede cambiar mucho con un carácter). Auth/producción aparecen pendientes; colaboración y trazabilidad profesional no acreditadas. Solo 2 commits mostrados; README declara MIT pero no se localiza LICENSE en árbol raíz y la ruta devuelve 404: **no reutilizar código como MIT confirmado sin aclarar licencia**. Copiar distinción material recibido/propuesto y edición con impacto; evitar borrado automático de resultados aprobados por un umbral textual. [Repo](https://github.com/arkdutt/FrameWork), [README](https://github.com/arkdutt/FrameWork/blob/main/README.md).

No confundir con **FrameWorkers** de INSAIT (paper 2608.29814, bloque E), **Framewright** ni **FrameForge**, nombres de otros proyectos. El término FrameWork del encargo no identifica unívocamente repositorio, por eso se registra el candidato exacto y su límite.

Otros candidatos observados pero sin auditoría profunda: [FrameForge](https://github.com/jack112806/FrameForge) (MIT, experimental explícito, contratos/recuperación; no pipeline 1.0 validado); [AI Video Production Editor](https://github.com/LudwigKienle/ai-video-production-editor) (GPL-3.0, Electron/React local, no servidor multiusuario listo); [Framewright de jamesltr0701-cell](https://github.com/jamesltr0701-cell/Framewright) se declara **source available Apache+Commons Clause**, no OSS permisivo, aunque el nombre parezca toolkit abierto. No adoptarlos ni puntuarlos a fondo por una descripción.

## D8. Adición acotada: LTX Desktop

Revisado 29/11/2026 por su interés como base de interfaz y worker: [LTX Desktop](https://ltx.io/ltx-desktop), [repo Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop). La página publica v1.3.0 beta Windows/macOS/Linux, pero GitHub ya muestra [release v1.3.3](https://github.com/Lightricks/LTX-Desktop/releases/tag/v1.3.3) del 23/11/2026; snapshot `2ab055b98f7590581c56f9e0b2ff55ac56d459b7`. API repo consultada: último push 23/11/2026. **Aplicación Apache-2.0**, sin umbral de ingresos propio; **pesos Community License separados**. [LICENSE.txt](https://github.com/Lightricks/LTX-Desktop/blob/main/LICENSE.txt), [NOTICES](https://github.com/Lightricks/LTX-Desktop/blob/main/NOTICES.md). No se ha auditado el código completo ni ejecutado.

Ficha resumida: creación local/API de clips a partir de texto/imagen/audio, Retake y Extend, recetas/IC-LoRA, cola y biblioteca de medios; asistente Gemini/local Qwen y parámetros/semilla. Home concentra herramientas; generación local depende de hardware. La página permite acceso en navegador por LAN con emparejamiento QR y revocación, pero esto no prueba permisos por proyecto, identidades editoriales o aprobación cliente. Buen referente de cola persistente, resultados y separación herramientas/medios; proveedor principal LTX, no gestor de realización multimodelo profesional.

Corrección importante de versiones: la [documentación específica actual](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/gen-space-and-video-editor.md) denomina Gen Space y Video Editor interfaces originales conservadas para proyectos existentes, accesibles desde opciones **Legacy**; Video Editor se describe como timeline con exportación **ffmpeg**. La búsqueda posterior en el código sí localizó [hook de exportación XML](https://github.com/Lightricks/LTX-Desktop/blob/2ab055b98f7590581c56f9e0b2ff55ac56d459b7/frontend/views/editor/useTimelineXmlExport.ts), que llama a `exportFcp7Xml` y pasa tipos vídeo/audio/imagen, pista, toma seleccionada y trims. **Tiene límite visible: fija 24fps y 1920×1080**, omite adjustment clips y no traslada todas las propiedades de edición. El [módulo de timeline](https://github.com/Lightricks/LTX-Desktop/blob/2ab055b98f7590581c56f9e0b2ff55ac56d459b7/frontend/lib/timeline-import.ts) implementa importadores FCP7 XML/FCPXML y exportador FCP7 XML con pistas de audio/vídeo, escaping XML y rutas. Es evidencia real de componente reutilizable Apache, más completo que el XML de AI Movie Studio, **sin probar ida/vuelta ni preservación de efectos**. El importador colapsa clips de audio con mismo medio/inicio como pares estéreo: hay que verificar que no elimina usos/canales deliberados. No equiparar importación FCPXML con exportación FCPXML. La página [oficial](https://ltx.io/ltx-desktop) declara 24GB NVIDIA (32 recomendados) o Apple Silicon 48GB para la ruta local, con modo limitado 32GB; no convertir esa compatibilidad mínima en capacidad de servidor medida.

Puntuación provisional (misma secuencia de once criterios): ciclo1; control2; continuidad1; independencia1; Premiere1; audio1; broadcastND; colaboración/aprobación1; trazabilidad1; género/entrada2; madurez1. La falta de inspección profunda impide elevarla. Veredicto: añadir a shortlist técnica para reutilización de componentes y patrones de UX por licencia favorable, **sin recomendar fork completo** ni sustituir auditoría del prototipo. Arquitectura frontend en refactor/beta según README, riesgo de rehacer integraciones. No confundir LTX Desktop, LTX Studio y pesos LTX-2.5: son tres productos/capas distintos.

## E. Investigación: fichas comparables

## 3. Fichas de investigación

### 3.1 MovieAgent — estructura jerárquica y banco multimodal

- Qué es/flujo: sinopsis y banco de personajes con fotos y muestras de audio → director → planificación de escenas → planificación de planos → generación y composición. El artículo evalúa MoviePrompts con métricas visuales y dos evaluadores expertos sobre diez películas. «Long-form» no acredita episodios de 25 min ni series. La afirmación de coste prácticamente nulo no es una estimación operativa para Zoopa: faltan amortización, electricidad, APIs, descartes y horas humanas.
- Interfaz/continuidad/modelos: pipeline de investigación; referencias de personajes y planificación jerárquica, no gestor demostrado de aprobaciones y capítulos. Admite mecanismos de personalización y varios generadores; no acredita adaptadores comerciales mantenidos.
- Audio/montaje/calidad: considera voz, subtítulos y sincronización. No demuestra mezcla por stems, QC de entrega ni proyecto Premiere editable.
- Colaboración/trazabilidad: las capacidades empresariales de permisos, auditoría y autorización de gasto no están verificadas.

Fuente: [paper 10/03/2025](https://arxiv.org/html/2503.07314v1).

El [repositorio oficial](https://github.com/showlab/MovieAgent), inspeccionado 29/11/2026, exige preparar datos y pesos; muestra organización por película y personaje. No tiene LICENSE identificada en raíz y su actividad visible termina en marzo 2025. Hay una fecha inconsistente en README («release 2024» junto a inicialización 2025): no usarla como cronología fiable. No se ejecutaron dependencias ni pesos.

Veredicto Cinetic: **copiar la separación jerárquica y el banco multimodal; mejorar persistencia y control; no adoptar el repositorio como base legal/técnica aprobada**. El banco debe convertirse en fichas versionadas con derechos, voces autorizadas y looks aprobados; las decisiones de plan no deben almacenar razonamiento privado como requisito de trazabilidad. Registrar justificaciones concisas, entradas y resultados reproducibles.

### 3.2 MAViS — explorar, examinar y mejorar con audio

Flujo: petición breve → guion → diseño de planos → personajes → keyframes → animación → voz/música/subtítulos. Usa Explore/Examine/Enhance por etapa; autores adscritos a Eyeline no equivalen a despliegue probado en Netflix. La publicación definitiva es EACL marzo 2026.

Fuentes: [ACL](https://aclanthology.org/2026.eacl-long.101/), [versión detallada v5, 24/01/2026](https://arxiv.org/html/2508.08487v5).

La v5 describe AutoGen/GPT-4o, modelos T2I/I2V abiertos y API, y audio Hailuo. Veinte prompts buscan vídeos de un minuto; normaliza a 1280×720. El apéndice reporta media 13,63 h con dos H100 y compara costes históricos por plano. Revisión de voz/emoción y subtítulos aporta más que añadir música al final. Las recomendaciones de evitar ciertas acciones y fondos reflejan límites de los modelos del experimento: no son reglas cinematográficas universales. No se verificó repositorio oficial ejecutable.

No hay evidencia suficiente de timeline Premiere, loudness broadcast, aprobación contractual del cliente o multiusuario. La continuidad evaluada no demuestra reutilización de canon entre temporadas.

Veredicto: **copiar el ciclo y la revisión especializada; mejorar con límites de intentos, presupuesto y aprobación; evitar restricciones visuales fijas impuestas por debilidades de un modelo**. Para Cinetic cada iteración debe mostrar motivo y consumo adicional. Con ElevenLabs, la identidad de voz pertenece a la biblioteca del proyecto y no a una selección libre de cada agente. No interpretar 720p o una métrica VBench alta como aceptación broadcast.

### 3.3 Hollywood Town / OmniAgent — contexto selectivo y ciclos limitados

El artículo 25/10/2025 introduce una jerarquía de agentes con memorias privadas, recuperación colaborativa mediante hipergrupos temporales y aristas de retorno con hasta tres reintentos. Usa GPT-4o, Seedream 3.0, Seedance 1.0 y HunyuanVideo-Foley. Evalúa tres prompts de aproximadamente un minuto mediante doce espectadores y cuatro expertos, comparando cinco condiciones. FilmEval puntúa narrativa, ritmo, estética, técnica y experiencia. La muestra pequeña y el entorno experimental no permiten concluir fiabilidad comercial. Código oficial no localizado/verificado; la licencia CC BY-NC-SA del artículo no establece una licencia de software.

Fuente: [paper y protocolo](https://arxiv.org/html/2510.22431v1).

Interfaz, colaboración multiusuario, Premiere, QC y coste verificable de proyecto: **no verificados**. El audio evaluado no acredita un sistema editable de grabación/voz/música/mezcla. La conversación entre agentes no sustituye un registro persistente de recursos y versiones.

Veredicto: **copiar el contexto mínimo pertinente y la corrección hacia etapas anteriores; mejorar control presupuestario y autoridad; evitar redes de conversación indiscriminadas**. Cinetic debe recuperar el perfil de realización, recursos aprobados y restricciones que corresponden al plano. Un límite de tres retornos por arista tampoco limita por sí solo el coste total de un grafo: necesitamos límites globales de proyecto/job, plazo y gasto. Un agente puede proponer cambiar la estructura; no puede desbloquear por sí mismo una estructura aprobada por el cliente.

### 3.4 ScriptAgent — guion ejecutable y continuidad por anclaje

El trabajo 27/01/2026 traduce diálogos a guiones de rodaje mediante ScripterAgent, entrenado con SFT/GRPO; DirectorAgent segmenta según planos y ventana del generador, y reutiliza el último fotograma; CriticAgent y VSA evalúan fidelidad guion-imagen. ScriptBench contiene 1700 ejemplos de entrenamiento y 50 de prueba; duración media del clip origen 15,4 s. No confundir estos datos con demostración de largometrajes o continuidad serial. El artículo reconoce desajustes finos de acción y lipsync y un compromiso entre espectacularidad y obediencia al guion.

Fuente: [paper v2](https://arxiv.org/html/2601.17737v2).

El [README oficial](https://github.com/Tencent/digitalhuman/tree/main/ScriptAgent) ofrece modelo/demo, scripts de dirección, reanudación y crítica con Gemini interno o Qwen local. Su ejemplo indica 12 s por plano, 1792×1024 y `max_retry=40`; son parámetros del software, no garantías actuales de endpoints. Los modelos mencionados deben contrastarse con disponibilidad actual. El [LICENSE.txt](https://github.com/Tencent/digitalhuman/blob/main/LICENSE.txt) contiene MIT aunque los metadatos de GitHub digan «Other». Pesos, APIs y datos conservan condiciones propias; no se aprobaron para explotación comercial. No se comprobó el funcionamiento de APIs internas fuera de Tencent.

Interfaz: demo y CLI, no plataforma profesional comprobada. Audio procede de capacidades de generadores; no se acredita biblioteca de voces versionada, stems, Premiere ni QC broadcast. La evaluación automática es apoyo creativo, no aprobación humana.

Veredicto: **reutilización acotada candidata del formato de guion y evaluadores; integrar anclaje como capacidad opcional del adaptador**. No encadenar ciegamente todos los planos: un contraplano, flashback, salto de localización o cambio de look puede requerir otra referencia. Un fotograma incorrecto puede propagar errores. La persistencia de Cinetic decidirá qué versión aprobada alimenta cada tarea; el generador recibirá únicamente esas referencias. Reducir reintentos mediante política económica explícita.

### 3.5 DreamFactory — antecedente, keyframes e inspección de consistencia

Artículo 21/08/2024: roles de director, dirección artística, guion, artista y monitor coordinan guion, storyboard, personajes, keyframes y síntesis. Keyframe Iteration Design trata consistencia entre escenas; propone medidas de distancia facial y estilo entre escenas y un conjunto de más de 150 vídeos valorados por humanos. El paper promete liberar código/datos tras aceptación; no se verificó una publicación oficial actual con licencia utilizable. Audio profesional, multiusuario, Premiere y QC no están acreditados. Duración máxima reproducida y resolución de entrega comercial: no verificadas.

Fuente: [paper](https://arxiv.org/html/2408.11788v1).

Veredicto: **copiar el checkpoint de keyframes y la revisión de consistencia; evitar convertir una distancia facial o parecido estilístico en juez único**. Las reglas Cinetic admiten ficción y cambios intencionados de look; parecerse a una persona real puede ser irrelevante o indebido en determinados proyectos. La verificación debe comparar intención aprobada, estado del personaje, momento narrativo y permisos. No adoptar una implementación de terceros homónima como si fuera la del artículo.

### 3.6 FilmAgent — realización verificable en un espacio 3D

Investigación de 2025 en Unity: idea → desarrollo → guion → cinematografía; actores, cámaras y acciones quedan estructurados en un espacio con posibilidades conocidas. Evalúa quince ideas y reporta 3,98/5 en evaluación humana; comparar ese resultado con un sistema de vídeo generativo libre sería injustificado. Es una demostración de planificación cinematográfica dentro de un sandbox, no un gestor genérico de producciones híbridas.

Fuente: [página oficial](https://filmagent.github.io/), [paper](https://arxiv.org/abs/2501.12909).

El [README conservado](https://github.com/HITsz-TMG/VideoClaw/tree/main/FilmAgent) confirma independencia respecto a VideoClaw; conserva guion JSON, perfiles, audios WAV, ChatTTS y ejecución en Unity 2022.3.14f1c1. Requiere modificar rutas y descargar el proyecto Unity por separado. Implementa Critique-Correct-Verify y Debate-Judge. Su insignia Apache 2.0 contrasta con MIT del repositorio raíz: **aclarar alcance histórico por carpeta antes de extraer código**. Tampoco hereda automáticamente permisos de assets Unity, voces y pesos. Actividad del repositorio VideoClaw en 2026 no demuestra mantenimiento específico de FilmAgent.

Interfaz: visualización Unity y ficheros; no demuestra un sistema web multiusuario con aprobaciones de cliente, exportación Premiere, trazabilidad económica o QC broadcast.

Veredicto: **copiar la validación contra capacidades reales y usar 3D como alternativa de previsualización; no usar el sandbox como núcleo de toda Cinetic**. Lo equivalente en nuestro planificador es impedir que proponga un recurso, transformación o rodaje que no existe o no está permitido. La discusión creativa puede explorar alternativas; la validación de disponibilidad, permisos y presupuesto debe ser explícita.

## 4. Trabajos 2026 que cambian la lectura, sin repetir la primera investigación

Los cinco trabajos siguientes ya figuran en [02, sección 17](02_flujo_maestro.md#17-sistemas-investigados-y-qué-transferir). Se conserva el detalle allí; esta segunda revisión confirma tres primarios y añade su relación con los requisitos recuperados de TCF.

- [Co-Director,27/04/2026](https://arxiv.org/abs/2604.24842): parametrización jerárquica, búsqueda global mediante bandit y refinamiento multimodal local; GenAD-Bench tiene 400 escenarios publicitarios ficticios. **Aplicación propuesta:** comparar pocas alternativas de realización de la pieza, sin asumir que su función de calidad optimiza dinero/horas reales. No prueba todo género, 25 min, permisos o aprobación de cliente.
- [A²RD,07/05/2026](https://arxiv.org/abs/2605.06924): recuperar/sintetizar/refinar/actualizar con memoria multimodal y benchmarks 1–10 min. **Aplicación:** continuidad al volver a escenas anteriores, más allá del último fotograma. No equivale a continuidad entre temporadas ni garantiza costes de producción. Repositorio/licencia no reauditados en este frente.
- [ATAS,14/10/2026](https://arxiv.org/abs/2610.20571): memoria espacial estática y observaciones dinámicas con tiempo de evento; admite nuevos recuerdos solo tras revisión y comprobación de estado. **Aplicación:** separar fotograma entregable de evidencia admitida en canon. Es especialmente pertinente para flashbacks y retornos. La geometría reconstruida es coste adicional, no requisito de todos los planos. Código enlazado por autores en[ziplab/ATAS](https://github.com/ziplab/ATAS); licencia, dependencias y ejecución no auditadas aquí.
- [CANVAS,15/04/2026](https://arxiv.org/abs/2604.13452): conservar consulta previa sobre anclas de storyboard; no hacer del parecido visual la única continuidad.
- [VQQA,12/03/2026](https://arxiv.org/abs/2603.12310): conservar evaluación orientada por preguntas; complementa intención creativa, no sustituye instrumentos de QC.

Referencia abierta adicional comprobada: [MM-StoryAgent](https://github.com/X-PLUG/MM_StoryAgent), inicial agosto 2024, Apache 2.0 y último cambio público 23/08/2024. Configuración por agentes/herramientas para texto, imagen, voz, efectos y música; temas y rúbricas de evaluación publicados. Su formato es cuento narrado, no prueba de cine generativo plenamente animado. **Interesa su contrato modular de audio**, no su adopción como aplicación completa. Licencias de motores y música se revisan aparte. Se incluye como antecedente, no como novedad 2026 ni sistema mantenido demostrado.


## Lectura operativa y siguiente comprobación

La elección no se cierra por una suma de puntuaciones. Comparar con un mismo guion técnico incompleto, assets reutilizables y permisos, perfil de realización y objetivo de horas/coste. Pedir alternativas antes de generar; comprobar autoridad de aprobación y cambios; después probar concurrencia, reinicio y reconciliación; finalmente abrir medios y secuencia en la versión real de Premiere y medir QC según entrega. Protocolo y reparto construir/integrar/reutilizar en [11](11_construir_o_reutilizar.md). Estas pruebas están propuestas, no ejecutadas.

Las capturas de Kitsu aportadas por el propietario muestran cronograma, tabla de planos con inspector, relación assets/planos, informes y actividad. Son buenas referencias visuales de navegación y estado; no prueban generación, presupuesto transaccional ni aprobación contractual. La ficha distingue esas vistas de las funciones documentadas.

Para decidir el punto de partida siguen pendientes el código actual de Zoopa, el motor histórico TCF y la validación con Mia Ortet, Charly Fernandez, Carlos Ortet y Mer Canet. La investigación no permite inventar stack ni integración actual. No se ha escrito código de aplicación.
