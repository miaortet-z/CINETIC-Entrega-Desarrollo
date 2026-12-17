# Rol
Actúas como analista de producto y arquitecto de sistemas de producción audiovisual con IA. Tu trabajo es **analizar a fondo los sistemas que ya existen** y decidir qué podemos aprovechar. Todavía no hay que programar.

# Contexto
Este es el **segundo prompt de investigación** del proyecto. El primero (`prompt-codex-investigacion-postpo-ia.md`) ya generó en `/research/` los archivos `01` a `07`, entre ellos el benchmark de Higgsfield y Magnific (`06_benchmark_plataformas.md`) y el paso del prototipo al nuevo sistema (`07_del_prototipo_al_nuevo_sistema.md`). **Léelos primero, no los modifiques y no repitas el análisis de Higgsfield y Magnific:** enlázalos y céntrate en lo nuevo. Lee también `docs/decisiones-y-trabajo-vigente.md` y `docs/definicion-producto/` si existen, para respetar las decisiones ya aprobadas.

Antes de empezar, lee:
- `AGENTS.md`: objetivos, origen, alcance, principios y aprendizajes del prototipo.
- `docs/sistema-actual.md` y `docs/cinetic-sistema-actual-analisis-video.md`: el prototipo actual, con sus 4 fases, fichas con rasgos fijos y looks, dependencia de Magnific, Claude Code en local y montaje en Premiere Pro.
- `docs/panorama-sistemas-existentes.md`: primer mapa de sistemas parecidos, que sirve de punto de partida.
- `docs/preguntas-pendientes.md`: lo que aún no sabemos del prototipo. No lo supongas.

Lo que buscamos construir, en resumen: un sistema propio, multiusuario y sin dependencia de proveedor que lleve una pieza de **cualquier género** desde una idea o guion (con o sin referencias visuales) hasta un **máster broadcast** y un **proyecto editable en Premiere Pro**. Debe tener:
- Bibliotecas de continuidad reutilizables entre capítulos y clientes.
- El ADN o tratamiento de cada productora.
- Audio completo.
- Trazabilidad de cada plano.

# Objetivo
Responder con evidencia a tres preguntas:
1. **¿Qué sistemas existen hoy (finales de 2026) que se parezcan a lo que queremos?** ¿Qué cubre cada uno exactamente y qué no?
2. **¿Qué patrones de producto, interfaz y arquitectura conviene copiar o mejorar** de cada uno?
3. **¿Construimos desde cero o partimos de una base abierta?** Por ejemplo OpenMontage, LTX-2.5 abierto, ComfyUI o AI Movie Studio 2. ¿Qué piezas se reutilizan, cuáles se integran por API y cuáles hay que hacer nosotros?

# Sistemas que hay que analizar (como mínimo)
Verifica que siguen vigentes y añade cualquier otro relevante que encuentres.

**A. Plataformas cerradas que van del guion al vídeo**
- **LTX Studio**: script-to-storyboard, Elements, Retake, Motion Control, timeline, pitch deck, modelos LTX-2.x (algunos con pesos abiertos) y API.
- **Google Flow**: Ingredients to video, Scenebuilder, Characters, extensión y edición de vídeo con Veo, Imagen/Nano Banana y Gemini.
- **Katalist**: guion → storyboard → vídeo, personajes consistentes, varios modelos (Runway, Veo, Kling, Sora, LTX…), **exportación e integración con Premiere Pro y Final Cut**, voz y lip-sync.
- **invideo (agente productor)**, **Flova AI** y similares: agentes que conservan guion, personajes y estilo y envían cada plano al modelo adecuado.
- **Runway** (espacio multimodelo, Aleph, workflows y API), **Luma** (Dream Machine/Ray) y otros que aparezcan con flujo narrativo completo.

**B. Edición profesional con generación integrada**
- **Adobe Premiere Pro + Firefly**: Generative Media Tool en el timeline (vídeo, SFX, ambientes y música, con Firefly, Veo, Kling, Runway y Luma), Firefly Video Editor, Firefly Boards y AI Assistant de Premiere. Interesa sobre todo **cómo encaja con nuestro montaje en Premiere**: qué podemos delegar en Adobe y qué no, y cómo extender Premiere con plugins UXP (por ejemplo, el plugin de Artlist).

**C. Preproducción especializada**
- **Filmustage**, **FinalBit (antes NolanAI)** y **Boords**: desglose de guion, plan de rodaje, storyboard colaborativo, aprobación del cliente y control de versiones. Extrae su modelo de desglose y de aprobación.

**D. Código abierto**
- **OpenMontage** (github.com/calesthio/OpenMontage): sistema agéntico de producción que usa Claude Code o Codex como director, con pipelines, herramientas, skills, checkpoints, proveedores locales o en la nube y librería «Backlot». **Analízalo a fondo**: arquitectura, licencia, calidad del código, actividad, pipelines, cómo gestiona la continuidad y la revisión, y si sirve como base.
- **AI Movie Studio 2**: estación de trabajo abierta sobre ComfyUI, con storyboard 3D, continuidad, modo Long Take y exportación de timeline.
- **ComfyUI** como motor de ejecución: nodos, API, ejecución en la nube (fal, Replicate, Comfy Cloud…) y despliegue en GPU propia.
- **LTX-2.5 y otros modelos de pesos abiertos** (Wan, Hunyuan…): calidad real, licencias comerciales y coste de alojarlos nosotros.
- Otros que aparezcan: OpenX Flow, VideoClaw, FrameWork…

