# 10 — Investigación de agentes: patrones transferibles y límites

Fecha de corte y consulta: 29/11/2026. Segundo frente de investigación; propuestas, no decisiones de arquitectura aprobadas. No se ha ejecutado ninguno de los sistemas ni generado medios. Fuentes primarias: artículos, páginas de autores, README, licencias y metadatos públicos de GitHub. «No verificado» indica ausencia de evidencia suficiente en esta revisión, no demostración de inexistencia.

## 1. Resultado para Cinetic

Los trabajos estudiados justifican separar planificación, realización y evaluación; no justifican entregar el control de una producción profesional a una conversación autónoma. Ninguno de los seis trabajos principales acredita conjuntamente inventario de assets con permisos, elección reutilizar/transformar/buscar/grabar/generar, restricciones de realización por proyecto, objetivo económico global, horas humanas, aprobaciones de cliente, colaboración multiusuario, intercambio editable de Premiere y QC broadcast.

La ventaja que buscamos no es simplemente repartir el trabajo entre «director», «guionista» y «crítico». Es mantener un proyecto verificable: cada propuesta debe poder explicar recursos, dependencias, coste, tiempo y autorización. El contenido generado no se convierte en canon ni en versión aprobada por haber recibido una puntuación automática alta.

Contexto obligatorio: [decisiones aprobadas](../docs/decisiones-y-trabajo-vigente.md), [planificador](../docs/definicion-producto/07-planificador-de-realizacion.md), [viabilidad y aprobaciones](../docs/definicion-producto/08-viabilidad-y-aprobaciones.md). Este documento amplía identidad, reproducibilidad y transferencia de los agentes; no sustituye el [flujo profesional ya investigado](02_flujo_maestro.md), el [modelo de datos](03_modelo_de_datos.md), los [criterios técnicos](05_criterios_y_riesgos.md) ni el [benchmark previo de plataformas](06_benchmark_plataformas.md).

## 2. Identidad y estado comprobados

| Sistema | Identidad correcta y estado | Código/licencia comprobados | Advertencia |
|---|---|---|---|
| MovieAgent | Wu, Zhu y Shou; NUS Show Lab; artículo marzo 2025 y código de inferencia | `showlab/MovieAgent`; último commit visible `d84041bed8`, 26/03/2025; sin licencia raíz identificada | Público no equivale a licencia de reutilización comercial |
| MAViS | Wang, Huang, Jia, Debevec y Yu; Virginia Tech, NTU y Eyeline Studios; EACL marzo 2026 | Código oficial y licencia de software no verificados en las fuentes localizadas | No confundir con MAViS de segmentación ni MAVIS de recuperación de vídeo |
| Hollywood Town / OmniAgent | Wei y colaboradores; HKUST/HKUST(GZ), Chicago y Stanford; artículo 25/10/2025 | Repositorio oficial y licencia de código no verificados | No es `HarryHsing/OmniAgent`, dedicado a percepción multimodal |
| ScriptAgent | Mu, He, Yang y colaboradores; Tencent Hunyuan y Xidian; artículo enero 2026 | `Tencent/digitalhuman/ScriptAgent`; licencia raíz textual MIT; modelo `XD-MU/ScriptAgent` | Licencia de pesos/datos y accesibilidad de cada API se revisan aparte |
| DreamFactory | Xie, Tang, Tan, Klein, Bissyandé y Ezzini; artículo 21/08/2024 | Publicación de código oficial prometida; ejecución/licencia actuales no verificadas | No confundir con productos homónimos de automatización/API |
| FilmAgent | Xu, Wang y colaboradores; HIT Shenzhen/Tsinghua; artículo enero 2025, entorno 3D | URL histórica redirige a `HITsz-TMG/VideoClaw`, carpeta `FilmAgent/` conservada | Investigación independiente: el README dice que VideoClaw no llama a FilmAgent |

