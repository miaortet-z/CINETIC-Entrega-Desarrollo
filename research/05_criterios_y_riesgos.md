# 05 — Criterios de evaluación, modelos, costes y riesgos

Corte: **29/11/2026**. Investigación documental; no se han contratado servicios ni ejecutado benchmarks. «Documentado» significa que la fuente describe una prestación, no que Cinetic haya comprobado su calidad. Las propuestas técnicas y umbrales de piloto no son resultados medidos. [Catálogo de fuentes](01_fuentes.md).

## 1. Rúbrica transversal y condiciones de exclusión

No elegir modelo por una única puntuación global. Un plano con identidad equivocada, derechos insuficientes o formato incompatible no se compensa con una imagen bonita. Primero aplicar requisitos excluyentes; después comparar calidad, control y coste entre candidatos elegibles.

| Dimensión | Evidencia que recoger | Prueba de aceptación propuesta |
|---|---|---|
| Control creativo | Acción/cámara/encuadre/look/luz/tiempo fijables, referencias efectivas y parámetros ignorados | Mismas instrucciones por motor, cambios de un factor, inspección del resultado y regresiones |
| Calidad real | Resolución original y derivada, códec, bitrate, anatomía/texto, flicker, contacto/física, labios | Revisión del clip completo y montaje; conform y QC de archivo final por destino |
| Escala | Concurrencia, cuotas, p50/p95, colas, timeout, cancelación, reintentos y downtime | Un episodio representativo y luego varios concurrentes; reproducir fallos sin duplicar trabajo |
| Continuidad | Identidad, vestuario, espacio, props, estado narrativo, voz y estilo | Retornos, flashbacks y segundo capítulo con recursos compartidos; no solo clips adyacentes |
| Trazabilidad | IDs/versiones/hashes, texto enviado, modelo/endpoint real, seed expuesta, coste/autor | Reconstruir linaje completo del seleccionado y de descartes sin usar el canvas externo |
| Independencia | Contrato neutral, materiales propios, adaptadores y exportación | Producir la misma intención con un segundo proveedor sin reescribir guion/biblia |
| Coste y tiempo final | Consumo de todos los intentos y horas humanas de acabado | Comparar por segundo útil aprobado y por minuto entregado, no por clip generado |
| Género y entrada | Idea sin imágenes, texto, referencias completas, real/híbrido; ratios | Un caso por entrada y perfiles promo, ficción/vertical, factual y educativo |
| Operación y derechos | Plan/territorio/licencia, retención/DPA, datos enviados, control de acceso | Elegibilidad revisada antes de gastar; sin referencias ajenas o permisos caducados |
| Editabilidad | Medios, handles, tracks, IDs, grafismos, stems, captions, pérdidas conocidas | Abrir/editar/reabrir/relink en Premiere y comparar vuelta cuadro a cuadro |

Condiciones de exclusión del piloto comercial: licencia incompatible con Zoopa o destino; endpoint retirado; falta de derecho sobre referencias; imposibilidad de conservar los outputs aprobados; falta de aislamiento de cliente; pérdidas de edición no comunicadas; coste sin tope o estado no reconciliable. Para capacidades desconocidas no inventar un valor: marcar pendiente de verificación y no tratarlas como disponibles.

## 2. Límites actuales y diseño de pruebas

La coherencia de una película no es equivalente a la duración máxima de un clip. Primer/último frame pueden ayudar a fijar extremos, pero no garantizan la actuación intermedia, eje, manipulación, identidad en perfil ni geometría de un retorno. Un clip multi-shot tampoco asegura cobertura editable ni continuidad de un capítulo. Los papers y demos de [02](02_flujo_maestro.md) aportan mecanismos a evaluar, no certificación de producción.

Pilotos separados y complementarios:

1. **Extracción/planificación:** guion real, idea sin imágenes, guion literario y material mixto. Medir omisiones, etiquetas falsas, referencias mal vinculadas, hechos inventados y tiempo de corrección.
2. **Continuidad:** 24 planos, tres personajes originales, dos localizaciones y dos objetos, looks, retorno y flashback; [protocolo detallado en03](03_modelo_de_datos.md). Cero errores críticos en seleccionados es un objetivo propuesto, no una tasa conseguida.
3. **Calidad audiovisual:** 12–20 planos difíciles, mismos inputs y presupuesto limitado; evaluar cámara, física, anatomía, diálogo, oclusión, texto, 9:16 y fuentes reales.
4. **Audio:** narración, escena con varios hablantes, pronunciaciones, actuación, doblaje y lipsync de perfil/oclusión. Escucha ciega con hablantes nativos.
5. **Intercambio y operación:** prueba pequeña y episodio de25 min; fallos de red, job duplicado, respuesta tardía, dos editores concurrentes y relink en otra estación; pruebas de Premiere en02.
6. **Entrega:** archivo final, monitorado adecuado, loudness por spec, artefactos IA, sincronía y documentación de derechos; repetir QC tras cualquier cambio.

Registrar todos los intentos, no solo el mejor. No sumar resultados de estudios con métricas diferentes ni usar rankings genéricos como benchmark de series españolas. Objetivo de comparación: cumplir el encargo con intervención humana asumible y coste reproducible.

## 3. Riesgos priorizados y mitigación

| Riesgo | Consecuencia | Mitigación propuesta y señal de control |
|---|---|---|
| API o modelo retirado | Workflow interrumpido, receta no reproducible | Registro de ciclo de vida, adaptadores alternativos y conservación de outputs; comprobar antes de nuevos lotes |
| Identidad/continuidad derivada | Descartes masivos o error narrativo | Canon, looks, tiempo diegético, referencias aprobadas, revisión de retornos y anclas |
| Contaminación de memoria | Error generado se convierte en nueva verdad | Propuesta/observación/canon separados; admisión revisada y versión de estado padre |
| Dependencia de agregador | Cuenta/precios/políticas condicionan todo | Datos/cola/storage propios, segunda ruta y exportación completa; modelos no ocultos por modo Auto |
| Reintento con resultado desconocido | Doble cobro y tomas duplicadas | Persistir request ID, reconciliar; estado distinto de fallo definitivo, idempotencia cuando exista |
| Corrección global sin alcance | Cientos de regeneraciones y pérdida de aprobados | Informe de impacto selectivo, presupuesto, ramas y snapshots inmutables |
| Edición simultánea | Última escritura pierde trabajo | Control de revisión/transacciones, conflictos visibles y autoridad por tipo de decisión |
| Pérdida en XML/NLE | Montaje distinto o no editable | Matriz de elementos y roundtrip; nunca afirmar equivalencia por importar sin error |
| Aspecto log falso/HDR nominal | Transformación equivocada y entrega rechazada | Medir/interpretar fuente real; colorista y perfil de entrega; no inferir IDT del prompt |
| Música/voz con derechos insuficientes | Pieza inutilizable para TV/cine | Verificar términos por plan/destino/cliente; consentimientos y contratos versionados |
| Datos de casos reales | Exposición de víctimas, voces o archivos confidenciales | Minimización, aislamiento, DPA, retención/región verificadas; local cuando convenga |
| Hechos o evidencias inventados | Desinformación/daño reputacional en true crime | Documentalista, fuentes, reconstrucción marcada y aprobación editorial/legal |
| Coste de selección y acabado | Promesa económica irreal | Coste por segundo aprobado y horas de departamento; no extrapolar demo a25 min sin medir |
| Modelo abierto no elegible | Incumplimiento territorial/comercial | Revisar código, pesos, encoders, datos y destino; permiso no se hereda entre componentes |
| Contenido externo adversarial | PDF/página intenta dar órdenes al agente | Fuentes como datos, privilegios mínimos, herramientas acotadas y sin acciones pagadas por instrucción del material |
| Fallos de archivo/retención | Dependencia de URLs o proveedor cerrado | Descarga con checksum, manifiestos, backups y restauración probada |
| QC automático sobreconfiado | Falso aprobado técnico o creativo | Medidores deterministas para normas, revisión humana completa; IA solo ayuda a detectar |

