# Cinetic (nombre provisional)

## Qué es este proyecto
Proyecto para crear un **sistema de postproducción audiovisual por IA**, basado en nuestro prototipo actual. El sistema debe cubrir todo el proceso, desde la idea original hasta la pieza final con calidad broadcast:

idea → guion literario → guion técnico → storyboard/animatic → generación (IA, rodaje real o híbrido) → montaje → VFX/color → audio (voz, música, SFX, mezcla) → máster de entrega.

## Origen y alcance
El prototipo actual automatiza el trabajo para True Crime Factory (true crime): vídeos de unos 25 minutos a partir de un guion técnico con imágenes de referencia. El nuevo sistema debe ser mucho más abierto:
- **Cualquier género:** promos y teasers de formatos televisivos, short drama y drama vertical, vídeos educativos, películas, vídeos institucionales, maquetas, etc.
- **Cualquier punto de partida:** desde un guion sin referencias visuales hasta un guion técnico completo.
- **Libertad creativa:** sin obligación de parecerse a personajes o escenarios reales.

## Principios
- **Control creativo total**: cada fase es revisable y editable por una persona antes de pasar a la siguiente.
- **Calidad broadcast**: los entregables cumplen los estándares de color, loudness y formato.
- **Entrega objetivo de la nueva generación**: película final de **10 segundos a 90 minutos**, desde un guion, material documental o material grabado, 100% IA o híbrida. Aclaración del propietario del 01/12/2026; visión de producto, no capacidad ya acreditada de 90 minutos ni cambio automático de la primera entrega desde guion técnico.
- **Largo formato y series**: el sistema gestiona piezas largas y varios capítulos, con continuidad de personajes, estilo, localizaciones y sonido.
- **Contenido 100% IA o híbrido**: combina planos reales con planos generados y genera a partir de material real (fotos, textos, logos, voces).
- **Independencia de proveedor**: no depende de plataformas cerradas (Higgsfield, Magnific…). Los modelos son intercambiables y queda trazabilidad de prompt, modelo, semilla y versión de cada plano.
- **Interfaz que guía**: un front-end acompaña al usuario y guía al sistema durante todo el proceso.

## Nombre
- Nombre preferido: **Cinetic**.
- Alternativa: **Zinetic**, si el dominio de Cinetic no está disponible.
- Pendiente: comprobar la disponibilidad de los dominios y decidir el nombre definitivo.

## Equipo y conocimiento recuperado
- **Mia Ortet: directora de producto.** Validadores de casos de uso: Carlos Fernandez (Charly, jefe de postproducción), Carlos Ortet y Mer Canet; resto del reparto de responsabilidades pendiente.
- Recuperar el sistema anterior de realización TCF: inventario de materiales y propuesta de escaleta según guion, cobertura y tipos de assets. Referencia localizada en `TRUECRIMEYT/SHAOLIN_YT`; análisis en `docs/sistema-realizacion-tcf-recuperado.md`. La automatización original aún no está localizada.
- Audio habitual confirmado por el propietario: **ElevenLabs vía API**. El nuevo sistema debe permitir crear una **biblioteca de voces por proyecto**, manteniendo trazabilidad y proveedores intercambiables. No confundir esta confirmación con evidencia del código actual.

## Configuración propia de cada proyecto
- Cada proyecto tiene sus **tipos de assets permitidos**, su **estilo y reglas de realización** y su **coste objetivo**. El planificador debe respetar esa configuración; no aplicar automáticamente el catálogo o las reglas de otro proyecto. Las plantillas compartidas son puntos de partida revisables.

## Formatos predefinidos y propios
- Colección inicial de promo ficción, promo documental, promo factual, promo concurso, promo película, vídeo educativo, vídeo producto YouTube, vídeo producto Short YouTube y vídeo largo YouTube. El usuario puede crear otros y adaptar/duplicar los existentes. Ver `docs/definicion-producto/10-formatos-y-plantillas.md`. Cada proyecto fija versión/ajustes y conserva sus tipos permitidos, estilo y coste objetivo propios.

## Planificación de realización recuperada
- La entrada inicial sigue siendo guion técnico, que puede estar incompleto, con referencias opcionales y material utilizable. El sistema debe proponer decisiones creativas de cobertura y distinguir original, propuesta y validación.
- Antes de generar: inventariar guion, carpeta de assets y permisos; proponer qué reutilizar, transformar, buscar, grabar o generar; estructura, cantidad y tipo de recursos según reglas de estilo y objetivos globales de dinero y tiempo. Ver `docs/definicion-producto/07-planificador-de-realizacion.md`. No presuponer realización siempre fotorealista ni tratar todo material solo como referencia.

