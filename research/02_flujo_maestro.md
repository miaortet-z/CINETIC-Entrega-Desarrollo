# 02 — Flujo maestro de Cinetic

Corte: 29/11/2026. Investigación y propuesta de arquitectura, sin implementar ni ejecutar modelos, integraciones NLE o pruebas pagadas. Fuentes y vigencia en [01](01_fuentes.md), datos/invalidación en [03](03_modelo_de_datos.md), operación en [04](04_interfaz.md), modelos/riesgos en [05](05_criterios_y_riesgos.md), plataformas en [06](06_benchmark_plataformas.md) y migración en [07](07_del_prototipo_al_nuevo_sistema.md).

## 1. Conclusión de diseño y estado de partida

La próxima versión debe ser un **sistema de producción y postproducción que coordina personas, decisiones, datos y modelos**, no un generador monolítico de películas ni una réplica del canvas de Magnific. El producto propio es la estructura de obra y continuidad, la autoridad de aprobación, el estado de trabajo y el acceso reproducible a materiales; los motores de generación son capacidades sustituibles.

Según el propietario y la documentación actual, el prototipo nació para True Crime Factory: piezas de unos 25 minutos, guion técnico validado y referencias, solo local, generación por Magnific y montaje automático que abre en Premiere. La demo confirma cuatro fases y biblioteca; **no muestra el montaje**. Se desconoce su formato real y buena parte del stack, persistencia, sincronización y trazabilidad: ver [preguntas pendientes](../docs/preguntas-pendientes.md). No confundir documentación comercial que menciona audio/grafismos con implementación de mezcla, color, QC y máster ya acreditada.

## 2. Entrar por cualquier punto sin borrar lo aprobado

| Punto de partida | Primer trabajo | Qué conservar / aprobación |
|---|---|---|
| Idea | Brief, investigación, conceptos, tratamiento, escaleta y guion literario | La persona elige dirección creativa y autoriza guion antes de cerrar cobertura |
| Guion literario sin imágenes | Parseo revisable, beats, cobertura, propuesta de personajes y mundo originales | Preservar texto; aprobar interpretación, diseños y guion técnico |
| Guion técnico completo | Importar texto/planos/referencias y cotejarlos, como el prototipo | Respetar IDs y decisiones validadas; corregir divergencias explícitamente |
| Material real del cliente | Inventario, derechos, metadatos, selección, transcripción y propuesta narrativa | Originales inmutables; confirmar qué puede alterarse y qué debe ser exacto |
| Mezcla de entradas | Resolver relaciones e inconsistencias y señalar huecos | Las partes aprobadas se fijan; las incompletas recorren solo fases necesarias |

No se exige rostro real como semilla de una ficción. La ruta original explora personaje/mundo/voz, selecciona anclas y construye una biblioteca antes de producir. La ruta factual mantiene documentación, identidad y reconstrucción separadas. Un mismo proyecto admite escenas reales, IA y híbridas.

```mermaid
flowchart TD
  A[Idea] --> B[Brief, tratamiento y guion literario]
  L[Guion literario] --> C[Análisis, beats y guion técnico]
  B --> C
  T[Guion técnico y referencias] --> D[Ingesta y cotejo]
  R[Material real] --> D
  D --> C
  C --> G1{Aprobación de intención y cobertura}
  G1 --> E[Biblia, fichas, rasgos fijos, looks y derechos]
  E --> F[Storyboard y animatic con audio temporal]
  F --> G2{Aprobación de diseño y ritmo}
  G2 --> P[Plan de producción por plano]
  P --> IA[Imagen aprobada y generación de vídeo]
  P --> RO[Rodaje y archivo real]
  P --> HY[Composición y material híbrido]
  VO[Voces, diálogo y timing] --> F
  VO --> IA
  IA --> SEL[Revisión y selección de tomas]
  RO --> SEL
  HY --> SEL
  SEL --> M[Montaje editable en Premiere]
  M --> G3{Picture lock}
  G3 --> VFX[VFX, online y color]
  G3 --> SO[Diálogo, música, SFX y mezcla]
  VFX --> QC[Versiones, subtítulos y QC]
  SO --> QC
  QC --> G4{Aprobación técnica, creativa y de entrega}
  G4 --> OUT[Máster, paquete editable y archivo]
  LIB[Biblioteca y estado del mundo versionados] -.-> E
  LIB -.-> IA
  LIB -.-> SEL
  IMP[Gestión de cambios e invalidación] -.-> C
  IMP -.-> M
  IMP -.-> QC
```

Las puertas son reversibles mediante revisión nueva. Picture lock no impide corregir: obliga a generar change list y revisar departamentos afectados. Música, sonido y VFX pueden empezar antes del lock con versiones temporales y dependencias claras.

## 3. Fase por fase: agentes, modelos candidatos y QC

Los modelos son candidatos documentados; no hay un ganador medido en material de Cinetic. Selección por endpoint, licencia, región, control y coste de segundo útil; no por prestigio. El inventario de [05](05_criterios_y_riesgos.md) contiene vigencia y límites.

| Fase | Entrada → salida | Agente/automatización y candidatos | Decisión humana / QC antes de continuar |
|---|---|---|---|
| Encargo | Brief, materiales y destinos → perfil versionado y presupuesto | Asistente de producción; LLM de coste moderado para preguntas/estructura | Productor confirma formato, audiencia, hechos, derechos y alcance |
| Desarrollo | Idea/documentación → concepto, biblia narrativa, guion | Guionista + editor crítico; Claude/GPT/Gemini de razonamiento según eval española | Dirección/editorial elige; fuentes factuales, duración, claridad y originalidad |
| Desglose | Guion → escenas, secuencias, beats, planos, entidades, cobertura | Extracción estructurada + validador determinista + planificador de realización | Sin pérdidas de texto; IDs; visible vs mencionado; continuidad y viabilidad |
| Arte y mundo | Rasgos/brief/referencias → fichas, looks, anclas y voz | Director de arte; Nano Banana/FLUX/Seedream/GPT Image documentados, o motor abierto licenciado | Selección de cast/mundo, multiángulo, escala, propiedad intelectual y rostros |
| Storyboard/animatic | Planos + fichas → boards y secuencia con timing y audio | Storyboard y montador; generador de imagen + herramientas editoriales | Eje, geografía, legibilidad 9:16, cobertura, ritmo, intención y presupuesto |
| Voz y actuación | Diálogo/directrices → tomas vocales y alineación | Director de voz + TTS/clonación autorizada/doblaje; Eleven/Qwen3-TTS y alternativas elegibles | Casting, acento, emoción, pronunciación, consentimiento y ritmo |
| Generación imagen | Anclas y shot specification → stills candidatos | Prompt compiler/adaptador y generador; revisión visual asistida | Identidad/props/layout/logo, encuadre y ausencia de errores; elegir imagen válida |
| Generación vídeo | Still aprobado + cámara/acción/audio → clips con handles | Adaptadores a motores vigentes; Veo GA/Omni/Kling/Seedance/Runway/Wan/LTX según ruta | Cámara, contacto/física, temporalidad, raccord, labios y rango útil; no confiar solo en scoring |
| Rodaje/archivo | Plan y fuentes reales → originales/proxies identificados | Ingesta, checksum, transcripción, matching y conform | Autorizaciones, metadatos, foco/exposición/sincro; origen de archivo claro |
| Híbrido/VFX | Placas y renders → composición/elementos finales | Roto/tracking/mattes, V2V controlado, compositor | Oclusión, sombra, reflejo, lente/grano, logos y fidelidad factual |
| Montaje | Selects + plan + audio → corte editable, iteraciones y lock | Agente montador propone; exportador/conector Premiere aplica | Montador y dirección deciden narrativa, trims y ritmo; comparación frame accurate |
| Color/online | Lock y originales → timeline conformada y renders | Transformaciones explícitas, colorista, herramientas de acabado | Interpretación real de color, raccord, gamut/niveles y monitorado adecuado |
| Sonido/música | Lock/cues/voz → DX/MX/FX, M&E, full mix | Spotting, compositor/diseñador, mezcla asistida y medidor | Derechos de TV/cine, inteligibilidad, emoción, espacialidad y loudness por destino |
| Versionado/QC | Finales y specs → variantes e informes | Transcodes, captions, verificadores y revisión humana | QA de archivo final completo, sincronía, derechos y ausencia de derivados obsoletos |
| Entrega/archivo | Aprobaciones → paquete y manifiesto inmutables | Empaquetado determinista, checksum y restauración | Productor/QC firman; abrir editable en otra estación y comprobar relink |

