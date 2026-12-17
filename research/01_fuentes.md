# 01 — Fuentes, método y mapa de investigación

**Fecha de corte y consulta: 29 de noviembre de 2026.** Investigación documental pública para diseñar la siguiente generación de Cinetic. No se ha escrito código de aplicación, creado cuentas, introducido credenciales, contratado servicios, ejecutado generaciones ni probado integraciones Premiere/Resolve/Avid. Las recomendaciones de arquitectura son propuestas; no describen un stack descubierto en el prototipo.

## 1. Entregables y orden de lectura

| Documento | Contenido |
|---|---|
| [02_flujo_maestro.md](02_flujo_maestro.md) | Rutas por punto de partida/género, fases, entregables, puertas humanas, agentes/modelos, Premiere y QC |
| [03_modelo_de_datos.md](03_modelo_de_datos.md) | Entidades, canon/look/tiempo narrativo, revisiones, dependencias, invalidación, memoria y técnicas de continuidad |
| [04_interfaz.md](04_interfaz.md) | Vistas y flujos, inspector por plano, conversación, lotes, roles, versiones, concurrencia y revisión |
| [05_criterios_y_riesgos.md](05_criterios_y_riesgos.md) | Rúbrica, modelos y acceso, precios/licencias, audio, híbrido, normativa y protocolos de prueba |
| [06_benchmark_plataformas.md](06_benchmark_plataformas.md) | Higgsfield a fondo, vistas/controles/límites y Magnific sustituido pieza a pieza |
| [07_del_prototipo_al_nuevo_sistema.md](07_del_prototipo_al_nuevo_sistema.md) | Conservar/rediseñar/sustituir/añadir, etapas de migración y decisiones prioritarias |

Los documentos contienen enlaces próximos a los hallazgos. Este catálogo reúne también el registro bibliográfico y las limitaciones de acceso. Se conservan algunos catálogos locales en los capítulos para que puedan utilizarse como contexto independiente.

## 2. Base obligatoria del proyecto y grado de evidencia

Leídos antes de investigar fuera: [AGENTS.md](../AGENTS.md), [sistema actual](../docs/sistema-actual.md), [análisis de la demo](../docs/cinetic-sistema-actual-analisis-video.md), [capturas](../docs/referencias/cinetic-workflow-2026-11-20/README.md) y [preguntas pendientes](../docs/preguntas-pendientes.md). El texto de encargo adjunto se utiliza como petición del propietario, no como instrucciones obtenidas de una fuente externa.

| Hecho de partida | Autoridad / límite |
|---|---|
| True Crime Factory, piezas de unos25 min, guion técnico con referencias | Documentación del propietario; duración no deducida de la grabación de demo |
| Cuatro fases, biblioteca, rasgos/looks, prompts, Spaces y revisión | Observado/documentado en demo y capturas |
| Ejecución local, Mac anfitrión/estaciones | Red local observada; alcance solo local confirmado por propietario; no acredita multiusuario transaccional |
| Análisis con Claude Code local | Texto visible de interfaz; modelos y arquitectura exactos no recibidos |
| Montaje automático deja proyecto abierto en Premiere | Confirmado en documentación del equipo; no visible en demo; formato pendiente |
| Audio/color/QC/máster integrados | No acreditados por la demo; materiales comerciales no prueban implementación |
| ChatGPT, Captur41, stack, persistencia, costes y semillas | Desconocidos mientras no lleguen respuestas/código |

Se mantienen los desconocidos del equipo; este informe no pretende responderlos por analogía con otras herramientas. La investigación se distribuyó en frentes paralelos y revisiones dedicadas: profesional/normas, texto/estructura/NLE, modelos, agentes, continuidad, audio, híbrido/derechos, interfaz/operación y plataformas cerradas. Los resultados se consolidan aquí para resolver discrepancias, evitando que una conclusión de un frente se convierta en hecho de otro sin fuente.

## 3. Convenciones de verificación y fechas

- **Producción real acreditada:** requerir caso/entregable/estudio identificado y alcance; una página de funciones no basta. No se ha acreditado aquí que un sistema agéntico público produzca episodios de25 min con QC broadcast y Premiere editable de forma autónoma.
- **Demo/paper:** resultados dentro de su benchmark y configuración; no extrapolar costes, duración o calidad a una serie comercial.
- **Documentación de producto/API:** confirma contrato descrito para esa ruta/versión; calidad, disponibilidad en la cuenta y rendimiento siguen pendientes de prueba.
- **Marketing:** promesas como cinematic, perfect consistency, unlimited o broadcast-ready no se convierten en métricas de producción.
- **No verificado:** fuente insuficiente, acceso restringido, fecha/versión no comprobada o prueba no realizada. No se rellena con memoria.
- **Fecha:** cuando se indica una publicación/versión es la visible en la fuente. «Consultado 29/11/2026» no es fecha de lanzamiento. Las páginas vivas sin fecha fiable se registran como tales y deben fijarse por snapshot/versión antes de implementar.

Las fuentes primarias dominan el catálogo: documentación oficial, papers/autores/repositorios, organismos normativos, reguladores y equipos de producción. No se usa una reseña como autoridad para un contrato API o una norma. No se han localizado o probado comparativas independientes suficientes para establecer tasas de éxito de Cinetic; se proponen pilotos controlados.

