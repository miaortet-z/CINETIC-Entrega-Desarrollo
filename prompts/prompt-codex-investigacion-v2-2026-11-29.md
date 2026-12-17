# Rol
Actúas como investigador técnico y arquitecto de sistemas de producción audiovisual. Tu trabajo es **investigar y destilar criterios**, no programar todavía.

# Punto de partida obligatorio
Antes de buscar nada fuera, lee estos archivos del repositorio. Describen nuestro prototipo actual y los objetivos:
- `AGENTS.md`: objetivos, origen, alcance y principios del nuevo sistema.
- `docs/sistema-actual.md`: descripción funcional del prototipo CINETIC, carencias y preguntas.
- `docs/cinetic-sistema-actual-analisis-video.md`: análisis detallado de la demo real, con su flujo, pantallas, fichas, prompts e integración con Magnific.
- `docs/referencias/cinetic-workflow-2026-11-20/`: capturas de las pantallas del prototipo.
- `docs/preguntas-pendientes.md`: lo que aún no sabemos del prototipo. No lo inventes; márcalo como desconocido.

Resumen de lo que sabemos del prototipo (compruébalo en esos archivos):
- Nació para automatizar vídeos de true crime de unos 25 minutos para la productora True Crime Factory, a partir de un **guion técnico ya validado con imágenes de referencia** y documentación real del caso.
- Es una interfaz web que funciona **solo en local**, en la red de Zoopa: un Mac anfitrión y varias estaciones de edición.
- Trabaja en 4 fases: **Ingesta** (guion + referencias → secuencias, planos y etiquetas) → **Model Sheets / dirección artística** (fichas de personajes, localizaciones, atrezo y elementos, con rasgos fijos y *looks*) → **Prompts e imágenes** → **Prompts y vídeos** (imagen → vídeo, con dirección de acción y cámara). Tiene una **biblioteca transversal** con mapa de etiquetas, mapa de nodos y línea temporal de apariciones.
- El análisis se hace con **Claude Code en local**. Falta por confirmar si se usa ChatGPT y dónde.
- **Debilidad principal:** la generación de imagen y vídeo depende de **Magnific**. El sistema crea Spaces por secuencia y flujos por plano, y recupera los resultados. Dentro de Magnific se ven modelos como Nano Banana y Kling 2.5 a 720p.
- El montaje es automático y deja el proyecto abierto en **Adobe Premiere Pro** para retocarlo a mano. No hay audio, color, QC ni máster integrados.
- En la versión comercial se presentó para demos y promos de entretenimiento o ficción, con un «ADN de la productora»: un tratamiento de realización por cliente.

# Objetivo
Reunir el mejor conocimiento disponible hoy (finales de 2026) para diseñar la **siguiente generación** de este sistema. Debe:
- **Valer para cualquier género y formato:** promos y teasers de formatos televisivos, series de short drama y drama vertical (9:16, episodios cortos con *cliffhanger*), vídeos educativos, películas, vídeos institucionales, documental y reconstrucción, maquetas y animatics, publicidad.
- **Partir de cualquier punto:** una idea, un guion literario sin referencias visuales, un guion técnico completo o material real del cliente. Tiene que poder **inventar** personajes, mundos y estéticas originales y mantenerlos coherentes, sin estar obligado a parecerse a nada real. Cuando la pieza sí se basa en hechos o personas reales, debe permitirlo con las garantías adecuadas.
- **Cubrir el ciclo completo:** idea → guion literario → guion técnico → desglose → biblioteca y *model sheets* → storyboard/animatic → generación o rodaje → montaje → VFX/color → audio → QC → máster broadcast y paquete editable.
- **Admitir piezas 100% IA o híbridas:** planos reales combinados con planos generados, y generación a partir de fotos, textos, logos, voces o vídeos del cliente.
- **Incluir el audio completo:** diálogo y voz, lip-sync, música, efectos, mezcla y loudness.
- **Escalar a piezas largas y series de varios capítulos:** cientos de planos por capítulo, continuidad entre capítulos y bibliotecas reutilizables entre proyectos y clientes.
- **Sustituir la clasificación binaria Entretenimiento/Ficción** por *perfiles de realización* configurables por género, que hereden el ADN o tratamiento de cada cliente.
- **No depender de Magnific, Higgsfield ni plataformas cerradas parecidas:** una capa propia de orquestación con proveedores de modelos intercambiables (APIs directas, agregadores, modelos abiertos alojados por nosotros) y trazabilidad completa.
- **Ser multiusuario y desplegable** (cloud o híbrido), sin depender de una máquina anfitriona concreta.