Un agente creativo propone, explica supuestos y consume contexto aprobado. Un worker de ejecución envía, espera, descarga y registra. Un validador mide campos/requisitos verificables. Ninguno reemplaza la firma humana de dirección, legal o final QC. El workflow de dependencias gobierna el proceso; un chat no es la base de datos.

## 4. Investigación de sistemas agénticos y consecuencias para Cinetic

| Referencia primaria y fecha | Qué demuestra en su ámbito | Criterio aprovechable / límite |
|---|---|---|
| [FilmAgent](https://arxiv.org/abs/2501.12909), 22/01/2025 | Equipo de guion/dirección/cámara con revisiones en espacios 3D virtuales | Separar roles y revisar entregables; no equivale a película fotorreal broadcast |
| [MovieAgent](https://arxiv.org/abs/2503.07314), 10/03/2025; [código](https://github.com/showlab/MovieAgent) | Planificación jerárquica y banco de personajes para escenas/planos | Descomponer capítulo→escena→plano; sus modelos/configuraciones no son shortlist actual automática |
| [MAViS](https://aclanthology.org/2026.eacl-long.101/), marzo2026 | Guion, diseño de plano, personaje, keyframe, animación y audio; Explore/Examine/Enhance | Artefactos intermedios inspeccionables; resultado experimental no acredita SLA, derechos o QC |
| [Co-Director](https://arxiv.org/abs/2604.24842), 27/04/2026 | Optimización global de dirección y refinamiento local, evaluación publicitaria | Explorar alternativas acotadas y corregir fallos; evitar loops creativos caros sin tope |
| [CANVAS](https://arxiv.org/abs/2604.13452), 15/04/2026 | Planificación consciente de continuidad, anclas de fondo y personajes | Memoria explícita de mundo y referencias aprobadas; no prometer continuidad perfecta |
| [A²RD](https://arxiv.org/abs/2605.06924), 07/05/2026 | Memoria multimodal y ciclo recuperar/sintetizar/refinar/actualizar en vídeos de 1–10min en benchmarks | Reutilizar anclas en retornos y no solo último frame; minutos de demo no son prueba de serie de25min |
| [VQQA](https://arxiv.org/abs/2603.12310), 12/03/2026 | Preguntas visuales y feedback para evaluación/refinamiento | QC creativo asistido con preguntas por intención; no sustituye medida de loudness/códec ni juicio final |
| [ATAS](https://arxiv.org/abs/2610.20571), 14/10/2026; [repo](https://github.com/ziplab/ATAS) | Escena geométrica y eventos indexados por tiempo, actualización validada | Separar memoria estática/dinámica y evitar contaminar canon con errores de generación; coste/infra adicionales |

Estas referencias son investigación, implementaciones de referencia y demos del autor. No se ha comprobado producción comercial broadcast, resolución de derechos de datasets ni robustez multiusuario de esos repositorios. Adoptar patrones y evaluarlos, no desplegar un paper como producto terminado. La [síntesis de Google Research del 24/09/2026](https://research.google/blog/coherent-long-form-video-generation/) reúne cuatro de estas líneas, pero sus claims deben leerse junto a sus papers y evaluaciones.

## 5. Política de LLM por rol

Catálogos oficiales consultados29/11/2026: [OpenAI](https://developers.openai.com/api/docs/models), [Claude](https://platform.claude.com/docs/en/models/overview), [Gemini](https://aistudio.google.com/docs/models). La siguiente asignación es una **hipótesis de evaluación**, no un benchmark propio:

- Planificador/editor de historias complejas: comparar GPT-6.2 Astra, Claude Opus5.5/Fable5.2 y Gemini4 Carbon. Valorar fidelidad a guion español, continuidad no local, recuperación de decisiones y estructura, no solo fluidez.
- Extracción/etiquetado masivo y routing: comparar variantes eficientes GPT-6 Luna, Claude Haiku5.5/Sonnet5.5 y Gemini4 Hydrogen/Argon; parser y JSON schema validan salidas y elevan ambigüedades.
- Revisión visual y comparación de planos: candidatos multimodales GPT-6.1 Terra, Gemini4 y Claude; entradas de vídeo/audio nativas dependen de cada API. No convertir «entiende imágenes» en «ve todos los frames con precisión».
- Adaptación de prompts y notas: modelo de coste moderado más plantillas versionadas y contrato de capacidades; pruebas por motor.
- Material sensible/local: candidato abierto de tamaño operable, por ejemplo gpt-oss20b/120b o familia Qwen/Mistral con ficha y licencia verificadas. No asumir visión en todo modelo abierto ni justificar una enorme infraestructura solo por sus pesos públicos.

Elegir por tasa de extracción correcta, errores graves por capítulo, calidad de español/diálogo, recuperación con evidencia, coste total, p95 de tiempo y privacidad. Guardar modelo y prompt de cada decisión automatizada; no registrar razonamiento interno privado como requisito: conservar justificación útil, evidencias, opciones y salida estructurada.

## 6. Diferencias con el prototipo y Higgsfield

Del prototipo se conservan plano/secuencia/capítulo, etiquetas, fichas, rasgos/looks, dirección humana y lotes. Se amplía hacia desarrollo anterior al guion técnico, biblioteca original, serie, audio, acabado, QC y colaboración durable. Se sustituye la autoridad operativa de Magnific por jobs, assets y adaptadores propios; los proyectos históricos se importan sin borrar evidencia.

De Higgsfield se toma la legibilidad de controles de dirección, la exploración de storyboards/personajes y la reparación localizada. Cinetic conserva fuera del proveedor el canon, las aprobaciones, los costes, el estado y el montaje editable en Premiere; no adopta Soul ID como única representación de identidad. Su [Editing Room](https://higgsfield.ai/blog/higgsfield-editing-room) es edición generativa de segmentos según documentación pública, no prueba de exportación completa de timeline XML/AAF.

## 7. Evidencia profesional, intercambio Premiere y especificaciones técnicas

Las siguientes secciones integran el frente profesional y de interoperabilidad. Son criterios de referencia y pruebas propuestas; ninguna importación se ha ejecutado.

## 8. Flujo maestro propuesto y puertas humanas

La siguiente tabla es una propuesta para Cinetic, no una norma industrial universal. Los roles pueden acumularse en equipos pequeños; conservar quién propone y quién aprueba.

| Fase | Entrada / trabajo | Entregable versionado | Responsable y aprobación | Cambio que obliga a revisar |
|---|---|---|---|---|
| Encargo | Idea, objetivo, audiencia, canal, duración, presupuesto y materiales | Brief, perfil de realización, ficha de destinos y alcance | Productor / cliente y dirección | Objetivo, formato, destinos, presupuesto |
| Desarrollo | Investigación, premisa, sinopsis, escaleta y tratamiento | Biblia narrativa y de serie, guion literario | Guionista / dirección-editorial | Hechos, estructura, diálogo, personajes |
| Planificación | Beats, escenas, cobertura, duración y estrategia real/IA/híbrida | Guion técnico, desglose, plan de activos y sonido | Realización / producción | Cobertura, acción, duración, continuidad |
| Arte y continuidad | Personajes originales o reales, mundos, vestuario, props, looks | Fichas y diseños aprobados; matriz de continuidad | Dirección de arte / dirección | Identidad, época, geometría, look |
| Previsualización | Storyboard, voces temporales, blocking y ritmo | Board y animatic con timecode y duración | Storyboard/montaje / dirección | Orden, duración, encuadre o voz |
| Producción | Generación o rodaje, selección de tomas, registro de procedencia | Materiales originales, proxies, selección por plano | Artistas / supervisor creativo | Toma, modelo, referencia, encadenamiento |
| Montaje offline | Ensamblaje, cobertura alternativa, ritmo, texto, voz | Rough cut → fine cut → picture lock | Editor / dirección y cliente | Cualquier cambio de edición después del lock |
| VFX / online / color | Conformado de originales, VFX, grafismos, etalonaje | Planos finales, timeline conformada, aprobaciones de color | Supervisores VFX/color / dirección | Fuente, transformaciones, montaje, look |
| Sonido | Edición de diálogo, ADR/TTS, foley, ambientes, música, mezcla | Premixes, stems D/M/E, full mix, M&E si se pide | Supervisor de sonido / dirección | Diálogo, timing, plano con sonido dependiente |
| Versionado | Idiomas, subtítulos, accesibilidad, duraciones y encuadres | Variantes por destino con parentesco | Producción / cliente | Texto, corte, formato, normas del destino |
| QC y entrega | Inspección automática + revisión humana de imagen y sonido | Máster, informe QC, paquete editable y manifiesto | Operador QC / productor o técnico autorizado | Cualquier cambio al máster medido |
| Archivo | Consolidación, hashes y restauración de prueba | Fuentes, proyectos, decisiones y entregas inmutables | Producción/post / responsable archivo | Nuevas versiones; nunca mutar entregado |

Cada puerta guarda artefacto exacto, versión, aprobador, fecha y observaciones. Estados recomendados: borrador, preparado para revisión, cambios solicitados, aprobado, sustituido y bloqueado por dependencia. Separar **aprobación creativa**, **validación técnica** y **autorización de entrega**. Una comprobación automática puede aprobar un requisito técnico medible, pero no la realización.

### Invalidación selectiva

Si cambia una línea de diálogo, revisar voz, lipsync, duración, subtítulos y mezcla afectados; no invalidar por defecto una localización ajena. Si cambia el look del personaje, marcar para revisión sus apariciones dependientes, incluidos capítulos y variantes; conservar la versión publicada. Si se cambia el montaje tras picture lock, generar change list y revisar conform, cues, mezcla, subtítulos y QC. Cada dependiente queda “necesita revisión”, con explicación y opción de mantenerlo justificadamente; regeneración y gasto requieren una decisión, no un efecto invisible.

## 9. Perfiles de realización y variantes de producción

| Caso | Lo que condiciona la planificación | Controles y salidas específicas |
|---|---|---|
| Cine / drama largo | Arco, actuación, geografía, miradas, eje y raccord; escenas de cobertura suficiente | Biblia de continuidad, cobertura, animatic opcional, reels/actos, VFX turnovers, conform y mezcla especializada; máster según distribuidor, DCP solo si se solicita |
| TV / documental / true crime | Hechos y archivo, narrador, inteligibilidad, duración exacta y bloques | Etiquetar reconstrucción/archivo/generado, fuentes por afirmación, separación entre referencia y representación; rótulos, stems y versión limpia |
| Promos / publicidad | Promesa creativa, producto/marca, duración cerrada, música y grafismos | Matriz 6/10/15/20/30/60 segundos según encargo, CTA, packshot, texto legal aportado y verificado; aprobaciones de marca y versiones por territorio |
| Educativo / institucional | Corrección factual, comprensión, sincronía de explicación y gráfico | Revisión del experto, referencias, pronunciación, diagramas y accesibilidad; evitar que un modelo invente datos del cliente |
| Short drama / vertical | Acción legible en móvil, rostros, duración episódica, hooks y continuidad frecuente | Composición 9:16 desde guion técnico, áreas de UI configurables, subtítulos y versiones por plataforma; no asumir que recortar 16:9 resuelve la puesta en escena |
| Híbrido | Rodaje real, archivo y IA conviven | Placas, lentes y metadatos reales cuando existan; cámara/color de fuente, proxies, handles y continuidad; no etiquetar como rodado lo generado |

El perfil hereda ADN del cliente, se concreta por proyecto y puede variar por secuencia. No bloquear géneros en una clasificación Entretenimiento/Ficción. Un capítulo admite insertos documentales, animación y ficción; cada plano conserva método de producción y exigencia propia. Duración, aspect ratio y destino son dimensiones separadas del género.

## 10. De una idea o guion sin referencias al plano producible

**Ruta idea:** entrevista guiada sobre finalidad, público, tono, protagonista, conflicto, duración, presupuesto y restricciones → alternativas de concepto → selección humana → tratamiento y escaleta → guion literario → revisión. No fabricar el guion técnico antes de resolver la intención.

**Ruta guion literario:** conservar documento original y unidades de escena; extraer acción, diálogo, localización, tiempo dramático y personajes; identificar ambigüedades; proponer cobertura con motivo narrativo y alternativas. El guion técnico no es una traducción palabra por palabra en prompts: decide dónde cortar, qué ve y oye la audiencia, qué información se oculta y cuánto dura.

**Ruta guion técnico completo:** importar su estructura y referencias, cotejarlas con archivos externos, preservar IDs de origen y registrar cambios propuestos. No volver a escribir decisiones aprobadas sin mostrarlas.

**Campos mínimos de guion técnico:** escena/secuencia/plano; beat y función narrativa; acción observable; diálogo/voz y ambiente; duración objetivo con mínimo/máximo; tamaño de plano, altura/ángulo, óptica como intención, encuadre y cámara; personajes/looks y props; localización y tiempo; eje/mirada/entrada-salida; referencias aprobadas; método de producción; dependencias; cobertura alternativa; necesidades VFX/audio/grafismo y estado. Distinguir “óptica deseada” de metadato físico acreditado.

**Creación de referencias originales:** explorar varias direcciones de arte económicas → seleccionar una → diseñar fichas de identidad y looks (frontal/perfil/espalda, escala, expresiones, ropa, texturas, geometría de espacios) → aprobar → storyboard → animatic con voz provisional. Guardar rechazos y motivos para evitar repetirlos. Los paneles de storyboard son versiones de representación del plano; no son obligatoriamente los fotogramas de generación finales.

**Continuidad:** biblia de personaje (rasgos fijos y variables), mapa espacial, calendario diegético, reglas de cámara/iluminación/paleta, props y estado (ropa mojada, vaso roto), pronunciación y voz. Registrar qué sabe cada personaje y qué sabe la audiencia. En serie, hacer “estado al inicio y fin del capítulo”, dependencias compartidas y excepciones aprobadas. Las imágenes de referencia son una ayuda, no una garantía de consistencia temporal.

**Animatic:** timeline temprana con paneles, duración, voz temporal, ambientes y marcadores. Aprobar ritmo y comprensión antes de gastar en cientos de vídeos. Permitir saltarlo para un encargo que ya venga planificado, pero registrar la decisión. La generación puede limitar movimiento, duración y diálogo: revisar la viabilidad del plano antes de cerrar el animatic y proponer cubrir una acción con varios planos.

## 11. Premiere: decisión prioritaria de intercambio

### Ruta recomendada

1. Modelo editorial neutral en Cinetic; OTIO puede representar la timeline pero no sustituye bibliotecas, aprobaciones o provenance.
2. Primera entrega editorial de alcance controlado: **FCP7 XML (xmeml) + medios + manifiesto + vídeo de referencia**.
3. Importación en versión exacta de Premiere utilizada por Zoopa; comprobar y guardar el `.prproj` desde Premiere.
4. Panel **UXP** opcional para importar, organizar, actualizar tomas seleccionadas y devolver datos editoriales; requiere validar métodos y versiones reales.
5. Exportación de vuelta / lectura de secuencia y reconciliación con base versionada; no prometer roundtrip total.

La documentación de Adobe consultada indica que Premiere no importa `.fcpxml` directamente; requiere conversión. **FCP7 XML y FCPXML son esquemas diferentes**, aunque ambos usen XML. Usar nombres explícitos en producto y entrega. [Adobe](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/migrate-from-final-cut-pro-x.html), [Apple xmeml](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html).

### Qué es y qué no es cada formato

| Formato | Función en Cinetic | Ventaja | Límite / decisión |
|---|---|---|---|
| `.prproj` | Resultado nativo guardado por Premiere | Conserva trabajo y elementos propios del editor | No se ha acreditado un contrato público estable para generarlo fuera de Premiere. Evitar ingeniería inversa como ruta base; compatibilidad y versión requieren prueba |
| FCP7 XML / xmeml | Intercambio inicial con Premiere | Clips, pistas, tiempos y referencias editables | La capacidad del esquema no garantiza que adaptador o NLE transporten efectos, transiciones y retimes |
| FCPXML | Intercambio específico de Final Cut moderno | Modelo propio de FCP y metadatos | No confundir con xmeml; conversión adicional para Premiere según Adobe |
| OTIO / `.otio` | Representación neutral y snapshots editoriales | Separación de timeline y medios; adaptadores y metadatos | No contiene por sí mismo todos los medios ni semántica de cada NLE; el soporte de cada adaptador es distinto |
| AAF | Turnover de audio y flujos con Avid/Pro Tools | Composición + enlaces o medios según exportación | Canales, efectos y automatización deben probarse; no afirmar portabilidad universal |
| EDL / CMX3600 | Respaldo de corte simple, conform y auditoría | Legible, simple | Pobre para múltiples capas, grafismos, audio complejo y metadatos; no formato principal |
| IMF | Máster de distribución por componentes/versiones | Esencias y playlists para versiones | No reemplaza el proyecto editable de montaje. Perfilar aplicación ST2067, destino y validador |

OTIO actual lista adaptadores nativos `otio_json`, `otiod` y `otioz`, y plugins comunitarios; los niveles de mantenimiento varían. **La matriz del adaptador FCP7 consultado marca sin soporte transiciones, efectos, velocidades y CDL**, aunque soporta clips, pistas, audio, gaps, marcadores y anidación. Esto limita una cadena OTIO→fcp_xml incluso si Premiere admite parte de esos elementos por otra ruta. El adaptador AAF declara transiciones pero no efectos ni escritura de velocidades. Fijar versiones y comprobar las matrices; no usar ejemplos antiguos como garantía. [OTIO adapters](https://github.com/AcademySoftwareFoundation/OpenTimelineIO/blob/main/docs/tutorials/adapters.md), [FCP7 adapter](https://github.com/OpenTimelineIO/otio-fcp-adapter), [AAF adapter](https://github.com/OpenTimelineIO/otio-aaf-adapter).

### UXP, ExtendScript y estación de edición

Adobe documenta UXP oficial en Premiere desde **25.6**. Su referencia Project permite crear/abrir proyecto, importar ficheros, crear secuencias y guardar, además de transacciones deshacibles; los mínimos se consultan método por método (por ejemplo algunos métodos aparecen desde 26.2 o 26.3). Es una integración **dentro de Premiere de escritorio**, no evidencia de un servicio oficial cloud/headless que renderice `.prproj`. [Introducción UXP](https://developer.adobe.com/premiere-pro/uxp/introduction/), [Project API](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/project).

Propuesta: servidor coordina y prepara medios; conector local de una estación autorizada realiza la importación y aplica operaciones del editor. Cola con ID de exportación, progreso, cancelación, reintento y resultado verificable. La nube no debe depender de un Mac anfitrión único para su estado; el escritorio es un cliente de edición sustituible.

ExtendScript/CEP puede ser necesario para mantener el prototipo si su código lo usa; confirmar al recibirlo. No construir funciones nuevas suponiendo paridad total con UXP. Evitar QE DOM no documentado, automatización de clics y escritura interna `.prproj` como contrato de producción. La guía comunitaria histórica enumera exportación FCP XML; usarla como pista técnica, no como garantía de soporte Adobe. Priorizar referencia y ejemplos oficiales UXP para el futuro.

### Contrato mínimo del paquete editable

- Timeline y manifiesto con ID de proyecto, capítulo, versión, secuencia, tasa racional (por ejemplo 24000/1001), inicio TC, drop/non-drop cuando corresponda, raster, pixel aspect, orden de campos y política de color.
- ID estable de material y versión; ID de cada instancia editorial; nombre legible separado del ID. Rango fuente, rango timeline y rango disponible incluyendo handles; huecos y transiciones explícitos.
- Medios originales y/o mezzanine de edición; proxies vinculados por manifiesto; hash, tamaño, duración, fps, canales, sample rate, color y ruta relativa. Nada de URLs temporales como única localización permanente.
- Estructura por capítulo/secuencia/plano/versión; subcarpetas vídeo, imagen, diálogo, música, SFX, gráficos y subtítulos. ASCII seguro en nombres técnicos; conservar nombres españoles de pantalla en metadatos.
- Vídeo de referencia con burn-in de TC, IDs y versión, más referencia limpia cuando proceda; guía de pistas y notas de traducción de efectos.
- Pistas separadas para voz, diálogo, música, SFX, ambientes y mezclas; mappings mono/estéreo/5.1 documentados. Audio temporal claramente marcado.
- Grafismos: editable mediante plantilla nativa validada si se requiere, más render con alpha y referencia. No prometer MOGRT/Dynamic Link mediante XML genérico.
- Lista de elementos no trasladados y su alternativa: renderizar con handles, reconstruir en Premiere o excluir explícitamente. Nunca perderlos silenciosamente.

### Revisión de vuelta y edición humana

La identidad debe sobrevivir a renombrar clips y mover carpetas: guardar IDs en manifiesto y campos soportados por el NLE, con reconciliación comprobada. Un hash identifica bytes, no la intención del plano. Recibir edición como versión nueva; comparar cortes, duración, orden, trims, sustituciones, pistas, retimes y efectos. Si Cinetic regeneró una toma mientras el editor la ajustó, mostrar conflicto; proponer sustituir la fuente preservando rangos solo si existen handles suficientes. Las transiciones pueden pedir fotogramas inexistentes: bloquear o solicitar alternativa, sin estirar/duplicar de modo invisible.

## 12. Pruebas reales necesarias antes de declarar integración

**Ninguna prueba NLE se ha ejecutado en esta investigación.** Propuesta de spike después de cerrar investigación y autorizar desarrollo:

| Prueba | Material y operación | Aceptación |
|---|---|---|
| A. Corte básico | 12 planos identificados, gaps, dos pistas vídeo, still y voz/música separadas; XML→Premiere→guardar→reabrir→XML/lectura de vuelta | 0 medios perdidos; misma duración y posiciones cuadro a cuadro; IDs reconciliables; audio a tiempo |
| B. Tasas y TC | 24, 25, 24000/1001, 30000/1001; DF/NDF, inicio no cero, clips VFR y audio largo | Sin drift; tasas racionales preservadas; VFR normalizado o rechazado según política; nunca redondear 23,976 a 24 |
| C. Efectos | Escala/reencuadre, disolvencia, freeze, velocidad constante, ramp, nested, alpha y título | Matriz por elemento: editable equivalente / render alternativo / no soportado; no pérdidas silenciosas |
| D. Relink | Mover paquete a otro Mac y Windows, desconectar original y caché, cambiar raíz de volumen | Relink completo con paquete autocontenido; rutas/nombres y color correctos |
| E. Cambios | Editor trima, duplica y sustituye plano; Cinetic genera v2 de otro; importar revisión | No sobrescritura; duplicados y conflictos identificados; comparación y aceptación humana |
| F. Audio | AAF a DAW objetivo con canales mono/estéreo, fades, gain, handles, TC y stems de retorno | Sincro/guía de pistas correctas, rango y canales; automatización clasificada y verificada |
| G. Largo/serie | Episodio representativo ~25 min y segundo capítulo compartiendo personaje; muchas versiones y proxies | Memoria/tiempo de importación registrados, continuidad compartida y versiones independientes |
| H. Color | Placa real log conocida, generado SDR conocido, alpha, gráficos y render maestro | Transformaciones visibles documentadas; evitar doble LUT; comparar con referencia y monitor apropiado |

Ejecutar A/B/D primero, en la versión exacta de Zoopa y segunda versión objetivo. Guardar XML de entrada/salida, proyecto, lista de medios, capturas, referencia renderizada, informe de comparación y versiones de SO/NLE/plugins/adaptadores. Un “importó sin error” no demuestra fidelidad. Tolerancia editorial propuesta: cero cuadros de desviación; la tolerancia de sincronía de entrega debe fijarse por destino, no inventarse en el exportador.

## 13. Broadcast, streaming y color: perfiles técnicos versionados

**Calidad broadcast es un conjunto de requisitos del destino, no el nombre de un modelo, una resolución ni un prompt.** Definir un DeliveryProfile versionado por cliente/canal/territorio: raster, fps y TC, scan, códec/contenedor/bitrate/perfil, bit depth/subsampling, color, niveles, canales, audio, loudness, subtítulos, duraciones, naming, slate/barras/pops si se piden, informes y método de aceptación.

### Loudness

- **EBU R128, PDF noviembre 2023:** −23 LUFS de programa; ±0,2 LU para implementación/QC por errores de medida; ±1 LU cuando el objetivo no es alcanzable en práctica, como directo; true peak de producción lineal ≤−1 dBTP, con posibles límites menores por distribución. El texto remite a s1 para corto/promos y s2 para streaming. No confundir el histórico ±0,5 con la recomendación actual ni copiar tolerancias de una cadena a otra. [PDF normativo](https://tech.ebu.ch/docs/r/r128.pdf).
- **ATSC A/85:2026-07, Anexo M:** largo mide diálogo integrado y corto mezcla completa; referencia sin metadatos/acuerdo −24 LKFS; pico −2 dBTP. Variaciones aproximadas ±2 dB de medida no son una invitación a apuntar a los extremos. Para servicios de streaming recomienda un objetivo único entre −23 y −27 LKFS, salvo acuerdos. [Anexo oficial](https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf).
- **BBC:** el PDF oficial accesible es BBC File v5.1.0 de 2020; documenta AS-11 y mezcla R128, pero **no basta para afirmar los requisitos vigentes de un encargo en 2026**. Solicitar a producción el documento actual de ese encargo antes de configurar el perfil. [PDF histórico oficial](https://downloads.bbc.co.uk/scotland/commissioning/TechnicalDeliveryStandardsBBCFile.pdf).
- **Netflix:** la URL primaria histórica redirige al nuevo Studio Partner Knowledge Hub, cuyo contenido no pudo leerse por extracción (requiere JavaScript). No se verificó la spec vigente ni se fijan aquí números heredados como requisito actual. Guardar copia de la especificación contractual de mezcla/imagen/IMF y su fecha cuando se tenga acceso. [Hub oficial](https://studiopartner.netflix.net/studio/branded-sound-mix-spec-and-best-practices).

Guardar método de medida (programa o diálogo, gating, algoritmo/versión), resultados, herramienta/versión, canales y hash del fichero medido. Un medidor EBU integrado no sustituye automáticamente medida de diálogo. Medir también el archivo codificado final porque los picos pueden variar. Corregir ganancia no arregla diálogo ininteligible, masking, clipping previo o mezcla pobre.

### Color y el problema de “generar en log”

La narración del prototipo pide apariencia log para etalonar. **Una imagen gris o un prompt “ARRI/log” no acredita curva log real, sensor, gamut, rango dinámico recuperable ni IDT de cámara.** Tratar el resultado según metadatos reales y pruebas; si no existen, etiquetar interpretación como asumida y confirmarla. Convertir SDR a un espacio de trabajo amplio no recupera luz ni color que nunca se registraron.

Rec.709/BT.2020 y BT.2100 no son etiquetas intercambiables: HD/SDR, gamut UHD y sistemas HDR cumplen papeles diferentes. BT.2100 especifica HDR PQ y HLG. Un deliverable HDR necesita pipeline, monitorado y validación HDR; no basta renombrar primarias. [ITU BT.2100](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.2100-2-201807-S%21%21PDF-E.pdf), [guía operativa HDR ITU](https://www.itu.int/hub/publication/r-rep-bt-2408-4-2021/).

ACES es una opción para homogeneizar fuentes conocidas: Input Transform para fuente y Output Transform para visualización/destino; ACES trabaja referido a escena antes de salida. No aplicar una IDT ARRI a imágenes generadas solo porque el prompt mencione esa cámara. Versionar configuración, transformaciones, LUT/look, espacio de entrada/trabajo/salida y render. Una entrada display-referred requiere tratamiento explícito; ACES no convierte generación SDR en captura física. [ACES Transform IDs](https://docs.acescentral.com/system-components/transform-id-spec/), [ACES working spaces](https://acescentral.com/knowledge-base-2/aces-working-spaces/).

### QC mínimo propuesto

Comprobar automáticamente integridad/hash, decodificación completa, duración, pistas y mapping, fps/TC, resolución, códec y color declarados, rango/niveles, clipping, congelados/negros/silencios inesperados y loudness. Señalar anomalías; no todos los negros o silencios son errores. Revisión humana completa para artefactos IA temporales, anatomía, identidad, raccord, texto, sincronía labial, comprensión, voz/música y errores narrativos. Revisar parpadeo y fotosensibilidad con herramienta y criterio exigidos por el destino; no declarar cumplimiento solo con detección de flashes casera. QC de cada variante tras su último cambio.

IMF pertenece a la familia SMPTE ST2067: separar composición y archivos de esencia permite versiones sin repetir todo el material. No entregar “un XML” como supuesto IMF: aplicación, CPL, pistas y package deben verificarse para el receptor. [SMPTE ST2067](https://www.smpte.org/standards/st2067), [ST2067-2:2020](https://pub.smpte.org/latest/st2067-2/st2067-2-2020.pdf).

## 14. Herramientas de seguimiento y revisión

| Herramienta | Evidencia primaria | Lección / integración propuesta para Cinetic |
|---|---|---|
| Autodesk Flow Production Tracking, antes ShotGrid | Gestión y revisión con Toolkit, Python y REST; guía de webhooks | Separar entidad plano, tarea y versión; adaptar a estudios que ya lo usen, no obligar a migrar. Sincronización con IDs y estados acordados |
| ftrack Studio | Versiones publicadas, vistas de revisión/aprobadas, notas por activo/proyecto | Dailies, revisión y asignación por departamento; estudiar API y esquema en tenant objetivo antes de comprometer sincronización |
| Frame.io | API V4, comentarios y shares; migración desde API legacy | Buena capa de revisión cliente y relación con Premiere; conservar versión, comentario, TC y permisos; no tratar comentarios como aprobación formal sin regla |

Fuentes: [Autodesk producto](https://www.autodesk.com/products/flow-production-tracking/product-details), [webhooks](https://help.autodesk.com/view/SGDEV/ENU/?contextId=WE_WEBOOK_GUIDE), [ftrack](https://help.ftrack-studio.backlight.co/hc/en-us/articles/13129940399383-Scheduling-and-Tracking), [Frame.io migration](https://developer.frame.io/platform/docs/resources/migration).

Límites concretos: Autodesk señala que notas draft/pending publication no aparecen por Python/REST; no interpretar ausencia como “no hubo feedback”. Frame.io V4 reorganiza review/presentation en shares y no admite manipular enlaces legacy con su API V4; la migración no es cambiar solo la URL. Elegir una autoridad de aprobación y conciliar eventos de forma idempotente. No afirmar precios, disponibilidad de planes ni todos los endpoints sin comprobación específica. [Autodesk notas](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Option-to-query-Draft-notes-in-Flow-Production-Tracking-Python-API-or-REST-API.html), [Adobe migración Frame.io](https://developer.adobe.com/frameio/guides/Migration/).

## 15. Resolve y Avid, manteniendo Premiere como prioridad

**Resolve:** candidato complementario para conform, color, Fusion y Fairlight; la guía oficial de color de Resolve20 contempla conform XML y aconseja simplificar secuencias y tratar efectos no trasladables. Soporte OTIO documentado no garantiza que una conversión desde Premiere conserve cada elemento. Planificar turnovers y renders con handles, referencia de montaje y revisión del conform. No sustituir Premiere por conveniencia del integrador. [Guía oficial](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf).

**Avid Media Composer:** soporte a clientes y equipos que trabajen con AAF, medios gestionados y Pro Tools. Ruta secundaria hasta que haya necesidad concreta; validar versión/edición, metadata, canales y relink. Adobe solo declara sus AAF probados para Media Composer y Pro Tools, sin extender garantía a todo importador. [Adobe AAF](https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-aaf-files.html), [Avid guía2022](https://resources.avid.com/SupportFiles/attach/Media_Composer_Editing_Guide_2022.x.pdf).

## 16. Decisiones y preguntas que deben pasar al plan maestro

1. Primer criterio de aceptación: material generado e híbrido abre y se edita en **Premiere de Zoopa**, con recuperación en otra estación, sin depender del anfitrión del prototipo.
2. Primer alcance de intercambio: cortes, pistas, rangos, medios y nombres/IDs. Efectos, títulos, retimes y audio avanzado deben tener matrices y fallback visibles.
3. OTIO es candidato útil, pero el adaptador FCP7 actual obliga a resolver efectos/transiciones por otra ruta, render o ampliación futura validada.
4. Confirmar formato real actual del montaje, versión de Premiere, SO, plugins, uso de proxies y almacenamiento compartido al recibir el código. No presentar estas incógnitas como arquitectura descubierta.
5. Pedir una secuencia real y pequeña y un capítulo real para roundtrip, con permisos de uso ya existentes; medir antes de elegir tecnología final.
6. Decidir autoridad editorial tras abrir Premiere: propuesta Cinetic conserva intención/activos; Premiere conserva edición humana hasta su publicación explícita.
7. Conseguir specs de entrega reales del primer cliente. Empezar con un perfil SDR validado; HDR/IMF requieren hitos independientes.
8. Conservar del prototipo fichas/looks, estructura plano→secuencia→capítulo, lotes con revisión individual y estados de dependencia; extender a aprobaciones formales, no convertirlo en una caja de prompt única.

## 17. Sistemas investigados y qué transferir

### MovieAgent — marzo de 2025

[Paper completo: Automated Movie Generation via Multi-Agent CoT Planning](https://arxiv.org/html/2503.07314v1), 10/03/2025. Director → planificación de escena → planificación de plano; recibe sinopsis y banco de personajes con imágenes y muestras de audio. La jerarquía lleva la intención narrativa a instrucciones cinematográficas y generación audiovisual. Es pertinente para separar escaleta, secuencia y plano en Cinetic. No demuestra que multiplicar chats mejore cualquier tarea ni proporciona las garantías de producción de una serie comercial. Transferir contratos de salida jerárquicos y banco de personajes; exigir revisión humana y vínculos de revisión entre niveles.

### FilmAgent — enero de 2025

[Paper completo](https://arxiv.org/html/2501.12909v1), 22/01/2025. Desarrolla idea, guion y cinematografía en espacios virtuales 3D predefinidos. Usa **Critique-Correct-Verify** para guion y **Debate-Judge** para cámara; los roles son director, guionista, actores y cinematógrafos. Sus recursos incluyen 15 localizaciones, 65 posiciones de actores, 272 encuadres y 21 acciones. El resultado positivo frente a alternativas de un agente es evidencia dentro de ese entorno restringido; no extrapolarlo a generación fotorrealista libre. Transferir crítica verificable y restricciones de realizabilidad, especialmente para previz o escenarios 3D controlados.

### MAViS — EACL, marzo de 2026

[Publicación y PDF](https://aclanthology.org/2026.eacl-long.101/), 24–29/03/2026. Divide guion, diseño de plano, modelado de personaje, keyframes, animación y audio. Su principio **Explore–Examine–Enhance** introduce revisión/refinamiento en cada fase; incorpora LoRA para personajes. Es una referencia más cercana a la cadena multimodal que un planificador textual. Sus guías adaptan el guion a limitaciones del generador: útil como advertencia de factibilidad, sin convertirlo en una restricción creativa universal. El apéndice declara costes históricos por plano y tiempos GPU, que no deben reutilizarse como presupuesto actual. Las demostraciones de alrededor de un minuto y las métricas propias no validan la operación broadcast de 25 minutos.

### CANVAS — abril de 2026

[Paper completo](https://arxiv.org/html/2604.13452v1), 15/04/2026. Plan global con estado de personaje, localización y objetos; memoria visual con anclas canónicas y recientes. Decide cuándo recuperar el fotograma anterior, cuándo volver al canon y qué fondo/prop recuperar. Genera candidatos, verifica y actualiza memoria. Esto resuelve mejor los retornos que encadenar siempre el último frame. Su estudio principal es de storyboards. El apéndice aproxima llamadas API a **1 + C + S(1 + 3K)**, con C personajes, S planos y K candidatos; «sin GPU local» no significa «sin coste». Transferir recuperación condicionada por evento/look y selección visual con presupuesto.

### Co-Director — abril de 2026

[Paper completo](https://arxiv.org/html/2604.24842v1), 27/04/2026. Orquestador con preproducción, producción y postproducción; contexto creativo compartido. Refina localmente storyline/keyframes y utiliza evaluación del vídeo final como recompensa global para un **multi-armed bandit** sobre configuraciones creativas. Detiene refinamiento por umbral o límite de iteraciones y conserva el mejor intento. Su instancia y benchmark son publicitarios. Transferir coherencia del contexto y separación de revisión local/global; no introducir optimización automática de dirección por puntuación antes de verificar que la recompensa refleja el criterio del director. Una mejora de benchmark no asegura una pieza mejor para un cliente.

### A²RD — mayo de 2026

[Paper completo](https://arxiv.org/html/2605.06924v1), 07/05/2026. Memoria multimodal **MVMem** con referencias globales, estados textuales, fotogramas, segmentos y prompts; registra identidad/cambios/movimiento, relaciones espaciales y cámara. Recupera contexto, elige extrapolación o interpolación y mejora primero frames límite y después segmento. Tiene variante paralela y pruebas de reaparición cíclica de entidades/entornos. Transferir memoria explícita y planificación de fronteras; no confundir su segmento, que puede abarcar varios planos, con la entidad plano de Cinetic. La memoria derivada de resultados exige controles de admisión para no consolidar errores. Sus resultados no validan por sí solos series de producción.

### VQQA — marzo de 2026

[Paper completo](https://arxiv.org/html/2603.12310v1), 12/03/2026. Agente que formula preguntas visuales, agente que responde sobre el vídeo y agente que refina el prompt. Un evaluador global selecciona respecto al prompt **original**, evitando que la corrección local se aleje de la intención inicial. Parada por objetivo o saturación con ventana de paciencia. Es útil para emitir observaciones accionables y comparar tomas; sus puntuaciones no sustituyen el criterio humano ni el QC técnico. Transferir diagnóstico localizado y conservar candidatos anteriores; no asumir que la última iteración es la mejor.

### ATAS — octubre de 2026

[Paper completo](https://arxiv.org/html/2610.20571v1), 14/10/2026. Separa memoria de escena estática, registrada geométricamente, de memoria de eventos con escena/evento/intervalo y evidencia dinámica RGB-D. Permite retornar a un lugar o recuperar un evento desde otra cámara. Distingue aceptar un clip para la película, registrar su geometría y admitirlo como evidencia persistente; un clip usable puede quedar excluido de la memoria. El control incluye procedencia, ámbito y versión del estado padre. Transferir esa separación de decisiones; no afirmar que una base de datos de fichas equivale a su reconstrucción geométrica. Sus ejemplos de pocos minutos no acreditan continuidad de temporada.


## 18. Extracción de guion: errores previsibles y controles

Preferir el formato estructurado original si existe (por ejemplo FDX o Fountain) al PDF de impresión; conservar siempre el original. Fountain tiene reglas explícitas para encabezados, personaje, diálogo doble, notas, secciones y contenido omitido [S6]. “Texto en mayúsculas” no basta para reconocer un personaje. La sintaxis también admite forzar tipos, por lo que un parser puramente heurístico perderá información.

| Riesgo | Ejemplo / efecto | Control propuesto |
|---|---|---|
| Orden del PDF/OCR | Diálogo en dos columnas se concatena o mezcla con cabecera | Conservar bloques y coordenadas; mostrar original junto al desglose; revisión de baja confianza |
| Confundir mención y presencia | “Piensa en su madre” añade actriz y foto al plano | Relaciones distintas: aparece, habla, se menciona, se representa; aprobación de inferencias |
| Alias e identidad | “INSPECTOR”, “LUIS” y “LUIS JOVEN” se fusionan o duplican mal | Tabla de alias propuesta y confirmada; separar edad/encarnación/look de identidad narrativa |
| Diálogo y acotación | VO/O.S./CONT'D o diálogo simultáneo se convierte en acción | Campos tipados y conservación de extensión original; no eliminar marcas de canal o simultaneidad |
| Revisión y numeración | Escena 12A, omitida o reordenada renumera todos los planos | ID inmutable más código editorial; diff por fragmentos y entidades; no usar número de fila como identidad |
| Documento de dos columnas | Columna audio se interpreta como descripción de imagen | Elegir plantilla de ingesta y permitir corregir el mapeo de columnas antes de extraer |
| Referencias incrustadas | Foto atribuida al párrafo vecino o persona equivocada | Asociación visible documento→archivo→plano con confianza y corrección, conservando el cotejo valioso del prototipo |
| Deducción creativa silenciosa | Texto no fija vestuario, hora o plano, pero el sistema los “extrae” | Etiquetas extraído / propuesto / confirmado / desconocido por campo y cita del origen |
| Cronología | Flashback o montaje paralelo se trata como día consecutivo | Orden de lectura, orden de montaje y tiempo diegético separados |
| Pérdida de contenido | Notas, tablas, idiomas o escenas omitidas desaparecen sin aviso | Inventario de bloques y cobertura; todo bloque clasificado o explícitamente excluido |

StudioBinder exige comprobar escenas detectadas y números de escena para sincronizar revisiones [S7–S8]. Es una evidencia concreta de producto sobre la importancia de identidad y comparación, no una prueba de precisión de un extractor IA. El benchmark de Cinetic debe medir **omisiones**, fusiones erróneas y alucinaciones por separado; una puntuación global de “calidad” oculta errores de producción caros.

Corpus de aceptación propuesto: guion literario español sin imágenes; true crime técnico con imágenes incrustadas y carpeta separada; dos columnas vídeo/audio; drama con diálogo simultáneo, flashback y personajes jóvenes; teaser con grafismos y música; revisión con 12A/12B y escena eliminada. Dos revisores establecen verdad de referencia. Medir límites de escena, atribución de diálogo, presencia/mención, correspondencia de imágenes, IDs sobrevivientes y proporción de campos inventados sin marcar. Puerta mínima: ninguna omisión silenciosa de escena o diálogo en la muestra revisada; ambigüedades visibles y corregibles antes de generar.


## 19. Premiere y formatos: evidencia adicional concreta

### Nombres que deben aparecer completos

- **FCP7 XML / xmeml** es la familia de intercambio histórica utilizada para esta ruta. El adaptador OTIO `fcp_xml` declara leer/escribir Final Cut Pro 7 [S3].
- **FCPXML** pertenece al Final Cut moderno. Adobe indica conversión para importar archivos de Final Cut Pro X [S4]. No etiquetar un archivo solo como “XML” ni inferir esquema porque el botón del sample Adobe tenga ID `export-fcpxml`.
- **OTIO** es una representación editorial; un exportador de Premiere no garantiza importar por la misma ruta ni conservar todos los efectos. El esquema puede expresar más que un adaptador concreto.
- **.prproj** debe guardarlo Premiere mediante sus mecanismos oficiales. Project UXP permite crear/abrir y guardar proyectos [S2]; no se ha localizado aquí un contrato público de serialización para fabricar `.prproj` externamente. No diseñar la base sobre editar su estructura interna.

### Matriz de decisiones

| Ruta | Evidencia | Decisión y límite |
|---|---|---|
| Cinetic→FCP7 XML→Premiere | Intercambio documentado y adaptador disponible | Entrada inicial para cortes, rangos, pistas y medios. Definir subset y prueba en Zoopa |
| Premiere→UXP ProjectConverter→OTIO | Exportación oficial desde 26.2 [S1] | Probar como snapshot de retorno. No afirmar que importOTIO existe por simetría |
| Premiere→UXP→FCP XML | Exportación oficial desde 26.2 [S1] | Comparar con exportación UI; comprobar contenido real y advertencias |
| Premiere→UXP→AAF | Oficial desde 26.3 [S1] | Turnover audio específico; validar opciones, DAW y canales |
| OTIO→adaptador FCP7 | Matriz oficial sin transiciones, efectos, velocidades ni CDL [S3] | No prometer que una timeline rica sobrevivirá a esta conversión |
| ExtendScript/CEP heredado | Posible tecnología del prototipo; código no recibido | Mantener si resulta necesario y funciona; no declarar paridad UXP ni fecha de retirada sin evidencia específica |
| Escritorio Premiere conectado | API está dentro de Premiere [S1–S2] | Worker local sustituible y autenticado, no Mac único como autoridad de datos. No deducir servicio headless/cloud |

**Corrección de alcance a las notas anteriores:** la ruta de retorno ya puede estudiar exportación OTIO nativa mediante UXP 26.2. Esto reduce una conversión potencial, pero no elimina el spike. Fijar versión y build exactos de Premiere, versión del panel y adaptadores; los ejemplos en `main` pueden requerir funciones posteriores a la instalación del equipo.

### Roundtrip reproducible antes de declararlo compatible

Crear una timeline de prueba con medios de derechos controlados e IDs visibles: cortes, huecos, dos capas vídeo, still, alpha, nested, diálogo mono, música estéreo, fade, escala/posición, marcador, freeze, velocidad constante, ramp y una transición con handles. Repetir en 25 fps y 24000/1001 con TC no cero; añadir un capítulo de unos 25 min para drift. No mezclar todo en una sola prueba opaca: cada elemento debe tener resultado identificable.

1. Exportar paquete desde Cinetic; registrar hashes, rangos disponibles, rutas relativas y tasas racionales.
2. Importar en Premiere, guardar `.prproj`, cerrar y reabrir. Revisar cuadro a cuadro contra referencia con burn-in y sincronía al final.
3. Editar: trim, reordenar, duplicar instancia, sustituir toma, renombrar clip y mover pista. Guardar rama editorial; no modificar la exportación original.
4. Exportar retorno por FCP XML y OTIO UXP; comparar rangos, instancias, huecos, canales, marcadores, effects y metadatos. Registrar pérdida con nombre de elemento.
5. Mover paquete a otro equipo sin acceso a ruta original ni caché; relink. Medir conservación de identidad y proxies además de mera imagen visible.
6. Intentar incorporar una nueva toma con menos handles y otra con duración suficiente. La primera debe producir conflicto explícito; la segunda proponerse sin borrar el trim humano.

Aceptación por categoría: **editable equivalente**, **conservado solo como render**, **reconstrucción manual requerida** o **no soportado**. “Importa sin error” no es aceptación. Exigir cero medios perdidos y cero diferencias temporales inexplicadas en el subset prometido. Adjuntar versión de cada herramienta, informe por elemento y referencias. No se han realizado estas operaciones en esta investigación.

## 20. Resolve y Avid: alternativas de integración sin desplazar Premiere

Blackmagic documenta intercambio OTIO desde Resolve 18.5 y opciones de importación OTIO mediante scripting en 19 [S13–S14]. Sirve para evaluar conform/color y comparación de timelines. No demuestra fidelidad total de efectos Premiere ni sustitución del acabado. La API exacta instalada, Free/Studio, permisos de scripting y ejecución remota se deben verificar con los documentos suministrados con la instalación; no basarse en una copia comunitaria de README como contrato de versión.

Avid documenta que Panel SDK pasa a llamarse **Media Composer Extensions** en 2025.12 [S15]. Esto prueba un mecanismo de extensión, no una API pública equivalente a la de Premiere para todas las operaciones de timeline. Si un cliente exige Avid, definir AAF/ALE/EDL según el intercambio y validar media management y relink; solicitar acceso y documentación SDK oficial antes de comprometer automatización. No construir tres integraciones NLE simultáneamente: Premiere es requisito confirmado; Resolve interesa para color; Avid queda orientado a demanda concreta.

## 21. Seguimiento y revisión: Flow, ftrack y Frame.io

| Sistema | Evidencia primaria | Integración razonable | Límite |
|---|---|---|---|
| Flow Production Tracking | Python CRUD, entidades, medios y REST; API3 v3.10.4 consultada [S16] | Mapear Project/Sequence/Shot/Task/Version/Note/Cut/CutItem según esquema del estudio | El tracker no conoce automáticamente dependencias de prompts ni aprueba calidad técnica; requiere contrato de sincronización |
| ftrack Studio | Event Server y Python API para publicación/suscripción [S17] | Publicar versiones, tareas y estado; abrir review desde el plano | Un evento no es una transacción distribuida ni una aprobación de todas las derivaciones |
| Frame.io | API V4 y webhooks de archivos/comentarios; documentación distingue Legacy/V4 y experimental [S18] | Enviar review proxies; devolver comentario ligado a versión, autor y rango temporal | Completar comentario no equivale a aprobar máster. No mezclar endpoints/IDs Legacy y V4 |

Cinetic conserva su identidad interna y registra IDs externos; elegir por entidad quién manda. Ejemplo: el estado de una tarea puede gestionarlo Flow, mientras el manifiesto de generación y el vínculo a fichas lo mantiene Cinetic. Una aprobación externa se importa con autor, artefacto y versión exacta; cambiar el render crea otra versión pendiente. Un comentario a 00:12 debe asociarse a la versión revisada y después mapearse al plano según el montaje de esa versión, no al corte actual por coincidencia de tiempo.

**Detalle operativo verificable de Frame.io:** V4 documenta límites conjuntos de eventos de webhook/Custom Actions y pérdida de eventos cuando se exceden; también indica que respuestas 4xx, incluido 429, no se reintentan [S18]. Por tanto, los eventos deben acelerar la sincronización, pero no ser su única prueba de completitud. Diseñar reconciliación periódica y registro idempotente. Confirmar beta/versión habilitada en la cuenta antes del despliegue; la documentación de producto señala webhooks beta en octubre 2026.


## 22. Fuentes primarias y fecha de consulta

Todas consultadas **29/11/2026**. Las páginas sin fecha editorial se identifican como documentación viva; sus versiones/capacidades no constituyen una comprobación de instalación local.

- S1. Adobe, [ProjectConverter](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/projectconverter). Documentación viva; clase desde 26.2; XML/OTIO 26.2, AAF 26.3.
- S2. Adobe, [Project UXP](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/project), desde 25.6; [samples oficiales](https://github.com/AdobeDocs/uxp-premiere-pro-samples), rama main consultada.
- S3. OpenTimelineIO, [FCP7 adapter y matriz de funciones](https://github.com/OpenTimelineIO/otio-fcp-adapter). Rama main, sin snapshot instalado; fijar commit en implementación.
- S4. Adobe, [Import XML files from Final Cut Pro X](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/migrate-from-final-cut-pro-x.html). Documentación viva.
- S5. Apple, [Final Cut Pro XML Interchange Format — Elements](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html). Referencia archivada xmeml.
- S6. Fountain, [Syntax](https://fountain.io/syntax/). Especificación primaria sin fecha editorial visible.
- S7. StudioBinder, [Import screenplay](https://support.studiobinder.com/en/articles/10952562-how-to-import-your-screenplay), 16/09/2026; [Storyboard with script](https://support.studiobinder.com/en/articles/10334726-how-to-create-a-storyboard-with-a-script), 03/07/2026.
- S8. StudioBinder, [Import revised script via breakdowns](https://support.studiobinder.com/en/articles/11654856-how-to-import-a-revised-script-via-breakdowns), 27/06/2025.
- S9. Wonder Unit, [Storyboarder FAQ](https://wonderunit.com/storyboarder/faq/index.html). Sin fecha editorial visible.
- S10. Xu et al., [FilmAgent](https://arxiv.org/abs/2501.12909), 22/01/2025; [proyecto de los autores](https://filmagent.github.io/).
- S11. Wu et al., [Automated Movie Generation via Multi-Agent CoT Planning](https://arxiv.org/abs/2503.07314), 10/03/2025, arXiv v1.
- S12. Zhao et al., [MovieDreamer](https://arxiv.org/abs/2407.16655), 23/07/2024, última revisión indicada 25/11/2025.
- S13. Blackmagic Design, [Resolve 18.5 New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_18.5_New_Features_Guide.pdf), 2023.
- S14. Blackmagic Design, [Resolve19 New Features Guide](https://documents.blackmagicdesign.com/kr/SupportNotes/DaVinci_Resolve_19_New_Features_Guide.pdf), 2024.
- S15. Avid, [Media Composer 2025.12 What's New](https://resources.avid.com/SupportFiles/attach/Media_Composer/2025.12/Media_Composer_v2025.12_What%27s_New.pdf), versión 2025.12.
- S16. Autodesk, [Flow Python API](https://developers.shotgridsoftware.com/python-api/),v3.10.4; [REST API](https://developers.shotgridsoftware.com/rest-api/),v1.1.
- S17. Backlight/ftrack, [Event Server](https://help.ftrack-studio.backlight.co/hc/en-us/articles/39475798864407-Event-Server), documentación viva; [Python Session](https://ftrack-python-api.rtd.ftrack.com/en/latest/api_reference/session.html).
- S18. Frame.io, [V4 Webhooks](https://developer.frame.io/platform/v4/docs/guides/webhooks), documentación viva; [configuración y estado beta](https://help.frame.io/en/articles/15382181-set-up-webhooks-in-frame-io), 20/10/2026; [migración Legacy→V4](https://developer.frame.io/platform/docs/resources/migration).