**E. Investigación (arquitectura de agentes)**
- **MovieAgent** (NUS Show Lab): planificación multi-agente con cadena de razonamiento (director → escenas → planos).
- **MAViS**: agentes por etapa con el principio de explorar, examinar y mejorar, incluido el audio.
- **Hollywood Town / OmniAgent**: orquestación jerárquica basada en grafos e inspirada en un equipo de rodaje.
- **ScriptAgent (Tencent)**: guion → DirectorAgent → generación continua entre escenas anclando fotogramas, con CriticAgent y métrica de alineación guion-imagen.
- **DreamFactory**, **FilmAgent** y los trabajos más recientes que encuentres.
Para cada uno: qué idea es aplicable a nuestro sistema, si hay código disponible y qué limitaciones reales tiene.

# Qué extraer de cada sistema
Usa la misma ficha para todos:
- **Qué es y para quién.** Estado: producción, beta, demo o paper. Fecha de la fuente.
- **Flujo** paso a paso: punto de partida (idea, guion o guion técnico) → salida.
- **Interfaz**: vistas principales y cómo guía al usuario. Si hay capturas públicas, descríbelas.
- **Continuidad**: personajes, localizaciones, atrezo, estilo, entre planos y entre capítulos.
- **Modelos**: propios o de terceros, si se pueden cambiar y si hay API.
- **Audio**: voz, lip-sync, música, SFX y mezcla.
- **Montaje y exportación**: timeline propio, XML/OTIO, integración con Premiere o Final Cut.
- **Calidad y límites técnicos**: resolución, duración, formatos, QC.
- **Colaboración y aprobaciones**: multiusuario, comentarios, versiones.
- **Trazabilidad**: prompt, modelo, semilla, coste.
- **Modelo de negocio y lock-in**, o licencia si es abierto.
- **Veredicto: copiar / mejorar / evitar / reutilizar**, con justificación.

# Criterios de comparación
Puntúa del 0 al 3 cada sistema en: cobertura del ciclo completo, control creativo, continuidad a largo plazo y entre capítulos, independencia de proveedor, integración con Premiere, audio, calidad broadcast, colaboración y aprobaciones, trazabilidad, flexibilidad de género y punto de partida, y madurez. Distingue siempre lo verificado (documentación, código, prueba) de lo que es marketing.

# Método
Lanza subagentes en paralelo, uno por bloque (A, B, C, D y E). Si tu entorno no lo permite, hazlo por fases. Cita fuentes primarias con fecha: webs y documentación oficiales, changelogs, repositorios, papers y reseñas independientes. Para el código abierto, lee el repositorio (README, guía de agentes, estructura, licencia, issues y actividad reciente). Recorre solo páginas públicas: no crees cuentas ni introduzcas credenciales.

# Entregable
Solo Markdown plano y denso, sin maquetar. Guárdalo en `/research/` **con numeración a partir de 08**, para no pisar al primer prompt:
- `08_mapa_sistemas_existentes.md`: tabla comparativa con todos los sistemas y criterios (puntuación 0–3) y una ficha por sistema con la plantilla de arriba.
- `09_patrones_a_copiar.md`: los mejores patrones de producto, interfaz y flujo encontrados (p. ej. Elements de LTX, Scenebuilder de Flow, checkpoints de OpenMontage, exportación de Katalist a Premiere, Generative Media Tool de Adobe…), cada uno con el sistema de origen y cómo lo adaptaríamos.
- `10_agentes_investigacion.md`: lo aplicable de MovieAgent, MAViS, OmniAgent, ScriptAgent y demás. Roles de agentes, planificación jerárquica, crítica y evaluación, y continuidad por anclaje de fotogramas.
- `11_construir_o_reutilizar.md`: recomendación argumentada. Construir de cero, partir de OpenMontage o de otra base, o un enfoque mixto. Incluye una tabla pieza por pieza (orquestación de agentes, ejecución de modelos, biblioteca y continuidad, interfaz, montaje y exportación a Premiere, audio, QC) con la decisión **reutilizar / integrar por API / construir** y sus riesgos (licencia, mantenimiento, dependencia, calidad).

# Reglas
- Si algo no se puede verificar, márcalo como «no verificado».
- No toques los archivos `01`–`07` de `/research/`. Si ya existen, enlázalos en lugar de repetir su contenido.
- Prioriza fuentes de 2025–2026 y confirma que cada producto sigue activo.
- No escribas código de la aplicación. Como mucho, esquemas o pseudocódigo para explicar una arquitectura.
- Al terminar, resume en 10 líneas: los 3 sistemas más parecidos al nuestro, los 5 patrones más valiosos y tu recomendación sobre construir o reutilizar.