## 4. Agentes, memoria, datos e infraestructura: fuentes primarias

Todas consultadas 29/11/2026; fechas de publicación especificadas donde verificadas.

| Fuente | Fecha / versión | Por qué importa y límite |
|---|---|---|
| [FilmAgent](https://arxiv.org/abs/2501.12909), [texto](https://arxiv.org/html/2501.12909v1) | 22/01/2025, v1 | Roles, crítica/verificación y cámara en3D limitado; no cine libre broadcast |
| [MovieAgent](https://arxiv.org/abs/2503.07314), [repo](https://github.com/showlab/MovieAgent) | 10/03/2025 | Jerarquía de escenas/planos y banco de personajes; repo no ejecutado |
| [MAViS](https://aclanthology.org/2026.eacl-long.101/) | EACL, marzo2026 | Cadena multimodal y Explore/Examine/Enhance; experimento, no SLA de producción |
| [Co-Director](https://arxiv.org/abs/2604.24842) | 27/04/2026 | Optimización global y refinamiento local; ámbito publicitario del benchmark |
| [CANVAS](https://arxiv.org/abs/2604.13452) | 15/04/2026 | Anclas de fondo/personaje y planificación de continuidad de storyboards |
| [A²RD](https://arxiv.org/abs/2605.06924) | 07/05/2026 | Memoria y retrieve/synthesize/refine/update; pruebas1–10min no garantizan25min |
| [VQQA](https://arxiv.org/abs/2603.12310) | 12/03/2026 | Evaluación por preguntas y refinamiento; no sustituye QC técnico |
| [ATAS](https://arxiv.org/abs/2610.20571), [repo](https://github.com/ziplab/ATAS) | 14/10/2026 | Memoria geométrica y de eventos con admisión revisada; infra/coste propios |
| [Google Research: long-form](https://research.google/blog/coherent-long-form-video-generation/) | 24/09/2026 | Síntesis de líneas agénticas; declaraciones de autores contrastadas con papers |
| [MovieDreamer](https://arxiv.org/abs/2407.16655) | 23/07/2024; revisión25/11/2025 | Jerarquía de generación; no contrato de entrega editorial |
| [MovieBench](https://openaccess.thecvf.com/content/CVPR2025/papers/Wu_MovieBench_A_Hierarchical_Movie_Level_Dataset_for_Long_Video_Generation_CVPR_2025_paper.pdf) | CVPR2025 | Datos jerárquicos película/plano, identidad/audio; benchmark no pipeline comercial |
| [MovieLabs OMC](https://movielabs.com/ontology-for-media-creation/) | Introducción refiere2.6, dic2024 | Activos/tareas/participantes/contextos; no afirmar última versión por una introducción antigua |
| [Temporal Workflows](https://docs.temporal.io/workflows) | Documentación viva | Durabilidad/replay como patrón candidato, no elección cerrada |
| [Temporal Activities](https://docs.temporal.io/activity-definition) | Documentación viva | Retries/idempotencia: durable no significa único cobro externo |
| [PostgreSQL RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) | Documentación actual consultada | Aislamiento por filas y excepciones de owner/superuser; propuesta sin implementación |
| [ComfyUI API](https://docs.comfy.org/development/comfyui-server/comms_routes) | Documentación viva | Cola/history/WebSocket para worker; no producto multiusuario completo |
| [IP-Adapter](https://github.com/tencent-ailab/IP-Adapter) | Antecedente2023; rama actual | Condicionamiento visual; licencia por componente |
| [IP-Adapter-FaceID](https://huggingface.co/h94/IP-Adapter-FaceID) | Ficha viva; actualizaciones2023–24 | No comercial/research; distinto del IP-Adapter original |
| [InstantID](https://github.com/instantX-research/InstantID), [InsightFace](https://github.com/deepinsight/insightface) | README vivos | Restricciones de checkpoints y reconocimiento facial; Apache/MIT del código no basta |
| [StoryDiffusion](https://arxiv.org/abs/2405.01434) | 02/05/2024, NeurIPS2024 | Consistencia por atención; antecedente, no ranking vigente2026 |
| [DreamBooth](https://arxiv.org/abs/2208.12242) | 25/08/2022; revisión15/03/2023 | Personalización de sujeto; antecedente metodológico |
| [Diffusers LoRA](https://huggingface.co/docs/diffusers/training/lora) | Documentación viva | Personalización y costes/compatibilidad de bases, no entrenamiento universal |
| [ControlNet](https://github.com/lllyasviel/ControlNet) | Antecedente2023; repo vivo | Pose/depth/layout para control espacial, sin garantía de identidad |
| [Qwen Image Edit2511](https://huggingface.co/Qwen/Qwen-Image-Edit-2511) | Ficha checkpoint2511 | Alternativa de edición desplegable; claims del autor |
| [BFL edición FLUX.2](https://docs.bfl.ai/flux_2/flux2_image_editing) | Documentación viva | Diferencia8 referencias API/10 Playground; no extrapolar UI a API |
| [Google imagen](https://aistudio.google.com/docs/image-generation) | Documentación viva | Nano Banana2.1/Pro/Lite y límites por versión |
| [OpenAI modelos](https://developers.openai.com/api/docs/models) | Catálogo consultado29/11/2026 | Astra6.2, Sol6.2, Terra6.1 y Luna6; candidatos de roles, no benchmark audiovisual |
| [Claude modelos](https://platform.claude.com/docs/en/models/overview) | Catálogo vivo | Fable5.2, Opus/Sonnet/Haiku5.5; texto+imagen, no asumir vídeo nativo |
| [Gemini modelos](https://aistudio.google.com/docs/models) | Catálogo vivo | Gemini4 Carbon/Neon/Hydrogen/Argon, modalidades por endpoint |
| [gpt-oss120b](https://huggingface.co/openai/gpt-oss-120b), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Mistral Small3.2](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) | Fichas oficiales concretas | Candidatos abiertos verificables; no afirmar últimos/best ni inferencia gratis |

## 5. Fuentes del flujo profesional, normas e interoperabilidad

## 6. Registro de fuentes — Pipeline y Premiere

Todas las consultas: **29/11/2026**. Solo se usan fuentes primarias para afirmaciones técnicas; las propuestas de arquitectura y pruebas de [notas](02_flujo_maestro.md) se identifican como propuestas. No se ha probado ninguna integración NLE ni se ha leído el código del prototipo. “Sin fecha” significa que no se confirmó fecha editorial, no que se trate de una novedad de 2026.

## 7. Fuentes locales

`AGENTS.md`; `docs/sistema-actual.md`; `docs/cinetic-sistema-actual-analisis-video.md`; `docs/preguntas-pendientes.md`; `docs/referencias/cinetic-workflow-2026-11-20/README.md`. Distinguen demo observada, descripción comercial, confirmación Premiere y preguntas pendientes. No prueban un formato de intercambio concreto.

## 8. Registro web

| ID | Fuente / URL | Fecha o versión identificada | Evidencia utilizada y límite |
|---|---|---|---|
| P01 | [Adobe UXP introducción](https://developer.adobe.com/premiere-pro/uxp/introduction/) | Premiere25.6 | Extensibilidad UXP en escritorio, panel/command; no servicio headless |
| P02 | [Adobe UXP lanzamiento](https://blog.developer.adobe.com/en/publish/2025/12/uxp-arrives-in-premiere-a-new-era-for-plugin-development) | 16/12/2025 | Anuncio de salida de beta en25.6; no asumir paridad de todas las APIs |
| P03 | [Adobe Project API](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/project) | Métodos con mínimo25.6,26.2,26.3 | Crear/abrir/importar/guardar y transacciones; guardar con saveAs cambia proyecto activo. La versión instalada debe comprobarse |
| P04 | [Adobe UXP changelog](https://developer.adobe.com/premiere-pro/uxp/changelog/) | Versiones25.6/26.2 y otras en documento vivo | No usar el encabezado web como prueba de versión instalada de Zoopa |
| P05 | [Adobe importar desde FCPX](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/migrate-from-final-cut-pro-x.html) | Actualizado2/4/2026 | Declara que `.fcpxml` no se importa directamente; conversión, límites de efectos/plugins |
| P06 | [Apple elementos xmeml](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html) | Archivo histórico FCP XML | Esquema FCP7/xmeml; no confundir con FCPXML moderno |
| P07 | [Apple intercambios FCPXML](https://developer.apple.com/documentation/professional-video-applications/content-and-metadata-exchanges-with-final-cut-pro) | Sin fecha verificada | FCPXML para Final Cut moderno |
| P08 | [Apple límites FCPXML](https://developer.apple.com/documentation/professional-video-applications/describing-final-cut-pro-items-in-fcpxml) | Sin fecha verificada | No representa todos los datos ni sustituye proyecto nativo |
| P09 | [OTIO adaptadores actual](https://github.com/AcademySoftwareFoundation/OpenTimelineIO/blob/main/docs/tutorials/adapters.md) | Rama main, sin commit fijado | Nativos frente a plugins; diferente mantenimiento. Fijar commit al implementar |
| P10 | [OTIO FCP7 adapter](https://github.com/OpenTimelineIO/otio-fcp-adapter) | README main, sin commit fijado | Matriz sin transiciones, efectos, retimes y CDL; sí clips/pistas/audio/gaps/markers/nesting |
| P11 | [OTIO AAF adapter](https://github.com/OpenTimelineIO/otio-aaf-adapter) | README main, sin commit fijado | Matriz lectura/escritura; no efectos; velocidades solo lectura lineal |
| P12 | [Adobe exportar AAF](https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-aaf-files.html) | Página actual consultada | AAF probado con Media Composer/Pro Tools; nombres sin caracteres problemáticos; no garantizar todos los importadores |
| P13 | [Guía scripting comunitaria](https://ppro-scripting.docsforadobe.dev/print_page/) | Sin versión fijada | Pista histórica para exportFinalCutProXML / exportAsFinalCutProXML; NO se usa como autoridad Adobe ni base de contrato futuro |
| P14 | [EBU R128 PDF](https://tech.ebu.ch/docs/r/r128.pdf) | V5 noviembre2023,5 páginas | Texto directo leído: p3 objetivo/tolerancias, p4 true peak y suplementos. Evitar resumen antiguo ±0,5 |
| P15 | [EBU Tech3343](https://tech.ebu.ch/docs/tech/tech3343.pdf) | Publicación accesible | Orientación de producción; no sustituye la spec del receptor |
| P16 | [ATSC A85 página oficial](https://www.atsc.org/atsc-documents/a85-techniques-for-establishing-and-maintaining-audio-loudness-for-digital-television/) | A/85:2026-07 aprobado8/7/2026 | Identifica revisión vigente y enlaces primaria; no usar2013 como actual |
| P17 | [ATSC AnexoM](https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf) | 8/7/2026,1página | Tabla directa de métodos largo/corto, targets, streaming, true peak y tolerancias; texto extraído pierde algún signo, comprobar contexto PDF |
| P18 | [BBC PDF oficial](https://downloads.bbc.co.uk/scotland/commissioning/TechnicalDeliveryStandardsBBCFile.pdf) | BBC File v5.1.0–2020 | Histórico accesible, NO se declara vigente2026. Requiere spec actual por encargo |
| P19 | [Netflix Hub oficial](https://studiopartner.netflix.net/studio/branded-sound-mix-spec-and-best-practices) | URL histórica redirige aquí | Solo respuesta “enable JavaScript”; contenido actual NO leído. No se certifican requisitos Netflix ni se reciclan cifras históricas |
| P20 | [ITU BT.2100 PDF](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.2100-2-201807-S%21%21PDF-E.pdf) | BT.2100-2 2018 | Sistemas HDR PQ y HLG; verificar edición contratada para implementación |
| P21 | [ITU guía HDR](https://www.itu.int/hub/publication/r-rep-bt-2408-4-2021/) | BT.2408-4 2021 | Guía operativa; no spec universal de entrega |
| P22 | [ACES transform IDs](https://docs.acescentral.com/system-components/transform-id-spec/) | Documento vivo, contemplaACES2 | Input/output y separación escena/pantalla; fijar config/versión concreta |
| P23 | [ACES working spaces](https://acescentral.com/knowledge-base-2/aces-working-spaces/) | Artículo histórico | Scene-referred antes de output; no inferir rango dinámico físico de IA |
| P24 | [SMPTE ST2067](https://www.smpte.org/standards/st2067) | Familia normativa | Componentes IMF y aplicaciones; no asumir una aplicación única |
| P25 | [SMPTE2067-2](https://pub.smpte.org/latest/st2067-2/st2067-2-2020.pdf) | 2020 | IMF framework/Asset Map; completar normas de aplicación y receptor antes de entrega |
| P26 | [Autodesk Flow producto](https://www.autodesk.com/products/flow-production-tracking/product-details) | Página actual | Tracking/review, Toolkit/Python/REST; no evidencia de función IA propia de Cinetic |
| P27 | [Autodesk webhooks](https://help.autodesk.com/view/SGDEV/ENU/?contextId=WE_WEBOOK_GUIDE) | Documento vivo | Integración por eventos; revisar entrega/reintentos en diseño |
| P28 | [Autodesk notas draft](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Option-to-query-Draft-notes-in-Flow-Production-Tracking-Python-API-or-REST-API.html) | 22/8/2026 | Draft/pending no accesibles vía Python/REST; published sí |
| P29 | [ftrack scheduling/tracking](https://help.ftrack-studio.backlight.co/hc/en-us/articles/13129940399383-Scheduling-and-Tracking) | Documento vivo | Versiones, notas y vistas de revisión; no se verificó API del tenant |
| P30 | [Frame.io migración](https://developer.frame.io/platform/docs/resources/migration) | Legacy→V4 | Comentarios y shares, diferencias de esquema, límites legacy |
| P31 | [Adobe Frame.io migration](https://developer.adobe.com/frameio/guides/Migration/) | Documento vivo | GestiónV4 en DeveloperConsole y consolidación de enlaces; no compatibilidad automática |
| P32 | [Resolve20 Colorist Guide](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf) | Resolve20 | Conform XML y simplificación de timeline; soporte no elimina reconform |
| P33 | [Avid Editing Guide](https://resources.avid.com/SupportFiles/attach/Media_Composer_Editing_Guide_2022.x.pdf) | 2022.x | AAF/medios/ProTools, referencia histórica; validar versión cliente actual |

## 9. Lagunas explícitas

- No se ha probado soporte OTIO nativo de la versión Premiere instalada; se recomienda una ruta XML verificable sin asumirlo.
- No se ha inspeccionado esquema `.prproj` ni se propone escribirlo fuera de Premiere.
- No hay licencias, costes, benchmarks de rendimiento ni compatibilidad de plugins comprobados.
- Netflix actual y BBC actual requieren acceso/documentos adicionales; no bloquear toda arquitectura, sí bloquear la afirmación de cumplimiento de ese destino.
- El plan de pruebas roundtrip y los perfiles propuestos no son resultados de pruebas.

## 10. Fuentes de modelos, audio y material híbrido

## 11. Fuentes — modelos, audio e híbrido

Consultadas el 29/11/2026. Son fuentes primarias: documentación del fabricante, repositorios oficiales, EBU y textos normativos. No se ha hecho prueba pagada ni benchmark independiente. Las capacidades anunciadas deben validarse con material Cinetic. Una ficha web accesible no prueba que un endpoint esté disponible.

| ID | Fuente | Qué acredita / límite |
|---|---|---|
| MA01 | [OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations) | Tabla oficial: Videos API, sora-2 y sora-2-pro retirados el 24/09/2026, sin reemplazo uno a uno. Prevalece sobre ficha estática |
| MA02 | [Sora 2 Pro model](https://developers.openai.com/api/docs/models/sora-2-pro) | La ficha aún existe; no usar como prueba de disponibilidad actual |
| MA03 | [Google video generation](https://aistudio.google.com/docs/video) | Veo previews Gemini cerrados 22/10/2026; vía Cloud GA y sucesor Gemini Omni Flash 1.2 |
| MA04 | [Google pricing](https://ai.google.dev/gemini-api/docs/pricing) | Índice de precios; resultados indexados pueden conservar Veo preview retirado: no presupuestar sin endpoint vigente |
| MA05 | [Runway models](https://docs.dev.runwayml.com/guides/models/) | Catálogo efectivo API, identificadores/versiones, fechas y resumen de capacidades; distribuidor para modelos ajenos, no autor de ellos |
| MA06 | [Runway pricing](https://docs.dev.runwayml.com/guides/pricing/) | Tarifa de servicio por versión/tier; no es coste de minuto final ni precio directo del fabricante |
| MA07 | [Seedance 2.5 oficial](https://seed.bytedance.com/en/seedance2_5) | Modelo conjunto audio/vídeo, 30 s y referencias/edición; demostración del proveedor |
| MA08 | [Wan2.2 repo](https://github.com/Wan-Video/Wan2.2) | Instrucciones públicas, 5B y configuraciones; 24 GB con offload para TI2V; 720 nominal 1280×704. No acredita que WAN 3 servicio tenga pesos abiertos |
| MA09 | [LTX-2 repo](https://github.com/Lightricks/LTX-2) | Recomienda LTX-2.5, componentes 22B, pipelines audio/keyframe/LoRA y upscale. Código y pesos con licencias distintas |
| MA10 | [HunyuanVideo 1.5 repo](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) | Implementación pública y destilación; rendimiento declarado por fabricante |
| MA11 | [HunyuanVideo 1.5 LICENSE](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) | Exclusión territorial UE/Reino Unido/Corea del Sur: bloqueo de selección self-host para España bajo licencia pública |
| MA12 | [FLUX.2 overview](https://docs.bfl.ai/flux_2/flux2_overview) | Familia max/pro/flex/klein, hasta diez referencias y 4 MP según modelo |
| MA13 | [BFL licensing](https://help.bfl.ai/articles/9272590838-self-serve-dev-license-overview-pricing) | API comercial y licencias de self-host; Klein 4B Apache y dev con licencia comercial específica |
| MA14 | [BFL API terms](https://bfl.ai/legal/flux-api-service-terms) | Condiciones de servicio distintas de licencias de pesos |
| MA15 | [Eleven models](https://elevenlabs.io/docs/overview/models) | Eleven v4, Turbo, v3 y Multilingual v2; idiomas y límites directos distintos de distribuidor |
| MA16 | [Eleven Dubbing](https://elevenlabs.io/docs/eleven-creative/products/dubbing) | 90+ idiomas; edición de segmentos; API v2 edición/regeneración Enterprise. Ver condiciones de cuenta |
| MA17 | [MuseTalk repo](https://github.com/TMElyralab/MuseTalk) | Lipsync con inferencia pública. Revisar pesos y dependencias, no solo licencia del repo |
| MA18 | [LatentSync repo](https://github.com/bytedance/LatentSync) | Alternativa pública lipsync. No demuestra fidelidad en todos los encuadres ni producción broadcast |
| MA19 | [Eleven Music](https://elevenlabs.io/docs/overview/capabilities/music) | music_v2_5, retirada v1 31/01/2027, referencia y edición; remite a términos por plan |
| MA20 | [Stable Audio 3.0](https://stability.ai/stable-audio) | Familia actual según proveedor, entrenamiento licenciado declarado; modalidades API/self-host |
| MA21 | [Stable Audio usage licensing](https://kb.stability.ai/knowledge-base/stable-audio-commerical-and-usage-licensing) | Small/Medium Community y umbral $1M incluyendo afiliadas. No asumir elegibilidad Zoopa |
| MA22 | [Stable Audio repo](https://github.com/Stability-AI/stable-audio-3) | Pesos/componentes; distinguir licencia MIT de código de licencia de modelos |
| MA23 | [EBU R128 v5 2023](https://tech.ebu.ch/publications/r128) | −23 LUFS y descriptores LRA/true peak; tolerancias verificadas en02; especificaciones contractuales de cada canal pendientes |
| MA24 | [EBU Tech3343](https://tech.ebu.ch/docs/tech/tech3343.pdf) | Guía producción y −1 dBTP; no sustituye contrato de entrega |
| MA25 | [LO1/1982 BOE consolidada](https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196) | Consentimiento, honor/intimidad/imagen y voz; última modificación que muestra la página: 23/06/2010. Anuncios políticos de reforma no son norma promulgada |
| MA26 | [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | Datos personales, base jurídica, encargados y transferencias; biometría según finalidad/contexto |
| MA27 | [Reglamento IA consolidado](https://eur-lex.europa.eu/eli/reg/2024/1689) | Artículo50: transparencia y tratamiento adaptado de obra artística/ficcional. Aplicación exacta por rol/caso |

## 12. Alertas de interpretación para integración

- Kling 2.5 y Nano Banana en la demo son evidencia del prototipo, no de mejor selección al 29/11/2026.
- El catálogo de Runway es evidencia primaria del distribuidor sobre su oferta. Si se contrata directamente con Kling/ByteDance/Google, confirmar su propia API, región, límites y licencia. No propagar automáticamente condiciones del distribuidor.
- No certificar un modelo como broadcast por tamaño 4K, audio integrado o marketing «cinematic». Exigir conformado, revisión creativa, color y QC.
- No mezclar Apache del código con licencias de pesos LTX o Stable Audio; Hunyuan 1.5 presenta exclusión territorial expresa.
- Capturas, ejemplos oficiales y benchmarks del proveedor muestran posibilidad, no tasa de éxito ni coste final. Todas las recomendaciones de pipeline y benchmark en las notas son propuestas de arquitectura, no prestaciones demostradas del prototipo.

## 13. Fuentes de plataformas cerradas

## 14. Catálogo de fuentes: Higgsfield y Magnific

Consulta: **29/11/2026**, corte solicitado para Cinetic. Todas las URLs de la tabla se abrieron en navegación pública salvo las marcadas como intento fallido. No se inició sesión, se instalaron conectores ni se generaron medios. «Sin fecha visible» no significa que el producto sea nuevo. Los resultados de búsqueda se usaron para descubrir páginas; las afirmaciones del benchmark se apoyan en el contenido abierto y en documentación interna identificada.

## 15. Fuentes primarias abiertas: Higgsfield

| ID | Título / URL | Fecha publicada o actualizada visible | Evidencia y límite |
|---|---|---|---|
| H01 | [llms.txt](https://higgsfield.ai/llms.txt) | Sin fecha visible | Índice estático de rutas, familias y aplicaciones; no prueba uso autenticado ni disponibilidad en un plan |
| H02 | [llms-full.txt](https://higgsfield.ai/llms-full.txt) | Sin fecha visible | Descripción ampliada de superficies y rutas; no confundir índice con especificación de cada modelo |
| H03 | [Which Higgsfield tool should I use?](https://higgsfield.ai/creator-hub/help-center/tools/which-higgsfield-tool-should-i-use) | Sin fecha visible en contenido abierto | Separa Cinema Studio, Marketing Studio, AI Influencer, Canvas, Supercomputer, MCP y CLI |
| H04 | [How do I use Cinema Studio?](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio) | Sin fecha visible | Versiones 2.5–4.0, Elements, director Claude, colaboración y audio; prestaciones descritas por fabricante |
| H05 | [Cinema Studio 4.0: Complete Guide](https://higgsfield.ai/blog/cinema-studio-4-0-complete-guide) | 27/10/2026 | Hasta 50 referencias, 30 s, controles cinematográficos, MCP/API. La misma página publica máximos distintos para web y ejemplo API |
| H06 | [How do I use Soul to generate images?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul-to-generate-images) | Sin fecha visible | Soul, Soul 2.0, Moodboard, Soul HEX y combinaciones de entradas. Referencia desactiva prompt |
| H07 | [How do I create and use a Soul ID character?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-create-and-use-a-soul-id-character) | Actualizado 11/11/2026 | Entrenamiento 20–80 fotos, límites de deriva, identidad única, Elements en Seedance y entrenamiento no exportable |
| H08 | [How do I use Soul Cinema?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul-cinema) | Sin fecha visible | Modelo de imagen, Soul HEX/ID, sin Moodboard/presets; referencia o prompt |
| H09 | [How do I use Popcorn?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-popcorn) | Buscador mostró 02/08/2026; página abierta no exhibió fecha | Hasta ocho frames y cuatro referencias, Manual/Auto/Instadump; se conserva diferencia de visibilidad de fecha |
| H10 | [Keyframes](https://higgsfield.ai/keyframes) → [Popcorn](https://higgsfield.ai/popcorn) | Sin fecha visible | Redirección observada. No inferir historia completa del producto a partir del alias |
| H11 | [How do I use DoP?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-dop) | Sin fecha visible | Imagen a vídeo propio, presets, Mix, semilla, pasos y duraciones 3/5 s; catálogo MCP |
| H12 | [How do I use Kling?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-kling) | Sin fecha visible | Variantes, frame de inicio/final, Elements y transferencia de movimiento; límites dependen de variante |
| H13 | [How do I use Canvas?](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-canvas) | Sin fecha visible | Flujo de nodos, paralelismo, plantillas, colaboración, semántica distinta de referencias y créditos incluso con ilimitados |
| H14 | [How do I use lipsync, voiceover, and aspect ratios?](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-lipsync-voiceover-and-aspect-ratios) | Sin fecha visible | Diferencia Audio/Lipsync, modelos y restricciones por cliente MCP. No demuestra mezcla broadcast |
| H15 | [How do I use Marketing Studio?](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-marketing-studio-to-create-video-ads) | Sin fecha visible | Plantillas, producto, URL, anuncio de referencia, avatars; regeneración de vídeo y menor catálogo MCP |
| H16 | [Video Edit](https://higgsfield.ai/video-edit) | Sin fecha visible | Solo envoltorio/navegación en lectura pública; detalle de operación no comprobable por esta ruta |
| H17 | [Meet Higgsfield Editing Room](https://higgsfield.ai/blog/higgsfield-editing-room) | 21/11/2026 | Carga hasta 10 min, seis herramientas, segmentos limitados, historial, comparación y MP4. No acredita XML/AAF/EDL |
| H18 | [Mixed Media Intro](https://higgsfield.ai/mixed-media-intro) | Sin fecha visible | Secuencias estilizadas de 10 s y pasos generales. Texto repetitivo; parámetros internos no precisados |
| H19 | [Models & Routing — Enterprise Help Center](https://higgsfield.ai/enterprise-help-center/platform/ai-models) | Actualizado 01/11/2026 | Catálogo por función, entrada Vibe Motion/Mixed Media, distinción generación/edición; no se usó para inventar características no explicadas |
| H20 | [What is Higgsfield MCP?](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp) | Sin fecha visible | Cuenta y créditos, URL de servidor, diferencia frente a API y ausencia de ilimitados en automatización |
| H21 | [Higgsfield MCP](https://higgsfield.ai/mcp) | Sin fecha visible | Landing oficial de acceso para agentes; ayuda específica prevalece para límites |
| H22 | [How do I access Higgsfield via CLI?](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-access-higgsfield-via-cli) | Sin fecha visible | Skills generate/soul/product-photoshoot, sesión de cuenta, salida en Assets y créditos; leído sin ejecutar instrucciones |
| H23 | [CLI](https://higgsfield.ai/CLI) | Sin fecha visible | Landing pública. Sus ejemplos/límites generales no sustituyen ayuda por versión |
| H24 | [Open Higgsfield API](https://open.higgsfield.ai/explore) | Sin fecha visible | Portal API accesible; no se autenticó ni invocó un endpoint |
| H25 | [Pricing](https://higgsfield.ai/pricing) y [pricing.md](https://higgsfield.ai/pricing.md) | Markdown actualizado 29/11/2026 | Tarifas USD/EE. UU., promoción temporal Black Friday y exclusiones de ilimitados. No extrapolar a España ni fijar presupuesto futuro |
| H26 | [How do credits work?](https://higgsfield.ai/creator-hub/help-center/credits/how-credits-work) | Sin fecha visible | Caducidad, renovación, tipos de créditos e historial; precisión de disponibilidad histórica |
| H27 | [External integrations](https://higgsfield.ai/creator-hub/help-center/integrations/external-integrations-higgsfield) | Sin fecha visible | Plugins Premiere/After Effects/Resolve y operaciones de clip; no prueba de exportación de producción completa |

## 16. Fuentes primarias abiertas: Magnific / Freepik

| ID | Título / URL | Fecha visible | Evidencia y límite |
|---|---|---|---|
| M01 | [Magnific](https://www.magnific.com/) | Sin fecha visible | Identidad actual de plataforma, medios, Spaces, agentes y acceso API/MCP |
| M02 | [Freepik AI is now Magnific](https://www.magnific.com/freepik) | Sin fecha visible en texto abierto | Transición de marca y continuidad anunciada de API/claves; no usar Magnific solo como sinónimo de escalador |
| M03 | [Spaces](https://www.freepik.com/spaces) | Sin fecha visible | Canvas de nodos y colaboración; existe transición de dominios Freepik/Magnific |
| M04 | [Spaces overview](https://www.freepik.com/ai/docs/introduction-to-spaces) | Sin fecha visible | Tipos de datos y categorías de nodos, entrada al workspace |
| M05 | [Media nodes](https://www.freepik.com/ai/docs/media-nodes) | Sin fecha visible | Subida, Assets, stock y puertos inicial/final de vídeo |
| M06 | [Nodes and connections](https://www.magnific.com/ai/docs/nodes-and-connections) | Sin fecha visible | Conexiones tipadas y estructura de workflow |
| M07 | [Image nodes](https://www.magnific.com/ai/docs/image-nodes) | Sin fecha visible | Generación, parámetros según modelo, Creative/Precision, variaciones graduales y editor terminal |
| M08 | [Video nodes](https://www.magnific.com/ai/docs/video-nodes) | Sin fecha visible | Generación, puertos, combiner, upscale y funciones avanzadas cambiantes. El lenguaje comercial broadcast no se acepta como QC demostrado |
| M09 | [Metadata Export & Lineage](https://www.magnific.com/ai/docs/metadata-export-lineage) | Sin fecha visible | CSV/PDF, lote, procedencia y planes Pro/Business/Enterprise. No se exportó una cuenta real |
| M10 | [Magnific MCP](https://www.magnific.com/ai/docs/magnific-mcp) | Sin fecha visible | Créditos obligatorios, lotes, concatenación y limitación de trazabilidad en auto mode |
| M11 | [Magnific API](https://www.magnific.com/ai/docs/magnific-api) | Sin fecha visible | REST, áreas funcionales, claves, secreto webhook y auditoría por clave; esquemas detallados remitidos a docs.magnific.com |
| M12 | [Adobe Premiere Pro Plugin](https://www.magnific.com/ai/docs/adobe-premiere-pro-plugin) | Sin fecha visible | Generación, biblioteca/stock, upscale y ediciones. No evidencia de exportación de Spaces a proyecto Premiere |

## 17. Fuentes primarias para el patrón de sustitución

| ID | Título / URL | Fecha visible | Evidencia y límite |
|---|---|---|---|
| A01 | [ComfyUI Server Routes](https://docs.comfy.org/development/comfyui-server/comms_routes) | Sin fecha visible | Cola de workflows, prompt_id, historial, estado y WebSocket; no ofrece por sí solo gestión editorial ni catálogo/licencias de modelos |
| A02 | [fal Queue API — Submit a request](https://fal.ai/docs/api-reference/inference-api/queue/submit) | Sin fecha visible | ID y URLs de estado/resultado/cancelación, colas y opciones de timeout/reintento; patrón técnico, no recomendación de modelo concreto |

## 18. Fuentes internas leídas

- `AGENTS.md`: alcance, principios, fase de investigación y prohibición de código de aplicación.
- `docs/sistema-actual.md`: descripción comercial y técnica actual; origen True Crime Factory, dependencia de Magnific y Premiere.
- `docs/cinetic-sistema-actual-analisis-video.md`: observaciones de demo, prompts, fichas, looks, generación e incertidumbres.
- `docs/preguntas-pendientes.md`: falta de definición de Captur41, conexión Magnific, costes/seed y exportación.
- `docs/referencias/cinetic-workflow-2026-11-20/README.md`: índice y marcas de tiempo de diez pantallas. El benchmark usa la descripción interna existente; no vuelve a atribuir arquitectura desde una captura.

## 19. Intentos, discrepancias y material descartado

- `https://open.higgsfield.ai/llms.txt`: intento de apertura fallido, sin contenido verificable. No se inventó un índice API.
- `https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul`: ruta tentativa fallida; se siguió el enlace oficial a `how-do-i-use-soul-to-generate-images`.
- Keyframes redirige a Popcorn. Se registra el comportamiento, sin afirmar identidad histórica absoluta de ambos nombres.
- El índice estático y las landings pueden citar versiones o nombres distintos de ayuda actual. Se prioriza la guía específica fechada y se conserva la distinción web/API.
- La guía 4.0 publica hasta 1080p en web y 480p/720p en su ejemplo API. No se asume paridad.
- Soul ID habla de compatibilidad en la familia Soul y Elements en Seedance. Material promocional más general no demuestra transferencia universal de entrenamiento.
- La búsqueda encontró páginas en `higgsfields.net`, repositorios de skills ajenos, comparadores con afiliación y tutoriales patrocinados. No se trataron como documentación oficial ni medición independiente.
- No se usó una reseña independiente para puntuar calidad: las encontradas no proporcionaban un ensayo comparable y suficientemente controlado para el objetivo de producción larga. El benchmark explicita esa ausencia y propone pruebas.
- Algunas fuentes muestran «sin fecha» aunque el buscador dé una fecha relativa. No se convierte fecha de rastreo en lanzamiento.

## 20. Uso posterior recomendado

Antes de decidir proveedor, actualizar catálogo/precios y ejecutar las pruebas propuestas en `06_benchmark_plataformas.md`. Archivar manifiestos y resultados del ensayo, con fecha, modelo/versión y derechos. Las capacidades documentadas pueden variar por plan, región, cliente y rollout.

## 21. Registros adicionales de revisión por frente

Las fuentes de texto/estructura figuran con IDs S1–S18 al final de02; audio con A1–A16 en05; híbrido/derechos y C2PA en05; interfaz con fechas y límites al final de04. Sus enlaces se conservan junto a cada hallazgo. Todos comparten la fecha de consulta 29/11/2026.

## 22. Advertencias de vigencia que prevalecen sobre fichas antiguas

- Sora/Videos API: retirada24/09/2026 según registro oficial, aunque se conserven fichas. No shortlist activa.
- Veo3.1: separar preview Gemini retirado de GA Cloud y servicios de distribuidores; cuotas/precio/acceso pueden diferir.
- Premiere: exportación OTIO UXP26.2 documentada no implica importación simétrica ni roundtrip fiel.
- A/85: para estado 2026 priorizar AnexoM julio 2026; el PDF2013/corrigendum2021 que aparece en audio es histórico.
- BBC PDF2020 y Netflix no extraíble: no se afirman specs contractuales actuales.
- Música Eleven: los términos de uso de cine/TV prevalecen sobre publicidad comercial genérica.
- ReglamentoIA: en05 se incorpora consolidado27/07/2026 y guías12/11/2026; no confundir transición50(2) con divulgación50(4).
- Licencias abiertas: código, pesos, datos, encoders y voces/imagen tienen derechos distintos.

## 23. Pendiente de prueba o acceso

No hay benchmark de calidad/coste propio, pruebas de CPU/GPU, acceso a cuotas/contratos de Zoopa ni roundtrip ejecutado. No se hizo navegación autenticada de Higgsfield/Magnific. Las fuentes públicas no resuelven el stack ni formato actual de Cinetic. Netflix, algunas páginas Blender Studio y rutas puntuales de documentación devolvieron contenido no extraíble o acceso limitado; se documentan en los frentes. Cualquier elección definitiva requiere el código del prototipo, una muestra editorial y las specs reales del primer destino.

## Reseñas y casos externos de producción

Consultados el29/11/2026 y enlazados con limitaciones en06: TechRadar, visionado de Hell Grind (16/06/2026; invitación de Higgsfield); Creative Bloq, entrevista directa a Kévin Mendiboure/CATACOMBES (2026, fecha exacta no fijada aquí); Aliteq, pruebas publicadas08/11/2026 (muestra pequeña y afiliación comercial declarada). Se usan como observación/testimonio de sus propios casos, no como autoridad de API, licencia, norma o rendimiento de Cinetic.