# Método: subagentes en paralelo
Lanza varios subagentes en paralelo, uno por frente. Si tu entorno no lo permite, hazlo por fases secuenciales con el mismo reparto. Todos deben citar fuentes primarias (papers, documentación oficial, repos, specs, charlas técnicas, casos de estudios y productoras) con su fecha.

1. **Flujos profesionales clásicos**: pipelines de pre, pro y postproducción en cine, TV, publicidad y producción digital (incluido short drama vertical). Roles, entregables por fase, puntos de aprobación y desglose de guion profesional. Estándares: specs de entrega broadcast y streaming (Netflix, EBU, BBC…), loudness (EBU R128 / ATSC A/85), color (ACES, Rec.709/Rec.2020, HDR), formatos de intercambio (EDL, AAF, FCPXML, OpenTimelineIO, IMF).
2. **Del texto a la estructura**: sistemas y papers que conviertan una idea en guion, un guion en guion técnico, y de ahí en desglose, lista de planos, *model sheets* y storyboard. Cómo generar storyboards cuando no hay ninguna referencia visual. Herramientas de gestión de producción (ShotGrid/Flow, ftrack, Frame.io…) y APIs de editores (DaVinci Resolve, Premiere, Avid). **Prioridad Premiere Pro**, que es el editor de nuestro equipo: cómo generar automáticamente un proyecto o secuencia que se abra y se pueda editar en Premiere (XML FCP7/Premiere, OpenTimelineIO, UXP/ExtendScript, .prproj), con sus ventajas y límites.
3. **Generación de imagen y vídeo de alta calidad**: estado del arte de modelos cerrados y abiertos (Veo, Sora, Kling, Seedance, Runway, Wan, LTX, Hunyuan, Nano Banana, FLUX, Seedream…). Para cada uno: resolución, duración, control de cámara, consistencia de personaje, referencias múltiples, first/last frame, encadenado de planos (último fotograma → siguiente plano), image-to-video, video-to-video, lip-sync, upscaling e interpolación. Cómo se accede a ellos: APIs oficiales, agregadores (fal, Replicate…) o despliegue propio en GPU, con costes y licencias de uso comercial. Orquestadores de nodos (ComfyUI y similares). Comprueba qué está vigente ahora mismo: no te fíes de lo que creas recordar.
4. **Sistemas agénticos multi-agente para vídeo**: proyectos y papers de vídeo largo y narrativo (agentes de guion, director, director de fotografía, montador, sonido). Cómo resuelven la coherencia en duraciones largas, la memoria de personajes, la planificación jerárquica capítulo → secuencia → plano y la **invalidación en cascada** (si cambia una ficha, qué prompts y planos quedan obsoletos). Qué LLM conviene para cada rol (Claude, GPT, Gemini, modelos abiertos).
5. **Continuidad y biblioteca**: model sheets, rasgos fijos y looks, identidad de personaje (LoRA, referencias de identidad, IP-adapter o equivalentes), consistencia de localizaciones y atrezo, bibliotecas reutilizables entre capítulos y clientes, y ADN visual del cliente.
6. **Audio**: TTS y clonación de voz con control de emoción, doblaje y lip-sync, generación de música y SFX, separación de pistas, mezcla automática y masterizado según la normativa broadcast.
7. **Material real e híbrido**: compositing de planos reales con generados, *matching* de color y grano, uso de fotos o productos reales como referencia, y derechos y consentimiento de imágenes y voces (especialmente en piezas basadas en hechos o personas reales).
8. **Interfaz y operación**: herramientas que guíen el proceso de forma conversacional o visual (editores de storyboard con IA, timelines, biblias de personajes y estilo, revisión y aprobación por plano, comparación de versiones, procesamiento masivo frente a edición individual). Toma como base las 4 fases y la biblioteca de nuestro prototipo e investiga cómo mejorarlas. Incluye la colaboración multiusuario, los estados y roles de aprobación y el bloqueo de versiones.
9. **Benchmark de plataformas cerradas**, con un subagente dedicado:
   - **Higgsfield AI (a fondo)**. Fuentes: web oficial (incluidos higgsfield.ai/llms.txt y llms-full.txt), documentación, tutoriales, demos, changelogs, su MCP/CLI y reseñas independientes. Extrae:
     - Mapa de producto: Cinema Studio, Soul/Soul ID/Soul Cinema, DOP, Keyframes, Canvas, Popcorn, Lipsync Studio, Ads/Marketing Studio, Moodboard, Video Edit, Mixed Media, motion control…
     - Flujo paso a paso: entradas, controles, decisiones del usuario, qué modelo interviene, salidas e iteración.
     - Interfaz vista por vista, descrita con palabras y con un esquema en ASCII o Mermaid.
     - Modelo de continuidad, audio y límites técnicos (resolución, duración, exportación, NLE, trazabilidad).
     - Modelo de negocio (créditos) y lock-in.
   - **Magnific**, la dependencia actual que hay que sustituir. Qué nos aporta hoy (lienzo de nodos, Spaces, acceso a varios modelos, upscaling) y con qué piezas propias o abiertas se reemplaza cada función.
   - Para cada plataforma, un veredicto: qué replicar, qué mejorar y qué evitar. Separa lo verificado de lo que solo dice su marketing. Si tienes navegador, recorre solo páginas públicas. No crees cuentas ni introduzcas credenciales.