Fuentes de identificación: [MovieAgent](https://arxiv.org/html/2503.07314v1), [MAViS en ACL](https://aclanthology.org/2026.eacl-long.101/), [Hollywood Town](https://arxiv.org/html/2510.22431v1), [ScriptAgent](https://arxiv.org/html/2601.17737v2), [DreamFactory](https://arxiv.org/html/2408.11788v1), [FilmAgent](https://filmagent.github.io/). Metadatos comprobados el 29/11/2026: [API MovieAgent](https://api.github.com/repos/showlab/MovieAgent), [último commit](https://api.github.com/repos/showlab/MovieAgent/commits?per_page=1), [API digitalhuman](https://api.github.com/repos/Tencent/digitalhuman), [licencia textual](https://github.com/Tencent/digitalhuman/blob/main/LICENSE.txt), [FilmAgent archivado](https://github.com/HITsz-TMG/VideoClaw/tree/main/FilmAgent).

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

## 5. Arquitectura propuesta específicamente para Cinetic

La propuesta siguiente es síntesis de requisitos propios; no se atribuye como capacidad implementada de los papers. Compatible con servidor local y APIs autorizadas, dos usuarios iniciales y desarrollo aún no autorizado.

1. **Expediente de proyecto:** entrada original, assets inventariados, permisos, tipos permitidos, estilo, reglas de realización, objetivo económico, tiempo y voces. Registro canónico versionado; no memoria libre de chats.
2. **Analista de cobertura:** identifica qué se cuenta, qué falta y qué materiales respaldan cada escena. Distingue material real, ficción, referencia visual, evidencia y transformación.
3. **Planificador de realización:** propone alternativas de estructura y tratamiento. Cada uso apunta a un recurso existente o a un trabajo concreto: buscar, transformar, grabar o generar. Explica las elecciones y las carencias.
4. **Estimador y comprobadores:** presupuestan reutilización, preparación, revisión, descartes, tokens, segundos generados, audio, rodaje y horas por departamento; comprueban restricciones y evitan duplicar costes compartidos. El cálculo aritmético y la comprobación de permisos no dependen de una opinión del LLM.
5. **Aprobación de viabilidad y estructura:** congela una versión y un alcance, responsables, recursos autorizados y techo de gasto. Si no existe una solución viable, se presenta la incompatibilidad; no se relaja silenciosamente una regla.
6. **Especialistas por artefacto:** personajes/looks, keyframes, vídeo, voz y edición actúan sobre tareas autorizadas. Paralelismo solo donde no hay dependencia pendiente. Jobs persistentes e idempotentes con resultado asociado a la versión de origen.
7. **Evaluación independiente por dimensión:** comprobaciones objetivas de formato y contenido, revisión multimodal guiada por intención y evaluación humana. Fallos generan propuestas de corrección con presupuesto. Los umbrales se calibran con material del estudio.
8. **Aprobaciones intermedias y montaje:** imágenes clave, voz, piloto y cortes según matriz de cliente. Integración Premiere y perfiles QC siguen la investigación profesional existente; no se delegan en un agente crítico genérico.
9. **Cambio controlado:** calcular alcance afectado y coste incremental; conservar lo aprobado e invalidar solo dependencias pertinentes. Un resultado tardío queda asociado a su rama/versión, sin sobrescribir producción vigente.

No es necesario implementar nueve agentes separados. Son nueve responsabilidades; algunas serán servicios deterministas, otras herramientas y otras tareas de LLM. La cantidad de agentes se decidirá por evidencia de calidad/coste y claridad operativa, no por reproducir un organigrama cinematográfico.

### Contrato mínimo de una propuesta

Cada propuesta debería indicar: versión de guion y perfil aplicados; escenas y usos cubiertos; assets, permisos y referencias; decisiones creativas añadidas; reglas satisfechas/incumplidas; método de producción por recurso; estimación en rango y confianza; horas humanas y tiempo de espera; coste por unidad y moneda; consumo esperado y reserva de iteración; incertidumbres; aprobaciones necesarias; alternativas descartadas y razón breve. No guardar ni solicitar cadenas privadas de razonamiento: bastan evidencia y justificación de decisión.

## 6. Qué conservar, mejorar y evitar

| Patrón | Origen | Adaptación propuesta | Riesgo a impedir |
|---|---|---|---|
| Jerarquía pieza/escena/plano | MovieAgent | Cada nivel tiene salida estructurada y versión | Perder reglas globales al decidir plano a plano |
| Explorar/examinar/mejorar | MAViS | Iteraciones con tope de gasto, plazo y revisión | Buscar una perfección indefinida a costa del presupuesto |
| Contexto seleccionado y feedback hacia atrás | HollywoodTown | Recuperar solo referencias y decisiones pertinentes | Cambiar una aprobación upstream automáticamente |
| Guion de rodaje ejecutable | ScriptAgent | Mantener original/propuesta/validado | Alterar relato y presentarlo como guion original |
| Fotograma de anclaje | ScriptAgent/DreamFactory | Selección explícita según continuidad narrativa | Propagar errores y forzar continuidad donde hay corte |
| Verificar capacidades del entorno | FilmAgent | Disponibilidad, permisos y transformaciones reales | Inventar material o acciones que el sistema no puede ejecutar |
| Memoria por mundo/tiempo | ATAS/A²RD | Canon aprobado separado de outputs candidatos | Contaminar la biblioteca con una generación defectuosa |
| Búsqueda global/local | Co-Director | Opciones comparables de coste/tiempo/estilo | Optimizar estética ignorando derechos, horas y límites |

## 7. Pruebas para decidir transferencia de verdad

Estas pruebas están propuestas; no ejecutadas y sin umbrales aprobados. Comparar siempre una estrategia sencilla con la multiagente para medir la ganancia atribuible al sistema.

- Planificar el mismo guion con y sin materiales, con referencias opcionales; mantener diferenciados falta de referencia y falta de cobertura utilizable.
- Ejecutar dos perfiles sobre el mismo relato: catálogo y reglas diferentes, incluido «no encadenar animaciones». Comprobar toda la secuencia y transiciones, no solo fichas aisladas.
- Rebajar presupuesto y plazo; pedir tres opciones y verificar si el objetivo es imposible. Incluir coste de planificar y explorar alternativas, no solo producir la elegida.
- Revocar permiso de un documento ya planificado y cambiar una imagen clave aprobada; medir alcance, replanificación y aprobaciones necesarias sin gasto automático.
- Probar secuencia de diálogo, contraplano, flashback y retorno al escenario: comparar último-frame, referencia canónica y memoria contextual; registrar casos donde anclar empeora.
- Evaluar en castellano y catalán: nombres, locución, pronunciación, emoción, sincronía y fidelidad al texto. Comparar evaluador LLM con Charly/Carlos/Mer, sin confundir discrepancia estética con defecto técnico.
- Cambiar proveedor y simular fallo/interrupción: mantener IDs, origen, coste, versiones y selección humana; no regenerar por duplicado.
- Reproducir una muestra representativa del proyecto 25 min y medir degradación y coste acumulado. Un minuto bueno no extrapola fiabilidad a 25 min.

Métricas propuestas: cobertura narrativa correcta, infracciones de reglas/permisos, coste previsto-real y desviación por causa, horas humanas por minuto aprobado, repeticiones, consumo de tokens/APIs por plano aprobado, revisiones de cliente, reanudaciones correctas, concordancia evaluador-equipo y artefactos en Premiere. La aceptación audiovisual ybroadcast permanece en[05](05_criterios_y_riesgos.md) y en el[plan de aceptación del producto](../docs/definicion-producto/05-plan-de-aceptacion.md).

## 8. Conclusión construir/reutilizar desde este frente

**Construir el control de producción; reutilizar patrones y, tras auditoría, herramientas acotadas.** Ningún paper auditado es hoy una base demostrada para sustituir el sistema completo. ScriptAgent aporta material reutilizable potencialmente concreto; MovieAgent exige aclarar licencia; FilmAgent resulta útil para previs 3D pero no es el núcleo del producto; MAViS/HollywoodTown/DreamFactory son, por ahora, referencias de diseño y evaluación con ejecutabilidad no verificada.

Antes de adoptar un componente: fijar commit, comprobar licencias por carpeta/pesos/datos, sustituir endpoints internos, separar secretos, ejecutar entorno reproducible autorizado y probarlo con un caso Cinetic. Adoptar código no hereda automáticamente madurez, aprobaciones, seguridad, aislamiento de clientes o calidad broadcast. Recomendación final de piezas en[11 — Construir o reutilizar](11_construir_o_reutilizar.md).