## Viabilidad y aprobaciones de producción
- Antes de comprometer el proyecto: prever horas humanas, coste de tokens y otros consumos, necesidad de grabar, presupuesto total y calendario; incluir preparación y revisiones. No confundir todas las tarifas audiovisuales con tokens.
- Definir puntos de aprobación internos y del cliente para enfoque, estructura, imágenes clave y etapas posteriores. Registrar revisión, alcance, autoridad y evidencia; habilitar solo trabajo dependiente aprobado y gasto autorizado. Ver `docs/definicion-producto/08-viabilidad-y-aprobaciones.md`.

## UX y sistema de diseño
- Preparar explícitamente recorridos UX, sistema de diseño mínimo (fundamentos, componentes, patrones, estados y accesibilidad), prototipo y validación antes de implementar las pantallas. Ver `docs/definicion-producto/09-ux-y-sistema-de-diseno.md`. La interfaz de Cinetic es común; el estilo audiovisual de cada proyecto es una configuración distinta.

- Dirección visual solicitada el 03/12/2026: inspiración Kitsu con toque retrofuturista, iconos y robots pequeños con gorra y herramientas del oficio. Base en `docs/design-system/v2/README.md`; diseño preparado para validación, no desarrollo ni G2-UX cerrado.

## PPM opcional
- Preparar PPM con libro/interfaz: trece apartados, los bots presentan y las personas autorizadas aprueban versiones/alcances; preguntas, puntos cerrados/pendientes y acta revisable antes de enviar. Cambios posteriores muestran impacto y requieren aceptación aplicable, sin cargos automáticos. Ver `docs/definicion-producto/13-ppm-y-libro-de-preproduccion.md`. No es ampliación automática de V1 ni función actual acreditada.
- Diez imágenes de celuloide del propietario en el sistema de diseño v2, para banners, separadores y cuadros; parallax decorativo limitado con pausa/reducción de movimiento. Mantener textos y controles estables.

## Copilotos creativos de los profesionales
- El sistema debe permitir ayudantes de IA por especialidad (dirección/realización, fotografía, vestuario, maquillaje y otros), configurados con las directrices del creador responsable para proponer y revisar su aplicación. No sustituyen la autoridad humana ni autorizan gasto o cambios de aprobados. Ver `docs/definicion-producto/11-copilotos-creativos.md`.

## Fotografía y color profesional
- El DF debe poder indicar cámaras y ópticas concretas, encuadre, luz y movimiento. Para IA son referencias de intención visual, no prueba de captura física o simulación óptica calibrada.
- Conservar RAW cuando existe en el material de rodaje y las fuentes IA en su formato, profundidad y espacio de color reales. Convertir a EXR no crea RAW de sensor ni recupera información perdida. Acabado previsto dentro de Cinetic o en laboratorio externo con colorista y DF; compatibilidad y mecanismo pendientes. Ver `docs/definicion-producto/12-fotografia-color-raw.md`.
- Posicionamiento: creado por profesionales para profesionales, integrado en el workflow de producción. Explicar conocimientos, exigencia, continuidad, control y entregas; no afirmar que los profesionales no puedan utilizar herramientas generales.

## Presentación comercial 5.0
- El propietario actualiza el relato comercial a **CINETIC 5.0** e **IPS (Intelligent Production System)** el 04/12/2026, como ampliación al flujo completo y otros formatos. Textos, contacto `hola@zoopa.es` y procedencia en `docs/presentacion/revision-comercial-2026-12-04.md`. No equivale por sí mismo a una revisión de código auditada ni cambia el estado de investigación/autorización técnica.

## Maquetas técnicas y estimador comercial
- Petición del 04/12/2026: catálogo visual de cámaras/ópticas y mesa de color con parámetros, scopes de preview y referentes locales, isométricos y parallax de portada. Ver `docs/prototipo-visual/estudio-v6/README.md`; revisión visual 6, producto comercial 5.0.
- Calculadora comercial de jornadas/coste con hipótesis 90% rodaje/captura y 60% edición, escaladas por alcance IA en híbrido, tarifas/bolsa editables. No son resultados universales ni reglas del planificador. Solicitud de plan por correo preparado; archivo adjuntado por el usuario, sin backend de subida/envío. No confundir las maquetas con hardware conectado, revelado RAW, color calibrado o nuevo código de producción.

## Presentación multilingüe y publicación
- Presentación HTML v7 con selector ES/EN/CA, copys, calculadora y correos localizados; capturas, mockups y vídeos en su idioma original. Comparativa funcional documentada en `docs/presentacion/presentacion-web-v7/README.md`, sin confundir origen probado y requisitos 5.0.
- Publicación pública solicitada mediante customer-docs en `zoopa/cinetic-ai`, aprobada por el propietario el 04/12/2026. Registro en `docs/presentacion/publicacion-customer-docs-2026-12-04.md`. La documentación del proyecto sigue en español.