## 4. Modelo económico y capacidad

Presupuestar por capítulo y por plano, distinguiendo exploración, generación, reparación y acabado. Reservar techo de gasto por lote, cap de reintentos y margen de contingencia. Modelos en tokens, imágenes, segundos o frames no se comparan sin normalizar sus unidades. Los planes web «ilimitados» pueden no aplicar a API/MCP/Canvas.

Fórmula propuesta: `coste_total / minutos_finales_aprobados`. Incluir descartes, pruebas, upscale/interpolación, GPU/tiempo ocioso, transferencia, almacenamiento, licencias y horas de escritura/dirección/revisión/montaje/VFX/color/sonido/QC. El tiempo final depende de ruta crítica y colas, no de dividir la suma de tiempos por número de workers.

La calidad de una secuencia de veinte segundos puede ser una buena prueba inicial; no acredita coste ni plazos de25 min. Separar coste de primer plano aceptable, coste de raccord, coste de cambios de cliente y coste de nuevas versiones lingüísticas. Obtener tarifas reales de las cuentas y destinos antes de cerrar el business case. No se ha calculado rentabilidad de Zoopa con números operativos que aún no se tienen.

## 5. Hallazgos que cambian la arquitectura

**El nombre del modelo no acredita disponibilidad operativa.** OpenAI conserva la ficha Sora 2 Pro, pero el registro oficial fija la retirada de Videos API y Sora 2/Pro el 24/09/2026, sin sustituto equivalente. No debe proponerse Sora como motor contratable actual. [OpenAI: retiradas](https://developers.openai.com/api/docs/deprecations).

**Veo 3.1 tiene vías distintas:** los endpoints preview de Gemini API cerraron el 22/10/2026; la documentación dirige a modelos GA de Google Cloud o Gemini Omni Flash 1.2. Este último admite clips de 3–15 s con audio nativo y edición/extensión conversacional. No trasladar automáticamente precio o parámetros de preview a Cloud. [Google: generación de vídeo](https://aistudio.google.com/docs/video).

La matriz debe mantenerse por proveedor + endpoint + región + versión, nunca solo «Kling» o «Nano Banana». Un agregador con muchos modelos puede ser una primera vía de integración, pero no sustituye la independencia: conservar adaptadores, exportación de fuentes y recetas, almacenamiento propio, posibilidad de segundo proveedor y contratos propios. La ruta Magnific actual debe quedar como importador histórico, no como motor de workflow.

## 6. Matriz de selección y controles

Leyenda: **documentado** = capacidad descrita en API/repositorio oficial, no calidad comprobada por Cinetic; **por probar** = no validada con benchmark del proyecto; **ND** = no establecido en esta revisión. Precios USD antes de impuestos, descuentos, referencias de pago, variantes de resolución y reintentos. «Desde» nunca equivale al coste del plano final.

| Familia / versión confirmada | Resolución y duración documentadas | Control útil para Cinetic | Integración / costes / límites |
|---|---|---|---|
| Sora 2 / 2 Pro | Histórico; no especificar como oferta actual | Histórico de texto/imagen y audio | API retirada 24/09/2026. Excluir de shortlist activa, preservar metadatos de material antiguo |
| Veo 3.1 GA | Ver ficha exacta Cloud; variantes distintas | Audio y habla; aptitud para referencias y endpoints concretos debe verificarse por ruta | Cloud GA; preview Gemini retirado. Contrastar región UE, cuota y tarifa Cloud antes de presupuestar |
| Gemini Omni Flash 1.2 | 3–15 s, audio; catálogo Runway anuncia 360p–4K | Texto, referencias, keyframes, edición y extensión | Google directo y Runway; desde $0.02/s en catálogo de este último; no equiparar tarifas |
| Kling 4.0 / Flash | 3–30 s 720/1080 en 4.0; Flash 3–20 s 720 | Texto, frames, imágenes/vídeos de referencia, edición de vídeo; cámara exacta por probar | Catálogo API Runway: desde $0.157/s / $0.094/s. Acceso directo Kling requiere revisar contrato regional |
| Seedance 2.5 / Flash | Hasta 30 s; 480/720/1080/4K, Flash 480/720 | Referencias multimodales y edición; control temporal no equivale a continuidad garantizada | ByteDance confirma audio-vídeo conjunto; Runway desde $0.20/s / $0.13/s |
| Runway Gen-4.5 / Gen-4 Turbo | T2V/I2V / I2V; límites exactos por endpoint | Preferir I2V desde still aprobado; cámara en prompt es intención | API propia: $0.12/s / $0.05/s; Aleph 2.0 edición con keyframes $0.28/s; Act-Two performance $0.05/s |
| WAN 3.0 / Prime servicio | 2–30 s; 480/720/1080; audio nativo | Referencias imagen, vídeo y audio | Runway desde $0.05/s / $0.068/s; no asumir pesos abiertos por compartir nombre Wan |
| Wan2.2 abierto | TI2V-5B: 720 nominal = 1280×704 / 704×1280 | T2V/I2V; ecosistema no es contrato común de controles | Self-host, 24 GB VRAM con offload para configuración descrita; 80 GB mejora ejecución. Fijar checkpoint y licencia; API alojada factura aparte |
| LTX-2.5 (repositorio LTX-2) | Límites de cada pipeline y memoria por medir | TI2Vid, keyframes, A2Vid, DubIt, IC-LoRA, upscalers espacial/temporal; entrenamiento LoRA | Código Apache-2.0; pesos LTX-2.x Community License separada. Modelo 22B + encoder 12B: no prometer ejecución fluida en GPU de consumo sin prueba |
| HunyuanVideo 1.5 | T2V/I2V; ruta destilada 480p | Alternativa técnica evaluable solo si derechos disponibles | Licencia pública excluye UE, Reino Unido y Corea del Sur. No seleccionar self-host Zoopa España bajo ese texto |

Fuentes de la matriz: [catálogo API Runway](https://docs.dev.runwayml.com/guides/models/), [tarifas Runway](https://docs.dev.runwayml.com/guides/pricing/), [Seedance 2.5](https://seed.bytedance.com/en/seedance2_5), [Wan2.2](https://github.com/Wan-Video/Wan2.2), [LTX](https://github.com/Lightricks/LTX-2), [licencia Hunyuan](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE). Son fuentes de proveedor, no pruebas independientes de calidad.

### Imagen y referencias

- **FLUX.2**: familia max/pro/flex/klein; hasta 4 MP y hasta diez referencias según variante. API directa; pesos y fine-tuning varían. Klein 4B Apache-2.0, dev exige régimen comercial específico; «pesos descargables» no significa licencia libre comercial. Útil para model sheets, composición, vestuario y variaciones con identidad. [Capacidades](https://docs.bfl.ai/flux_2/flux2_overview), [licencias](https://help.bfl.ai/articles/9272590838-self-serve-dev-license-overview-pricing).
- **Nano Banana 2.1**: confirmado en catálogo alojado como imagen/edición 1K–4K con thinking; anterior Nano Banana, Pro y 2 siguen teniendo identificadores distintos. No tratar «Nano Banana» de la demo como versión actual inequívoca. Catálogo: desde $0.04/imagen; comparar tarifa y límites de Google directo antes de producción.
- **Seedream 5.5 / Layers**: catálogo anuncia 1K/1.5K/2K y transparencia; Layers separa base y capas. Desde $0.02/imagen. Una capa generada no garantiza un matte estable en movimiento. Confirmación aquí por distribuidor API, no contrato directo ByteDance.

### Contrato de capacidades recomendado (propuesta Cinetic)

Cada adaptador anuncia T2I/I2I/T2V/I2V/V2V, número y tipo de referencias, primer/último frame, extensión, audio, máscara, profundidad/pose/cámara, semilla, duraciones, resoluciones, fps, ratios, límites de fichero, moderación y región. **No convertir ausencia de control en parámetro ficticio.** Si el último frame no se soporta, ofrecer generación condicionada inicial + corte/alternativa, con aviso creativo y nuevo presupuesto.

Guardar por ejecución: identificador de plano/toma, versiones de guion y fichas, hashes de referencias y audio, prompt original y expandido, prompt negativo si procede, modelo y snapshot, endpoint, job ID, semilla solicitada/real si se devuelve, controles efectivos y descartados, tiempos, facturación estimada/real, motivo de fallo, licencia y consentimiento vigentes, resultado original y derivaciones. Una misma semilla no garantiza reproducción entre revisiones del proveedor.

Chaining: utilizar frame de salida aprobado como referencia del siguiente clip solo si la puesta en escena lo pide; no encadenar ciegamente un capítulo porque acumula degradación y congela errores. Los looks y la biblia de continuidad son anclas más estables; conservar clean plates y planos recurso. Primer/último frame resuelven extremos, no garantizan el recorrido ni manos, miradas, props o eje.

Upscale, interpolación y conversión HDR son trabajos separados. Guardar origen y versión; volver a inspeccionar piel, letras, logos, bordes, partículas, motion blur y flicker. No reclamar detalle real recuperado ni color de cámara por reconstrucción generativa.

## 7. Audio completo como producción propia

### Voz, interpretación y continuidad

**Eleven v4 y v4 Turbo** están documentados por ElevenLabs: 90+ idiomas, clonación, diálogo multihablante; v4 admite 100.000 caracteres en directo. El límite de 2.500 caracteres del distribuidor Runway es distinto: no extrapolar a API directa. Multilingual v2 se mantiene como opción descrita para largo formato estable, no hay razón para asumir que el modelo más nuevo gana todos los casos. [Modelos](https://elevenlabs.io/docs/overview/models).

Propuesta: ficha de voz por personaje/locutor, idioma/acento, rango interpretativo, pronunciación de nombres, velocidad, pausas, edad narrativa y estado emocional por escena. Castings ciegos con frases del proyecto y autorización antes de clonar. Generar por unidad interpretativa con contexto anterior/posterior, no palabras aisladas ni 25 minutos de una vez; conservar texto, pronunciaciones, toma, dirección, audio limpio y aprobaciones.

El doblaje requiere ASR/diarización revisados, adaptación de traducción a intención y duración, casting, interpretación y revisión de hablante nativo. Eleven Dubbing anuncia 90+ idiomas; edición y regeneración de transcripción en API v2 exigen Enterprise según documentación actual. No prometerlo con una suscripción básica. [Doblaje](https://elevenlabs.io/docs/eleven-creative/products/dubbing).

Lipsync es una etapa posterior y versionada, asociada a toma de voz aprobada. Evaluar perfil, dientes, lengua, oclusiones, barba, manos sobre cara, varios hablantes, cambios de plano y labios pequeños. [MuseTalk](https://github.com/TMElyralab/MuseTalk) y [LatentSync](https://github.com/bytedance/LatentSync) aportan implementación pública para pruebas; verificar pesos y dependencias antes del uso comercial. No atribuir autorización comercial a todos los componentes porque el código principal tenga licencia permisiva. Alternativa de performance: Act-Two; una buena demo frontal no prueba drama multicapítulo.

### Música, SFX, ambientes y stems

Eleven Music recomienda **music_v2_5**, con music_v1 en retirada el 31/01/2027. Admite estructura, instrumentos/voces, edición por secciones y referencia de audio corta; uso comercial depende de términos y plan. Exigir permiso para referencias, no pedir imitación de artista como atajo de clearing. [Documentación musical](https://elevenlabs.io/docs/overview/capabilities/music).

Stable Audio 3.0 confirma familia API y pesos con datos licenciados según el proveedor. Small/Medium bajo Community License con umbral de ingresos; por encima de $1M (incluyendo afiliadas según condiciones) hace falta licencia distinta. Código MIT no sustituye licencia de pesos. Solicitar presupuesto de Zoopa según ingresos y servicio a clientes. [Familia](https://stability.ai/stable-audio), [licencias comerciales](https://kb.stability.ai/knowledge-base/stable-audio-commerical-and-usage-licensing).

Propuesta de flujo: spotting musical/SFX por secuencia; mapa de temas de serie; tempo y puntos de giro; composición o biblioteca; aprobación; montaje musical con colas y handles; Foley/ambientes por capas; premezcla y mezcla. Separar ambientes continuos de impactos sincronizados. Vídeo con audio nativo puede servir como referencia de intención, pero no garantiza pistas DX/MX/FX independientes ni mezcla editable.

Entregables propuestos: diálogos por personaje, VO, ADR, Foley, FX, ambientes, música por cues y stems disponibles, DX/MX/FX, M&E, full mix y versiones lingüísticas. Los stems extraídos de una mezcla pueden contener sangrado y artefactos; no son equivalentes a pistas originales. No prometer stems instrumentales nativos si el endpoint solo entrega estéreo. Conservar licencia de composición, master, sincronización y territorio/ventana; una afirmación de entrenamiento licenciado no elimina derechos de referencias aportadas ni obligaciones de distribución.

### Mezcla y QC

Propuesta de trabajo: audio lineal WAV/PCM 48 kHz y 24 bits, frecuencia y disposición según entrega; timecode compartido, nombres estables, colas y handles, sin compresión perceptual intermedia. Edición de respiraciones y ruido, ajuste de ADR, EQ/dinámica, reverberación coherente con localización, automatización y ducking editorial; escuchar inteligibilidad y fatiga en altavoces y auriculares. Conservar mezcla editable y decisión humana, no solo normalización.

Para perfil europeo de broadcast, EBU R128 usa referencia **−23 LUFS**, con tolerancias y medición de programa, LRA y true peak; guía de producción cita máximo **−1 dBTP**. La especificación contractual de cada canal prevalece y puede imponer límites más estrictos, disposición de canales y requisitos de promos. Medir el programa completo, y repetir sobre el fichero final codificado. No confundir pico de muestra con true peak ni normalizar cada plano a −23 LUFS. [R128](https://tech.ebu.ch/publications/r128), [Tech 3343](https://tech.ebu.ch/docs/tech/tech3343.pdf).

## 8. Híbrido, VFX y composición

Propuesta: ingesta de originales con checksum y metadatos, proxies, TC y conformado; fotos y scans con derechos; localizaciones y personajes con reglas de alteración. Clasificar cada plano: real intacto, real retocado, extensión de decorado, sustitución de elemento, inserto IA, performance transfer, reconstrucción íntegra. La clasificación guía proveedor, coste, validación y transparencia.

Para integrar: clean plate, tracking de cámara/objeto, rotoscopia/mattes, profundidad y oclusiones, sombras y reflejos, óptica/distorsión, grano y motion blur; composición y etalonaje en espacio de trabajo definido. Generar fondos/elementos por separado cuando importe el control; preservar original, alfa/mattes y renders de composición. V2V global puede mover caras, uniformes o evidencias; evitarlo como acabado automático sobre material factual.

True crime requiere validación editorial especial: la recreación nunca demuestra hechos; almacenar origen, referencia documental, elementos inventados y rótulo acordado. No confundir aparición de una persona con autorización de clonación ni recuperar información inexistente en una foto. El modelo puede cambiar escudos y números aunque el prompt los enumere. Logos y rótulos: preferir assets autorizados en composición con tipografía determinista.

## 9. Derechos, consentimiento y datos — decisiones de producto

La LO 1/1982 contempla consentimiento expreso y protección de imagen/voz/honor, con excepciones contextualizadas. Un personaje público o foto en internet no concede licencia ilimitada. Mantener revisión jurídica para recreaciones de víctimas, fallecidos, menores, publicidad y atribución de delitos. [BOE consolidado](https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196). La página consultada conserva actualización 23/06/2010: no dar por vigente una reforma anunciada en prensa sin publicación legal comprobada.

RGPD: imágenes y voces identificables pueden ser datos personales; el tratamiento de biometría de categoría especial depende de identificación unívoca y contexto, no todo WAV es automáticamente dato biométrico especial. Definir responsable/encargado, base jurídica, finalidad, minimización, conservación, acceso, contrato de tratamiento y transferencias; valorar evaluación de impacto según riesgo. [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

El artículo 50 del Reglamento de IA contiene obligaciones de transparencia para deepfakes; las obras evidentemente artísticas/creativas/ficcionales tienen una modalidad adaptada que no debe perjudicar el disfrute, no una exención universal. Proponer registro y exportación de decisiones de marcado, créditos, metadatos y documentación; comprobar aplicación y rol concreto con asesoría. [Reglamento de IA consolidado](https://eur-lex.europa.eu/eli/reg/2024/1689).

Consentimiento propuesto por activo: titular y acreditación; permiso para imagen/voz, clonación, entrenamiento/fine-tuning y generación diferenciados; proyectos, idiomas, territorios, canales, duración, uso promocional, compensación, proveedores, conservación, revocación y reutilización. Versionar contrato y vincularlo a fichas/derivados. Revocación o vencimiento bloquea nuevas generaciones y abre revisión de usos existentes según contrato; no borrar indiscriminadamente evidencias ni prometer retirada de másteres ya distribuidos.

## 10. Coste por minuto final y benchmark

Fórmula propuesta: **coste total / minutos finales aprobados**. Numerador = generaciones de imagen + vídeo + audio facturadas (aceptadas y descartadas) + reintentos + upscales/interpolación + GPU y tiempo ocioso + almacenamiento/egress + licencias + horas humanas de guion/dirección/revisión/composición/montaje/mezcla/QC + contingencia. No sumar cuota y consumo dos veces si cuota incluye créditos; imputar amortización y operación self-host.

Ejemplo exclusivamente hipotético: 60 s finales; clips de 6 s de los que se usan 4; 15 planos; 4 intentos/plano; tarifa $0.12/s → 360 s generados, $43.20 de vídeo, antes del resto. Con 2 horas de trabajo a €50/h son €100 adicionales; convertir moneda con tipo elegido, no sumar USD y EUR. A 25 minutos, extrapolar solo sirve como escenario inicial: continuidad y aprobaciones pueden modificar mucho la tasa de aceptación. Medir R = segundos facturados / segundos finales útiles; coste vídeo/minuto = 60 × tarifa × R.

Benchmark propuesto (sin resultados ficticios): 12–20 planos representativos de documental/true crime, diálogo, promo con producto/logo, ficción/vertical y híbrido; mismos stills aprobados y restricciones, presupuesto y número de intentos limitado. Revisores ciegos puntúan identidad, vestuario, localización, manos, interacción, cámara/eje, continuidad temporal, lipsync, texto/logos y facilidad de edición. Registrar éxito técnico, éxito creativo, latencia p50/p95, consumo, segundos útiles, causas de rechazo y horas humanas. Comprobar 16:9/9:16, dos personajes, oclusión, movimiento rápido, noche, piel y objetos pequeños.

Recomendación: dos motores alojados con perfiles diferentes y un candidato self-host con licencia válida; consolidar primero imagen aprobada→I2V→revisión→montaje, después diálogo/performance e híbrido complejo. Seleccionar por coste del plano aprobado y control, no por ranking de demo. ND que deben quedar abiertas: cuotas/región y SLA de cada cuenta, costes negociados, marcas de agua, retención de uploads, uso de datos para entrenamiento, indemnización, licencia comercial exacta del cliente, rendimiento GPU, reproducibilidad y porcentaje de descarte real.

## 11. Audio: decisiones y capacidades verificadas

| Área | Evidencia primaria y límite | Decisión propuesta |
|---|---|---|
| Interpretación TTS | Eleven v4: 90+ idiomas, multihablante y controles expresivos. Multilingual v2 se presenta como opción estable para largo formato. Los modelos y límites cambian por ruta | Comparar narración larga y drama; no elegir por novedad. Fijar modelo, voice ID y muestras aprobadas [A1] |
| Voz original | Voice Design API genera previews desde descripción; después se guarda la candidata elegida. Tiene modelos propios y no equivale al modelo TTS posterior [A2] | Crear voces de personajes originales sin buscar semejanza con personas reales; casting con texto real y modelo final |
| Alternativa local | Qwen3-TTS ofrece diseño de voz, CustomVoice y Base/clonación; repositorio y licencias Apache-2.0 consultados. El proveedor describe español entre sus idiomas [A3] | Candidato de benchmark self-host; no prometer equivalencia actoral, acentos o estabilidad sin escucha. Fijar checkpoint y dependencias |
| Lipsync especializado | Sync documenta API y detección de hablante; familias lipsync-2, 2-pro y sync-3 con controles distintos, disponibilidad por cuenta [A4] | Probar por plano, guardar vídeo anterior; aprobar cara e interpretación después de procesar |
| Localización integrada | HeyGen documenta traducción de vídeo y acceso API; es evidencia de capacidad, no garantía de sincronía perfecta [A5] | Candidato para presentadores y localización; no dar por probado drama multicámara ni control de cada réplica |
| Música | Eleven Music recomienda music_v2_5; music_v1 se retira el 31/01/2027; admite estructura, secciones y referencias cortas [A6] | Música por cues y temas de serie, evitando una cama continua de 25 minutos |
| Música/SFX alternativos | Stable Audio 3.0 dispone de familia abierta y vía API; licencia comercial de pesos y servicio alojado son regímenes distintos [A7] | Segundo proveedor y posible self-host tras verificar licencia para Zoopa y afiliadas |
| SFX | Eleven API documenta duración, estilo y looping [A8] | Generar ambientes continuos y eventos sincronizados como activos distintos |
| Separación | Demucs separa fuentes musicales; repositorio original archivado desde enero de 2025 [A9] | Herramienta de rescate/prueba, no sustituto de originales ni garantía de soporte mantenido |

**Inconsistencia a resolver antes de integrar:** ficha de modelos Eleven v4 anuncia 100.000 caracteres; FAQ de precios todavía indica 10.000. No construir lotes de producción con el mayor límite sin comprobar endpoint y cuenta. Guardar respuesta de error, cuota y límites efectivos. [A1, A10]

## 12. Flujo propuesto: del diálogo a un máster editable

1. **Desglose sonoro y derechos.** De guion aprobado obtener réplicas con IDs persistentes, locutor/personaje, idioma, intención, interlocutor, contexto, pausas, respiraciones, solapes, sonidos vocales y condición dentro/fuera de campo. Registrar música diegética y no diegética, acciones de Foley y ambientes. La ficha de voz hereda edad narrativa, acento, pronunciaciones y referencia interpretativa de serie. Consentimiento para voz real, clonación y reutilización se verifica antes de enviar muestras; una autorización de imagen no cubre voz automáticamente.
2. **Casting y dirección.** Ofrecer actor grabado, voz licenciada, voz diseñada y clon autorizado como alternativas de producción. Probar frase neutra, emoción contenida, discusión, susurro y nombres propios. Elegir voz en el idioma y modelo definitivos. Un prompt de personalidad no garantiza voz única ni registro actoral consistente. Guardar clips de referencia aprobados, no solo adjetivos.
3. **Lectura temporal/animatic.** Generar toma provisional por escena o unidad interpretativa con contexto anterior y posterior; mantener cada réplica identificada y alternativas seleccionables. Ajustar guion y animatic según actuación. Generar una conversación completa puede mejorar reacción y solapes, pero si entrega una mezcla única se pierde edición independiente: exigir canales o separar tomas y construir solapes editorialmente.
4. **Aprobación de voz y timing.** Revisión de pronunciación, intención, identidad, acento, omisiones, palabras añadidas, pausas y velocidad. ASR/alineación ayuda a localizar, pero el texto reconocido no certifica actuación correcta. Guardar duración real, inicio/fin a muestra y relación con tiempo de secuencia. Aprobar voz antes de vídeo/lipsync cuando la escena depende de diálogo. No forzar cualquier traducción a la duración original con estiramiento extremo.
5. **Animación/performance/lipsync.** Para imagen IA construir vídeo alrededor de actuación aprobada cuando el motor lo permita. Para vídeo existente, aplicar sincronía labial como derivación. Conservar encuadres de reacción y planos recurso como soluciones creativas. Un audio nuevo invalida sincronía labial y puede invalidar duración, montaje, subtítulos y mezcla; una voz nueva que conserva duración aún requiere QC facial. No regenerar automáticamente planos ajenos a la dependencia.
6. **Edición de diálogo y espacio.** Conservar original sin procesar. Editar clics y respiraciones molestas, sin eliminar todas las inhalaciones ni silencios expresivos. Añadir room tone coherente y colas en cortes; una voz sintética seca exige distancia, reverberación y perspectiva compatibles con imagen. No mezclar ruido de rodaje y silencio digital sin transición. Reducción de ruido agresiva puede crear burbujeo y perder consonantes.
7. **Spotting y montaje sonoro.** Música con cue ID, tema, compases/tempo, puntos de entrada/salida, giro, resolución y cola. Foley separado para pasos, ropa, manipulación y contacto. Ambientes por localización/hora y continuidad entre planos. Evitar que un generador añada voz o melodía no solicitada. Aprobar también cada loop: la etiqueta looping no demuestra ausencia de costura o variaciones fatigantes.
8. **Premix, mezcla y entrega.** Trabajar con fuentes separadas DX/VO/ADR, Foley, FX, ambientes y música; automatizar niveles, EQ y dinámica como punto de partida revisable. Un mezclador valida inteligibilidad, perspectiva, transiciones, enmascaramiento, fatiga y downmix. Exportar full mix, DX/MX/FX y M&E sincronizados con inicio y longitud comunes, además de fuentes y proyecto/intercambio comprobado en Premiere. **M&E** requiere reponer pasos, respiraciones no lingüísticas y ambientes perdidos al retirar diálogos; no es simplemente silenciar DX. Los estándares y stems contractuales prevalecen.

Para doblaje: transcripción/diarización revisada → traducción y adaptación de intención, humor y duración por profesional nativo → casting por idioma → takes → alineación → lipsync opcional → mezcla sobre M&E → revisión lingüística y técnica. Mantener vínculos entre réplica fuente y adaptación, permitiendo división/fusión; no asumir una correspondencia de una frase a una frase. Preservar una guía de pronunciación de nombres y marcas por idioma. Interpretación, sincronía y semántica se aprueban por separado.

## 13. Stems, formatos y QC

**Propuesta de trabajo:** WAV/BWF PCM 48 kHz, 24 bits para producción; conservar siempre frecuencia/profundidad originales y registrar conversiones. Un MP3 convertido no recupera información. No todas las APIs ofrecen PCM 48 kHz o stems nativos: solicitar formatos efectivos antes de contratar. Stems musicales extraídos pueden tener sangrado, bombeo y pérdida de fase; no tratarlos como multitrack de composición. Separación de voces/canción no resuelve universalmente DX/MX/FX de una película. [A9]

| Perfil | Regla verificada | Aplicación Cinetic |
|---|---|---|
| EBU R128 | −23 LUFS integrado; EBU explica ±0,2 LU general y ±1 LU cuando no es prácticamente alcanzable, p. ej. directo. Tech 3343 recomienda máximo −1 dBTP en producción PCM [A11] | Medir programa completo con BS.1770/EBU mode; no normalizar todos los planos a −23 |
| Distribución con compresión | Tech 3343/3344 contempla −2 dBTP para sistemas como MPEG1 L2/AC-3; margen concreto depende de codificación [A12] | Perfilar por canal/códec y medir fichero final decodificado; −1 no es límite universal de entrega |
| ATSC A/85, Anexo M2026 | Sin metadatos/acuerdo, referencia −24 LKFS; máximo −2 dBTP. Largo: diálogo integrado; corto: programa completo. [Anexo vigente julio2026](https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf) | Perfil propio para destino; no trasladar algoritmo/gating o tolerancias EBU de forma ciega. A13 se conserva solo como antecedente histórico |

La spec del receptor define canales, orden, sonoridad, rango, stems y metadatos. No existe un LRA máximo universal para todo género. QC automatizable: duración, canales, sample rate, silencios anómalos, clipping, true peak, integrado, DC/errores de fichero y sincronía básica. QC humano: diálogo contra imagen, plosivas, artefactos, respiraciones, nombres, continuidad, emoción y mezcla en mono/estéreo/altavoces pequeños. Escuchar el máster completo, comprobar la codificación final y guardar informe con versión del medidor y preset. La normalización no sustituye mezcla.

## 14. API, costes, derechos y conservación

Precios públicos consultados, USD, sin impuestos, compromisos ni contrato Enterprise: Eleven TTS v4/v3/Multilingual v2 $0,08/1.000 caracteres y v4 Turbo $0,04; Music $0,15/min; SFX/Voice Changer/Isolator $0,12/min; Dubbing v2 $2,20/min fuente por idioma destino. Son unidades distintas, no coste del minuto final aprobado. [A10] Sync lipsync se cobra por **frames de salida**, equivalentes a 25 fps a $0,04–0,05/s (2), $0,067–0,083/s (2-pro) y $0,107–0,133/s (3), más suscripción; doblaje y lipsync se facturan aparte. Verificar precio a fps finales. [A14]

Ejemplo aritmético hipotético: 25 min con 30.000 caracteres, tres tomas completas a $0,08/1.000 = $7,20 TTS; no incluye dirección, revisión, edición ni licencia de voz. Un minuto de lipsync 2 a $0,05/s y cuatro intentos = $12 antes de cuota. La necesidad de rehacer vídeo puede dominar el ahorro de TTS. Presupuestar por réplicas y planos aprobados, registrando descartes y tiempo humano.

**Hallazgo contractual decisivo:** Music Terms del 09/10/2026 limita derechos según plan y elegibilidad de empresa; la tabla estándar excluye film/TV/radio/Studio Games y reserva derechos ampliados a modalidades Enterprise. No inferir que Starter+ sirve para una serie televisiva porque la página de precios diga comercial. Pedir cobertura escrita para destino, cliente, territorio, reutilización y versión de términos; los prompts musicales tampoco pueden identificar artistas/canciones como atajo. [A15] Stable Audio Community para Small/Medium tiene umbral de ingresos de $1M considerando afiliadas; fuera del régimen hay que contratar licencia separada. Código MIT no sustituye licencia de pesos. [A7]

Eleven conserva datos por defecto; ZRM es Enterprise, por endpoints compatibles, nunca la interfaz web. Clones necesitan almacenamiento para seguir funcionando; desactivar logs de generación no elimina el activo de voz. [A16] Sync exige acuerdo Enterprise para zero retention. [A14] Retención exacta, región, entrenamiento y borrado HeyGen/otros: **no establecidos aquí**; contrato/DPA y prueba de borrado son pendientes, sin dar por hecho privacidad por ser plan pagado.

Propuesta: almacenamiento propio de audio, manifests de licencia, consentimientos, receta/versiones, hashes y job IDs; URLs de intercambio con caducidad, acceso por rol y auditoría. Ficha de voz independiente del voice ID de proveedor para poder cambiar motor, reconociendo que el cambio puede alterar identidad y exigir recasting. Una semilla no garantiza reproducción del servicio futuro. Conservar toma aprobada es más fiable que confiar en regenerarla.

## 15. Prueba de aceptación propuesta

Dataset pequeño antes de series: narración de dos minutos, escena de tres personajes con solapes, susurro/llanto/contenido emocional, nombres en español/catalán e inglés, dos idiomas de doblaje y conversación filmada con perfil, barba y mano sobre boca. Comparar actor, dos motores alojados y Qwen local con presupuesto igualado. Evaluar a ciegas inteligibilidad, actuación, identidad, pronunciación, continuidad y tiempo de corrección; registrar fallos técnicos/coste real, sin convertir una demo en porcentaje de éxito. Probar regeneración parcial tras cambiar una sola frase y exportación/reconformado en Premiere. Criterio: ningún bloqueo editorial, de derechos o QC pendiente para material aprobado; umbrales numéricos se pactan por perfil y prueba, no se inventan como resultados.

## 16. Catálogo de fuentes primarias abiertas

Todas consultadas el 29/11/2026. Las capacidades son declaraciones documentales del proveedor; no resultados de benchmark Cinetic.

- **A1** [ElevenLabs Models](https://elevenlabs.io/docs/overview/models): familias de voz, multihablante, idiomas y límites.
- **A2** [Voice Design API](https://elevenlabs.io/docs/api-reference/text-to-voice/design): previews, creación e identificadores; formato por plan.
- **A3** [Qwen3-TTS oficial](https://github.com/QwenLM/Qwen3-TTS) y [licencia](https://github.com/QwenLM/Qwen3-TTS/blob/main/LICENSE): modelos y vía local; revisar checkpoint exacto al desplegar.
- **A4** [Sync models](https://sync.so/docs/models/lipsync): controles por familia y límites de escenas; calidad declarada por proveedor.
- **A5** [HeyGen Video Translation](https://help.heygen.com/en/articles/10029081-how-to-get-started-with-video-translation): guía del 29/10/2026, menciona API. La ruta developers de documentación API no fue accesible en esta revisión; límites/precios no corroborados.
- **A6** [Eleven Music](https://elevenlabs.io/docs/overview/capabilities/music): versión, retirada v1 y estructura musical.
- **A7** [Stable Audio 3.0](https://stability.ai/stable-audio), [licencias de uso](https://kb.stability.ai/knowledge-base/stable-audio-commerical-and-usage-licensing) y [selector de licencias](https://stability.ai/license): familia y restricciones comerciales.
- **A8** [Eleven Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects): parámetros sonoros y loops.
- **A9** [Demucs oficial](https://github.com/facebookresearch/demucs): separación musical, archivo y licencia del repositorio.
- **A10** [ElevenAPI precios](https://elevenlabs.io/pricing/api): unidades tarifarias y contradicción del máximo de caracteres.
- **A11** [EBU R128](https://tech.ebu.ch/publications/r128), [EBU Loudness](https://tech.ebu.ch/loudness) y [Tech 3343](https://tech.ebu.ch/docs/tech/tech3343.pdf): objetivo, tolerancia y producción.
- **A12** [EBU Tech 3344](https://tech.ebu.ch/files/live/sites/tech/files/shared/tech/tech3344.pdf): distribución, codec y margen de true peak.
- **A13** [ATSC A/85 con Corrigendum 1](https://www.atsc.org/wp-content/uploads/2025/06/A85-2013-with-Corrigendum-No-1.pdf): revisión 2013, corrigendum 2021; anexos H/I y Dialogue Level.
- **A14** [Sync billing](https://sync.so/docs/product/billing): frames, tarifas equivalentes, separación de doblaje y ZDR Enterprise.
- **A15** [Eleven Music Terms](https://elevenlabs.io/music-terms): texto del 09/10/2026 y matriz de derechos por plan.
- **A16** [Eleven ZRM](https://elevenlabs.io/docs/eleven-api/resources/zero-retention-mode): alcance limitado por endpoint/producto y exclusiones.

## 17. Rutas de producción por tipo de material

Todas las filas son propuestas, no funciones acreditadas del prototipo.

| Entrada / objetivo | Ruta recomendada | Restricciones y revisión |
|---|---|---|
| Rodaje ya válido | Conformar original; montaje y acabado convencional | No regenerar personas ni objetos por defecto. Mantener vínculo al original, TC y transformación |
| Foto documental | Copia de trabajo, encuadre/animación 2D o 2.5D; restauración separada | Conservar imagen sin restaurar; distinguir limpieza de reconstrucción; controlar zonas inventadas y parallax imposible |
| Localización real con ampliación | Plate + tracking + fondo/extension generada separada + composición | Aprobar geometría, horizonte, perspectiva, sombras, reflejos y oclusiones |
| Sustituir pantalla, cartel o logo | Track planar/corner pin + asset autorizado determinista | Revisar exactitud del texto/logo en todos los fotogramas; reflejos, desenfoque y oclusión |
| Producto real | Fotografía/escaneo/modelo 3D autorizado para packshot; fondo generado separado | Mantener silueta, proporciones, etiqueta y atributos comerciales comprobables; aprobación de marca |
| Rodaje con eliminación/añadido | Clean plate, roto/mattes, tracking y composición localizada | Revisar antes/después; evitar que el arreglo cambie información factual relevante |
| Vídeo a vídeo para estilización | Nueva derivación con máscara/condiciones si el endpoint las soporta | Puede alterar caras, manos, uniformes, acciones y tiempo; no usar como preservación probatoria |
| Personaje o voz reconocible | Ficha con permisos y alcance de transformación; generación separada | Aprobación editorial y de derechos antes de subir referencias al proveedor; no equiparar posesión de foto con autorización |
| Reconstrucción íntegra de un hecho | Storyboard aprobado, generación y rótulo editorial | Vincular cada afirmación a fuentes; anotar invenciones; no presentar material sintético como archivo del suceso |

La API de modelos debe declarar capacidades reales por versión: imagen/vídeo de entrada, máscara, keyframes, profundidad, cámara, audio y regiones. No aceptar una opción de interfaz si el proveedor no ofrece ese control. V2V es una vía creativa; no equivale a un compositor con capas, geometría y correspondencias conservadas.

## 18. Preparación y composición con control

**Propuesta de paquete por plano híbrido:** originales inmutables con hash; licencia/permiso; metadatos técnicos; frame range y handles; proxy; plate; clean plate; cámara y óptica conocidas o estimadas; tracks 2D/planar/3D; masks y mattes; depth y confianza; elementos generados; escena/proyecto de composición; receta/versiones; render intermedio y revisión. Si falta un dato, registrar desconocido, nunca una focal inventada como metadato de cámara.

1. Ingestar sin recomprimir el original. Extraer resolución, fps constante/variable, TC, canales, espacio y transferencia de color, rango de señal y metadatos disponibles. Crear proxies y documentar cualquier conversión de fps, estabilizado o reencuadre.
2. Desglosar la intervención y aprobar una muestra. Separar lo que debe permanecer idéntico (rostro, texto, producto, evidencia) de lo que puede generarse.
3. Elegir tracking: 2D para traslación/rotación/escala; planar para superficies; solve 3D para cámara y parallax. La profundidad monocular estimada es ayuda de oclusión/relieve, no medición física acreditada.
4. Crear mattes con corrección humana. Revisar pelo, dedos, transparencias, movimiento rápido, cruces, motion blur y bordes que parpadean. Guardar la máscara separada; una segmentación inicial no es un matte final aprobado.
5. Integrar cámara/perspectiva, distorsión óptica, profundidad de campo y motion blur. Resolver oclusiones y contacto: sombras, reflejos, light wrap cuando proceda y rebotes de color. Elegir/documentar la estrategia de distorsión según el plate; no aplicar dos veces la corrección.
6. Trabajar en espacio de composición explícito y hacer coincidir exposición, contraste, balance y luz del elemento. Igualar grano/ruido y textura al final de la integración con revisión en movimiento. Un prompt que pide «log» no identifica curva ni primarias ni crea rango dinámico de cámara.
7. Revisar plano completo a velocidad y fotograma a fotograma en zonas críticas; verificar temporalidad, bordes, texto y discontinuidades. Entregar render y fuentes editables; ensamblar en Premiere mediante la ruta de intercambio que valide el frente de montaje.

Los pasos anteriores son diseño propuesto. Su viabilidad se apoya en funciones documentadas de herramientas, no en una prueba de automatización desatendida: Blender documenta tracking 2D/3D, cámara/objeto y seguimiento planar; el nodo Movie Distortion permite incorporar distorsión derivada del clip. [Manual Blender tracking, edición consultada 5.3](https://docs.blender.org/manual/en/5.3/movie_clip/tracking/introduction.html), [Movie Distortion, 4.5 LTS](https://docs.blender.org/manual/es/4.5/compositing/types/transform/movie_distortion.html). Son manuales versionados sin fecha editorial visible; consultados el 29/11/2026.

## 19. Herramientas controlables y límites de integración

| Ruta | Evidencia primaria | Aplicación propuesta / límite |
|---|---|---|
| Blender | Manual 4.5 LTS documenta ejecución sin interfaz, render y Python | Worker para composiciones/escenas parametrizadas. Preservar `.blend`, versión, plugins y OCIO. La existencia de CLI no convierte el solve/roto en tarea autónoma infalible |
| After Effects | Adobe documenta `aerender`, render automatizado y en varias máquinas; ayuda actualizada 03/11/2026 | Plantillas de grafismo y composición cercanas al equipo Adobe. Renderizar un proyecto preparado no demuestra generación programática de cualquier efecto ni una API web |
| After Effects roto | Roto Brush/Refine Matte, actualizado 15/04/2026, y Object Matte, 09/09/2026, documentan propagación y refinamiento | Asistencia para aislar sujetos, con revisión humana y congelación/versionado de matte; no prometer control remoto completo por API |
| Nuke | Documentación Python 13.1 (2021) acredita `-t` para ejecutar scripts; referencia Roto documenta formas y tracking | Adaptador para compositing complejo por estudio con licencia. Validar versión instalada, render/licencias y plugins antes de elegirlo |
| Fusion/Resolve | Manual oficial Fusion 20.3 documenta consola y scripting Lua/Python | Ruta candidata de composición/acabado; validar por edición instalada acceso externo, Studio, licencia y API. No inferir que todo nodo de IA es controlable desde scripting |

Fuentes: [Blender CLI 4.5 LTS](https://docs.blender.org/manual/en/4.5/advanced/command_line/index.html), [Adobe render automatizado](https://helpx.adobe.com/after-effects/desktop/render-and-export/automate-rendering/automated-rendering-network-rendering.html), [Adobe Roto Brush](https://helpx.adobe.com/after-effects/desktop/roto-brush-and-refine-matte/roto-brush/roto-brush-refine-matte.html), [Adobe Object Matte](https://helpx.adobe.com/after-effects/desktop/roto-brush-and-refine-matte/roto-brush/object-matte.html), [Foundry CLI 13.1](https://learn.foundry.com/nuke/developers/131/pythondevguide/command_line.html), [Foundry Roto](https://learn.foundry.com/nuke/content/reference_guide/draw_nodes/roto.html), [Fusion 20.3 Reference Manual](https://documents.blackmagicdesign.com/UserManuals/FusionManual.pdf). Consulta 29/11/2026; los manuales sin fecha editorial se identifican por versión. No se afirma que sean las últimas versiones comerciales.

## 20. Derechos en España y UE: evidencia normativa y consecuencias propuestas

Esta sección identifica requisitos a evaluar; no certifica la licitud de un proyecto concreto. Los textos consolidados facilitan consulta y deben contrastarse con sus publicaciones oficiales para decisiones jurídicas. No dar por aprobada una reforma por su anuncio o anteproyecto.

**Imagen, voz, honor, fallecidos y true crime.** La LO 1/1982 regula consentimiento expreso y revocable (art. 2), protección de fallecidos (arts. 4–6), imagen/voz publicitaria, honor y datos falsos sobre delitos que menoscaben la dignidad de víctimas (art. 7), y excepciones contextualizadas (art. 8). No establece que toda imagen pública pueda reutilizarse comercialmente. La legitimación tras fallecimiento no equivale a una licencia general heredada ni a una regla universal de caducidad a los ochenta años. **Propuesta:** ficha de derechos por persona/uso; revisión humana antes de reconstrucciones reconocibles, atribuciones de delitos o publicidad. Separar alegación, hecho acreditado y decisión creativa. [BOE LO 1/1982, 05/05/1982; consolidado actualizado 23/06/2010](https://www.boe.es/eli/es/lo/1982/05/05/1/con).

**Menores.** El art. 4 LO 1/1996 protege honor/intimidad/imagen; ciertos usos perjudiciales en medios pueden ser ilegítimos incluso con consentimiento del menor o representantes. **Propuesta:** el permiso parental no desbloquea automáticamente producción/publicación; aprobación específica de protección del menor, minimización y acceso restringido. [BOE LO 1/1996, 15/01/1996; consolidado 05/06/2021](https://www.boe.es/eli/es/lo/1996/01/15/1/con).

**Fotografía, vídeo, logo y música aportados.** Los derechos de reproducción, transformación y comunicación pública son distintos; recibir un archivo no acredita su cesión. La LPI distingue obras fotográficas y meras fotografías y contempla derechos de intérpretes y productores. **Propuesta:** guardar titular, documento, sublicencia/proveedor, finalidad, territorio, canales, plazo, modificaciones y derivados permitidos; revisar además marcas/productos y acuerdos de cliente. No se ha resuelto aquí cada excepción o conflicto de marca. [BOE RDL 1/1996, 12/04/1996; consolidado actualizado 30/03/2022, arts. 17–21 y 128](https://www.boe.es/eli/es/rdlg/1996/04/12/1/con).

**Datos personales y true crime.** RGPD exige base jurídica y finalidad, minimización, seguridad y reglas de encargado/transferencias; art. 9 reserva condiciones especiales a biometría destinada a identificación unívoca y otras categorías; art. 10 restringe datos de condenas/delitos. No todo retrato o WAV es automáticamente biometría especial. Considerando 27 excluye datos de fallecidos de este Reglamento, sin eliminar otras protecciones nacionales ni datos de familiares vivos. **Propuesta:** evaluar finalidad, base, proveedores y transferencias antes del upload; permisos de generación/clonación separados de entrenamiento; conservación y evaluación de impacto según riesgo. [RGPD, Reglamento 2016/679, 27/04/2016](https://eur-lex.europa.eu/eli/reg/2016/679/).

### Artículo 50 del Reglamento de IA a fecha de corte

**Texto comprobado:** aplicación general desde 02/08/2026 (art. 113); art. 50(2) impone a proveedores marcado legible por máquina y detección, con excepciones para edición estándar/asistencia delimitada; art. 50(4) obliga a desplegadores a revelar deepfakes. Las obras evidentemente creativas/artísticas tienen modalidad adaptada de divulgación, no exención total. Art. 50(5) exige información clara como máximo en primera exposición. El consolidado **27/07/2026**, art. 111(4), concede hasta **02/12/2026** a proveedores de sistemas anteriores a 02/08/2026 para cumplir **50(2)**; no trasladar esa transición a 50(4). [Reglamento consolidado, arts. 50, 111 y 113](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02024R1689-20260727).

Las guías de Comisión **C/2026/6005, DOUE 12/11/2026**, son interpretación administrativa, no sustituyen el Reglamento ni decisión judicial. Explican que mezcla de material humano y sintético puede entrar en 50(2), que marcar no vuelve lícito otro uso y que el alcance depende de roles/salida concreta. **Propuesta:** clasificación jurídica del rol de Zoopa/Cinetic; registro por plano y máster de sintético/manipulado, decisión de transparencia y revisión del formato visible; preservar marcas y comprobar detección tras exportación. [Guías Comisión, especialmente §§59, 68–76 y 129](https://publications.europa.eu/resource/cellar/caabe0cd-de39-11f1-ba80-01aa75ed71a1.0006.01/DOC_1).

## 21. Procedencia C2PA y archivo

**Evidencia:** C2PA permite validar asociación, integridad y firma de declaraciones de procedencia. No determina si una escena es verdadera, si una afirmación del firmante es correcta o si existía autorización suficiente. La ausencia de manifiesto no demuestra falsedad. [C2PA Explainer 2.3](https://spec.c2pa.org/specifications/specifications/2.3/explainer/_attachments/Explainer.pdf), [Harms Modelling 2.0](https://spec.c2pa.org/specifications/specifications/2.0/security/Harms_Modelling.html); documentos versionados consultados 29/11/2026, sin fecha editorial comprobada en esta revisión.

**Propuesta:** conservar original y manifiesto recibido, resultado de validación con fecha/trust store, hashes, ingredientes, operaciones, identidad técnica de firmante y derivados. Firmar exportaciones cuando la herramienta lo permita; no publicar prompts con datos personales o secretos dentro del manifiesto. Mantener registro interno y sidecar porque transcodificaciones/plataformas pueden no conservar toda la información. Comprobar nuevamente el archivo de entrega; un checksum acredita igualdad de bytes, no verdad histórica ni cadena de custodia jurídica completa. C2PA no debe ofrecerse como certificación automática de cumplimiento del art. 50.

## 22. Prueba piloto necesaria antes de elegir ruta

Propuesta de seis planos: (1) logo exacto sobre superficie con oclusión; (2) producto real con fondo nuevo y reflejos; (3) extensión de localización con cámara móvil; (4) pelo/transparencia con fondo sustituido; (5) foto documental animada con invenciones anotadas; (6) V2V con rostro/vestuario que deban preservarse. Comparar composición convencional y generación localizada bajo idéntica intención; medir horas humanas, coste total, reintentos, frames defectuosos y facilidad de corrección. Revisión del original frente al resultado, aprobaciones creativa/técnica/editorial y registro de derechos por separado. Un plano puede pasar visualmente y quedar bloqueado por permisos.

Criterios de aceptación propuestos: logo/texto sin alteración; producto sin atributos falsos; borde/track/oclusión estables; color y grano coherentes en movimiento; original recuperable; reconstrucción identificada; fuentes y permisos vinculados; proyecto editable y render que se reconforme en Premiere. Los umbrales numéricos y perfiles broadcast los fijará el benchmark y la especificación contractual; aquí no se inventan resultados.

### Prelación de fuentes y límites de lectura

Para A/85 se prioriza el Anexo M de julio de 2026 citado en02; el PDF de2013 con corrigendum de2021 del catálogo A13 de audio es antecedente histórico. Para Reglamento de IA se priorizan el consolidado27/07/2026 y guías12/11/2026 de la sección híbrida; una URL de texto original no acredita por sí sola el calendario vigente. Para música de TV/cine prevalece el contrato específico sobre afirmaciones comerciales genéricas.

## 23. Precisiones por endpoint: acceso, controles y límites no transferibles

Comprobación adicional del 29/11/2026. Los siguientes datos amplían la matriz; no son pruebas de calidad ni garantizan que Zoopa tenga cuota o contrato.

- **Veo3.1 GA, `veo-3.1-generate-001`:** documentación Cloud actualizada24/11/2026 enumera texto/imagen, first+last, extensión, referencias de asset, audio y C2PA; 4/6/8 s —referencias solo8—, 16:9/9:16, 24fps, salidas720p/1080p/4K. La ficha lista `us-central1`, capacidad provisionada/cuota fija y sin pay-as-you-go/batch para esa ruta. No asumir residencia UE ni acceso por consumo sin comprobar contrato. Fast difiere en resoluciones; Lite es preview y no admite las mismas referencias. «Salida4K» no acredita detalle nativo, bitrate ni QC. [Ficha oficial](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate?hl=en).
- **Gen4.5:** ayuda web describe2–10 s, 720p y24/25fps, T2V e I2V y controles de cámara por prompt. La API puede diferir de web en ratios/formatos; el [SDK oficial](https://github.com/runwayml/sdk-python/blob/main/src/runwayml/resources/image_to_video.py) expone seed y formatos por modelo. No se acredita una trayectoria numérica de cámara ni first+last universal de toda la familia. [Guía web](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5).
- **Kling4 en fal:** el artículo oficial del distribuidor del03/11/2026 anuncia3–30 s, 720/1080, hasta15 referencias y desde$0,157/s; su propio texto dice API «coming soon» aunque playground/agente ya están disponibles. Por ello no se certifica aquí la API fal de Kling4 como operativa el29/11 sin comprobar endpoint; la oferta API Runway tiene su evidencia separada. El esquema de un producto que solo recibe start/end no adquiere diez keyframes por el límite general de la marca. [Comparación técnica fal](https://fal.ai/learn/devs/kling-4-0-vs-kling-3-0).
- **Omni1.2 vía Runway:** la documentación de inputs distingue T2V con referencias de imagen/vídeo de I2V que requiere inicio y admite final sin referencias adicionales. Edición/extensión tienen otras duraciones y restricciones. Es la razón para guardar `provider+endpoint+mode`, no solo nombre del modelo. Los límites detallados se deben capturar por versión del esquema antes del piloto. [Inputs oficiales](https://docs.dev.runwayml.com/assets/inputs/).
- **Agregadores fal/Replicate:** son rutas candidatas, no una garantía de licencia uniforme ni de todos los modelos nombrados. Replicate documenta webhooks, polling y SSE: Cinetic debe descargar outputs y conciliar estados con su propio job. No se ha comprobado un catálogo completo Replicate con precio/licencia/cuota de cada modelo en esta investigación. [Webhooks de Replicate](https://replicate.com/docs/topics/webhooks/).

### Matriz mínima de controles aún por certificar en el piloto

| Familia/ruta | Identidad y referencias | Inicio/final/encadenado | V2V, lipsync y mejoras | Pendiente antes de selección |
|---|---|---|---|---|
| Veo3.1 Cloud GA | Referencias documentadas por variante; fidelidad no medida | First/last y extensión documentados | Audio sí; edición arbitraria/lipsync de audio externo no acreditados por esta ficha | Contrato/cuota, región, controles por variante, coste y bitrate real |
| Kling4 servicio | Referencias documentadas según distribuidor; no identidad garantizada | Start/end de I2V según schema; número de keyframes depende de ruta | Edición y audio por variante; lipsync de actor/audio debe probarse como función separada | API efectiva, retención, seed, res real y semántica exacta de control |
| Seedance2.5 servicio | Referencias multimodales documentadas | Keyframes según modo; encadenado con canon, no cadena ciega | Audio/edición documentados; lipsync y precisión de acción por probar | Esquema directo vs agregado, acceso regional y contratos |
| Runway Gen4.5/Aleph/ActTwo | Diferentes motores para still→clip, edición y performance | No atribuir first/last de otro modelo a Gen4.5 | Aleph/ActTwo como operaciones distintas, no flags universales | Frames, duración, formatos y coste por endpoint |
| WAN3 servicio | Referencias según API alojada | Contrato concreto pendiente; no inferir del Wan abierto | Audio según catálogo; upscale/interpolación son etapas aparte | Pesos no acreditados, seed y endpoint/cuotas |
| Wan2.2 abierto | T2V/I2V y controles del checkpoint/pipeline fijado | Inicio I2V; final/extensión no certificados como contrato común | Lip-sync/V2V/upscale dependen de receta adicional | Licencia exacta, memoria, rendimiento y compatibilidad de nodos |
| LTX2.5 | Keyframes y LoRA/pipelines documentados | Revisar receta/versiones para límites reales | Audio/DubIt/upscalers por pipeline | Licencia pesos, encoder y GPU; escala/segundos efectivos |
| Hunyuan1.5 | Técnica investigable, no elegible bajo licencia pública indicada para España | No iniciar piloto local comercial bajo esa licencia | Funciones no superan el bloqueo de elegibilidad | Autorización territorial/comercial distinta, si se quiere reconsiderar |
| FLUX/NanoBanana/Seedream/GPTImage | Son motores de imagen: anclas, identidad/look y edición | No producen continuidad temporal de vídeo por sí solos | Upscale/capas/edición no garantizan mattes estables en movimiento | Versiones exactas, refs por API, derechos, coste y formato |

ND no quiere decir incapacidad técnica: significa que el informe no la ha acreditado para esa ruta. La primera tarea de integración será congelar schemas, restricciones, licencia y prueba real de cada capability, antes de exponerla como botón al usuario. Ninguna familia examinada queda certificada aquí como broadcast por sí sola.