# Criterios de evaluación (aplícalos a todo)
- **Control creativo:** qué se puede fijar o editar en cada paso (plano, cámara, personaje, look, luz, timing).
- **Calidad real:** resolución, bitrate, artefactos, consistencia temporal. ¿Pasaría un QC broadcast?
- **Escala:** cientos de planos por capítulo, varios capítulos y procesamiento masivo con revisión individual.
- **Continuidad y reutilización:** entre planos, secuencias, capítulos, proyectos y clientes.
- **Trazabilidad:** prompt, modelo, versión, semilla, parámetros, coste y autor de cada resultado.
- **Independencia de proveedor:** ¿se puede sustituir el modelo sin rehacer el flujo?
- **Coste y tiempo por minuto final**, cuando haya datos.
- **Flexibilidad de género y punto de partida.**
- Distingue siempre entre lo demostrado en producción real, lo que es demo o paper y lo que es marketing.

# Entregable
Nada de documentos maquetados ni presentaciones. Solo Markdown plano y denso, pensado para usarlo después como contexto de diseño. Guárdalo en `/research/`:
- `01_fuentes.md`: fuentes por frente, con enlace, fecha y una línea sobre por qué importan.
- `02_flujo_maestro.md`: el mejor flujo de extremo a extremo, fase por fase, con entradas, salidas, decisiones humanas, agentes, modelos candidatos y criterios de QC. Incluye un diagrama en Mermaid y muestra las variantes por punto de partida (idea, guion, guion técnico, material real) y por género. Indica en qué se aparta de Higgsfield y de nuestro prototipo.
- `03_modelo_de_datos.md`: entidades y relaciones (cliente/ADN, perfil de realización, proyecto, serie, capítulo, secuencia, plano, toma/versión, ficha de biblioteca con rasgos fijos y looks, asset, prompt, generación, pista de audio, timeline, aprobación, entrega), más las reglas de invalidación en cascada.
- `04_interfaz.md`: el front-end que guía al usuario en cada fase, partiendo de las 4 fases y la biblioteca del prototipo. Vistas, interacción con los agentes, procesamiento masivo frente a individual, revisión, comparación de versiones, roles y aprobaciones.
- `05_criterios_y_riesgos.md`: buenas prácticas de referencia, límites actuales de la IA y riesgos (legales, de calidad, de coste, de proveedor), más las preguntas abiertas.
- `06_benchmark_plataformas.md`: todo el frente 9 (Higgsfield a fondo y Magnific como dependencia que hay que sustituir).
- `07_del_prototipo_al_nuevo_sistema.md`: cada función del prototipo, marcada como **conservar / rediseñar / sustituir / añadir**, con justificación. Incluye la sustitución pieza a pieza de Magnific y un orden de migración por etapas.

# Reglas
- Si algo no se puede verificar, márcalo como «no verificado» en lugar de rellenarlo.
- Lo que `docs/preguntas-pendientes.md` deja abierto sobre el prototipo no se supone: márcalo como desconocido.
- Prioriza fuentes de 2025–2026 para el estado del arte de la IA y la versión vigente de cada norma broadcast.
- No escribas código de la aplicación todavía. Como mucho, esquemas de datos o pseudocódigo si ayudan a explicar el flujo.
- Al terminar, resume en 10 líneas las conclusiones clave y las 5 decisiones de arquitectura más importantes.