## Estado actual
- Fase de investigación, con dos prompts para Codex:
  1. `prompt-codex-investigacion-postpo-ia.md` (completado): estado del arte, flujo maestro, modelo de datos, interfaz, Higgsfield y Magnific → `/research/01`–`07`. Copia con fecha en `prompts/`.
  2. `prompts/prompt-codex-benchmark-sistemas-existentes.md`: análisis a fondo de los sistemas parecidos que ya existen y decisión de construir o reutilizar → `/research/08`–`11`.
- Los resultados de la investigación se guardarán en `/research/` en Markdown plano (fuentes, flujo maestro, modelo de datos, interfaz, criterios y riesgos, benchmark de plataformas y paso del prototipo al nuevo sistema).
- El prototipo actual está descrito en `docs/sistema-actual.md` (flujo, bibliotecas, entregas y carencias). Su código funciona en los servidores de Zoopa. La copia vigente accesible está en ZOOPA-Smart-Agency/Postpo, rama main, carpeta true-crime-ai-workflow, commit e40bc0612bc7147f3f9c380f12efde336fc9f9fa del 30/11/2026; la copia de Zoopa-Xabi y la rama anterior de Postpo son antecedentes. Ver docs/respuestas-charly-2026-11-30.md antes de atribuir capacidades actuales. Su principal debilidad es que depende de Magnific para crear las secuencias.

## Mapa de documentación
- `docs/sistema-realizacion-tcf-recuperado.md`: fuentes del sistema anterior, ideas de inventario/escaleta recuperables y límites de lo comprobado.
- `docs/definicion-producto/README.md`: paquete vigente de producto y operación; confirmaciones del propietario, casos por validar, alcance inicial, servidor, arquitectura y aceptación. Consultar por tema.
- `docs/decisiones-y-trabajo-vigente.md`: entrada operativa obligatoria antes de iniciar una tarea; requisitos aprobados, estado del trabajo y referencias mínimas por tema. Consultar la investigación pertinente sin cargarla completa por defecto; no tratar propuestas como decisiones aprobadas.
- `docs/sistema-actual.md`: descripción funcional del prototipo (versión comercial y estado técnico), carencias y alcance del nuevo sistema.
- `docs/cinetic-sistema-actual-analisis-video.md`: análisis detallado de la demo real (true crime), con pantallas, fases, fichas, prompts y Magnific.
- `docs/referencias/cinetic-workflow-2026-11-20/`: capturas del prototipo.
- `docs/panorama-sistemas-existentes.md`: primer mapa de sistemas parecidos (LTX Studio, Google Flow, Katalist, Adobe Premiere/Firefly, OpenMontage, AI Movie Studio 2, papers de agentes). Conclusión provisional: ninguno lo cubre todo.
- `docs/preguntas-pendientes.md`: preguntas enviadas al equipo, pendientes de respuesta (stack, ChatGPT, Captur41/Magnific, montaje, audio…).
- `prompt-codex-investigacion-postpo-ia.md`: primer prompt de investigación para Codex → `/research/01`–`07`.
- `prompts/prompt-codex-benchmark-sistemas-existentes.md`: segundo prompt (benchmark de sistemas existentes) → `/research/08`–`11`.

## Aprendizajes clave del prototipo
- La unidad de trabajo es el **plano**, dentro de secuencia y capítulo. Las **fichas** de biblioteca, con rasgos fijos y looks, son la base de la continuidad. Hay que conservarlo.
- Lo valioso es la **coordinación** (contexto completo, referencias coherentes, procesamiento masivo con revisión individual), no enviar un prompt suelto a un generador.
- Hay que **eliminar**: la dependencia de Magnific, la ejecución solo en local con Mac anfitrión y la falta de trazabilidad de modelo, semilla y coste.
- El equipo trabaja en **Adobe Premiere Pro**. Cinetic debe crear el proyecto y ofrecer un **primer montaje editable**, listo para abrir y depurar por el montador; el cierre/acabado es manual. Entregar solo clips o un intercambio que deje ensamblar el proyecto al usuario no satisface el requisito. Mecanismo técnico pendiente de prueba.
- Hay que **añadir**: punto de partida desde una idea o guion sin referencias, perfiles de realización por género, audio completo, montaje con exportación a NLE, QC broadcast, aprobaciones con roles e invalidación en cascada.

## Convenciones
- Documentación en español.
- Hasta cerrar la investigación, no se escribe código de la aplicación.
