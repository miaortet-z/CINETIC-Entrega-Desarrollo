# CLAUDE.md

Las instrucciones de este proyecto están en AGENTS.md (archivo compartido con Codex). Síguelas estrictamente.

@AGENTS.md

## Decisiones aprobadas y trabajo vigente

@docs/decisiones-y-trabajo-vigente.md

El [índice operativo](docs/decisiones-y-trabajo-vigente.md) reúne requisitos aprobados, trabajo pendiente y propuestas aún no aprobadas. Léelo antes de iniciar una tarea y consulta después las referencias del tema correspondiente. No cargues toda la investigación por defecto.

## Paquete de definición de producto y operación

[Paquete vigente v0.12](docs/definicion-producto/README.md): casos de uso y validación, primera versión, servidor, arquitectura y aceptación. Consultar el documento pertinente a la tarea. Diferenciar confirmaciones del propietario, propuestas y pruebas pendientes; no dar por validados los casos sin sesión registrada.

## Sistema actual (prototipo CINETIC)
La descripción detallada del sistema actual, base para construir el nuevo, está en `docs/sistema-actual.md`. Léela antes de proponer arquitectura, flujo o interfaz.

## Aclaraciones operativas del equipo

[Respuestas de Carlos Fernandez (Charly), 30/11/2026](docs/respuestas-charly-2026-11-30.md): consultar antes de describir automatización, coste o arquitectura. Corrigen el montaje automático, el papel de MCP y el clic manual en Magnific, las métricas sin histórico, audio/acabado externos y biblioteca local al capítulo. [Preguntas residuales](docs/preguntas-pendientes.md).

**Código vigente accesible:** [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), commit `e40bc0612bc7147f3f9c380f12efde336fc9f9fa` del 30/11/2026. Migración desde Zoopa-Xabi confirmada por el mensaje del commit; lectura completa y comparación con servidor pendientes. La rama true-crime-ai-workflow de Postpo del 12/11 fue leída parcialmente y es anterior; no confundirla con main/true-crime-ai-workflow.

## Referencias del sistema actual

- [Sistema anterior de realización TCF recuperado](docs/sistema-realizacion-tcf-recuperado.md): inventario de materiales, taxonomía y escaleta guiada por recursos; consultar al definir ingesta, planificación y aprovechamiento de assets. Incluye las confirmaciones sobre dirección de producto y voces. Para catálogo, reglas y estimación, consultar el [análisis detallado del HTML operativo](docs/analisis-detallado-sistema-produccion-tcf.md).

- [Cinetic — análisis detallado del vídeo del sistema actual](docs/cinetic-sistema-actual-analisis-video.md): referencia funcional basada en la demostración «True Crime AI Workflow», documentada el 29 de noviembre de 2026. Incluye flujo, interfaz, fichas y looks, prompts, integración con Magnific, versiones, biblioteca, capturas, tiempos y transcripción automática. Consultar al trabajar sobre el prototipo; distingue evidencia observada, comportamiento declarado e inferencias.
- [Descripción previa del prototipo](docs/sistema-actual.md): contexto comercial y alcance anterior; contrastar con el análisis del vídeo para conocer lo demostrado por la implementación.

## Investigación de la siguiente generación

- [Índice, fuentes y límites de la investigación — corte 29/11/2026](research/01_fuentes.md). Reúne los siete documentos sobre flujo completo, datos y continuidad, interfaz, criterios y riesgos, benchmark de Higgsfield/Magnific y migración. Consultar por tema según el índice operativo; distinguir propuestas de hechos y mantener las preguntas pendientes del prototipo.

## Sistemas parecidos que ya existen

- [Panorama de sistemas parecidos](docs/panorama-sistemas-existentes.md), 29/11/2026: plataformas cerradas (LTX Studio, Google Flow, Katalist, Higgsfield), Adobe Premiere/Firefly, código abierto (OpenMontage, AI Movie Studio 2, ComfyUI) y papers de agentes (MovieAgent, MAViS, OmniAgent, ScriptAgent). Mapa inicial conservado como antecedente; sus conclusiones quedan matizadas por el benchmark 08–11.
- [Segundo prompt de Codex: benchmark de sistemas existentes](prompts/prompt-codex-benchmark-sistemas-existentes.md). Analiza a fondo esos sistemas y decide construir o reutilizar. Escribe en `research/08`–`11` sin tocar `01`–`07`.

## Benchmark ampliado completado — 29/11/2026

Consultar solo el tema pertinente; no cargar los cuatro informes automáticamente:

- [08 — Mapa y fichas de sistemas existentes](research/08_mapa_sistemas_existentes.md): comparación, capacidades documentadas, auditorías de código y límites.
- [09 — Patrones a copiar y adaptar](research/09_patrones_a_copiar.md): producto, UX, flujo y control.
- [10 — Investigación de agentes](research/10_agentes_investigacion.md): roles, crítica, continuidad, código y licencias.
- [11 — Construir o reutilizar](research/11_construir_o_reutilizar.md): recomendación mixta, piezas y pruebas pendientes.

Investigación documental y lectura estática, sin ejecución. La recomendación no es una decisión de stack ni autorización de desarrollo. Los informes 01–07 se conservan íntegros; código actual de Zoopa y validación del equipo siguen pendientes.

- [OpenMontage: texto aportado y repositorio localizado](docs/referencias/openmontage/README.md), 29/11/2026. Conserva el resumen íntegro y enlaza el repositorio actual y la auditoría previa; consultar al evaluar reutilización.

- [12 — OpenMontage: documentación ampliada](research/12_openmontage_documentacion_ampliada.md): consultar al estudiar componentes, configuración o UX de OpenMontage. Distingue toolkit AGPL de Studio propietario en alfa privada; incluye disponibilidad y fuentes oficiales.

## Primer montaje editable confirmado

El propietario precisa el 30/11/2026 que **Cinetic crea el proyecto Premiere y el primer montaje editable**; el montador puede depurarlo y cerrarlo manualmente. Es requisito de la nueva versión (D05/F09–F10/UC05/A10), no función existente del prototipo. Una entrega de clips o XML sin creación automatizada del proyecto no basta.

## Formatos predefinidos y propios

[10 — Formatos](docs/definicion-producto/10-formatos-y-plantillas.md): colección inicial de nueve formatos y creación de otros por el usuario, requisito del 30/11/2026. Versionar plantillas y separar formato editorial, estilo y perfil técnico. D19/F23/UC17/A35–A36.

## Copilotos configurados por los creadores

[11 — Copilotos creativos](docs/definicion-producto/11-copilotos-creativos.md): ayudantes de dirección, fotografía, vestuario, maquillaje y otras especialidades con directrices del profesional responsable, versiones y decisión humana. D20/F24/UC18/A37–A38. Enfoque de producto, no implementación acreditada.

## Revisión comercial del one pager y del deck

[Revisión independiente de tres agentes, 01/12/2026](docs/revisiones/2026-12-01/00-sintesis-y-prioridades.md): ventas B2B, estrategia de startup y diseño. Consultar al rehacer los materiales comerciales; propuestas pendientes de decisión, sin modificar los originales v3 ni el alcance aprobado. Prioriza oferta comprensible, evidencia, ejemplo de copiloto, legibilidad y CTA común.


## Materiales comerciales vigentes (03/12/2026)

[Materiales comerciales vigentes](docs/presentacion/README.md). [Aplicación de los tres informes](docs/revisiones/2026-12-01/04-aplicacion-materiales-v4.md). [Caso CRIMS](docs/presentacion/caso-crims-confirmacion-2026-12-01.md): seis películas de 25 minutos, 14 a 3 semanas, coste dividido por cuatro, según el propietario. El 70% entre primera producción y planificación actual tiene una base diferente. No trasladar estas cifras a otras producciones ni a módulos futuros. [Catálogo de aplicaciones](docs/presentacion/casos-de-uso-2026-12-01.md): solicitado para el relato comercial, sin convertirlo en aceptación funcional o entrega inicial ampliada. Leer solo el tema que corresponda a la tarea.


Materiales vigentes: **one pager v9, deck v15 y HTML v7**, con [workflow guion→entrega](docs/presentacion/workflow-guion-entrega.md), muestra de Ganaderos y cinco controles propuestos. [Fuentes y límites del vídeo](docs/referencias/ganaderos-frameio-2026-12-01/README.md). El objetivo de película final de 10 segundos a 90 minutos, la primera entrada desde guion técnico y la separación entre origen probado y módulos futuros permanecen vigentes.

## Prototipo visual de la futura interfaz

[Diez capturas 4K, prototipo navegable y movie de 56 segundos](docs/prototipo-visual/v1/README.md), creados el 01/12/2026 por encargo del propietario. Conserva conceptos del código de origen y el estilo claro/verde acordado, e ilustra planificación, biblioteca, copilotos, revisión, montaje y entrega. Datos, presupuestos, alertas, permisos, aprobaciones y exportación son simulados. No constituye desarrollo de la aplicación, validación UX, decisión de stack ni cierre de G2-UX/G3. Consultar esta referencia al presentar o iterar diseño, sin cargar los medios ni toda la investigación por defecto.

[Declaraciones ficticias para la maqueta](docs/presentacion/declaraciones-ficticias-maqueta.md): cuatro perfiles solicitados por el propietario; nunca presentarlas como testimonios reales.

[Revisión de diseño del 02/12](docs/presentacion/revision-diseno-v7-v6.md): beneficios más legibles, siete slides con público, diferencial y casos de uso, workflow nativo editable. No modifica alcance ni estado funcional del producto.

[Marca y presentación HTML](docs/presentacion/revision-marca-y-web-2026-12-02.md): ángulos rectos, logo corto original de Zoopa, tres mockups animados, HTML portable y tagline/boilerplates propuestos. [Paquete de landing](docs/landing/README.md) con estructura, fuentes, textos y conversión sobre una secuencia. No hay landing de captación publicada ni cambio de fase de la aplicación.

## Capturas actuales de ingesta y biblioteca (03/12/2026)

[Análisis de las 14 capturas aportadas](docs/referencias/ingesta-model-sheet-2026-12-03/README.md): evidencia de interfaz de guion, etiquetas, secuencias, fichas, rasgos fijos, looks y vínculos. Consultar al definir ingesta, biblioteca o continuidad. Originales completos y SHA-256 conservados. No son pruebas de ejecución del backend. Los recuentos 237/241 y otros estados requieren contraste con los datos.

[Rediseño de las 14 vistas y comparador](docs/prototipo-visual/ingesta-model-sheet-v1/README.md), integrado en [deck v9 y web v2](docs/presentacion/revision-capturas-sistema-2026-12-03.md). Distingue funciones observadas y propuestas UX de las funciones futuras de planificación integral, copilotos y primer montaje automático. No cambia fase, stack ni alcance aprobado. No cargar las imágenes ni todas las fuentes por defecto.

## Narrativa profesional, fotografía y color (03/12/2026)

[Revisión vigente](docs/presentacion/revision-profesional-fotografia-color-2026-12-03.md), [narrativa y fuentes](docs/presentacion/narrativa-y-confianza-2026-12-03.md) y [cuatro vistas nuevas](docs/prototipo-visual/produccion-v3/README.md). Barcelona en portada; esquema multiagente; cronograma/planos; ARRI/Cooke como intención visual; color dentro de Cinetic o laboratorio. Conservar RAW donde existe y el formato real de IA. [Requisitos D22–D23](docs/definicion-producto/12-fotografia-color-raw.md), pendientes de diseño y pruebas. D24 precisa el destinatario profesional y el encaje en su workflow. No afirmar incapacidad de profesionales para usar herramientas generales. V9/v10/v3 sustituyen los materiales comerciales anteriores; no cambian D07 ni acreditan la nueva aplicación.

## Sistema de diseño y relaciones de biblioteca (03/12/2026)

[Base anterior de design system v1](docs/design-system/v1/README.md): tokens, 38 componentes/patrones documentados, diez layouts, treinta iconos y ocho robots con gorra y herramientas del oficio. Inspiración Kitsu con toque retrofuturista. [Entrega anterior de relaciones](docs/presentacion/revision-relaciones-y-design-system-2026-12-03.md): HTML v4 con mapa escena–plano–asset ampliable, deck v12 con robots, CRIMS ≈5 veces más rápido (14→3 semanas) y cierre «Hablemos de tu próxima producción». One pager v9 conservado. Diseño para validación; no implementación ni cierre G2-UX.

## Celuloide y PPM (03/12/2026)

[Design system v2](docs/design-system/v2/README.md) vigente: diez imágenes originales, banners, separadores y cuadros de imagen; once layouts y ocho robots. [PPM opcional D26](docs/definicion-producto/13-ppm-y-libro-de-preproduccion.md): trece temas, propuestas por departamento, decisiones humanas, libro y acta, cambios con impacto previsto. [Mockup navegable](output/presentations/CINETIC-AI-PPM-Mockup-v1.html). [HTML v5](output/presentations/CINETIC-AI-Presentacion-Interactiva-v5.html) con celuloide/parallax y PPM integrada. Deck v15 y one pager v9 vigentes. [Revisión vigente](docs/presentacion/revision-comercial-2026-12-04.md). Diseño y definición, no aplicación ni aprobación real de producciones.

Actualización comercial 04/12/2026: CINETIC 5.0 e IPS, nueva portada y caso CRIMS en [HTML v5](output/presentations/CINETIC-AI-Presentacion-Interactiva-v5.html) y [deck v15](output/presentations/CINETIC-AI-Venta-Productoras-v15.pptx). CTA «Hablemos de tu producción» a hola@zoopa.es; [textos, procedencia y estado técnico](docs/presentacion/revision-comercial-2026-12-04.md).

Entrega ampliada del 04/12/2026: [HTML v7](output/presentations/CINETIC-AI-Presentacion-Interactiva-v7.html) y [deck v15](output/presentations/CINETIC-AI-Venta-Productoras-v15.pptx). [Estudio técnico, fuentes y calculadora](docs/prototipo-visual/estudio-v6/README.md): fotos de equipo, color interactivo, referencias locales, isométricos, recorrido de 24 s, beneficios, hipótesis 90/60 y solicitud de plan por correo. Portada con parallax. Maquetas/herramienta comercial; sin nueva aplicación de producción conectada.

Presentación comercial multilingüe del 04/12/2026: [HTML v7 y guía](docs/presentacion/presentacion-web-v7/README.md), selector ES/EN/CA, calculadora/correos traducidos y comparación con fuentes oficiales. [Publicación customer-docs](docs/presentacion/publicacion-customer-docs-2026-12-04.md). Capturas, mockups y vídeos conservan su idioma original; no cambia el estado técnico de la aplicación.

## Recorridos y estado del trabajo del 06/12/2026

[Cuatro user journeys detallados](docs/definicion-producto/14-user-journeys-promo-y-drama-vertical.md) y [Word editable](output/documents/CINETIC-User-Journeys-Promo-TV-y-Drama-Vertical-v1.docx): 105 pasos para promo de concurso y episodio de drama vertical, con producción, realización, fotografía, postproducción y montaje. Propuesta para validar; no aplicación implementada ni ampliación automática de la primera versión.

[Resumen de la sesión](docs/resumen-sesion-2026-12-06.md) y [republicación del posicionamiento profesional](docs/presentacion/publicacion-customer-docs-2026-12-06.md). La comparativa diferencia documentación y rendimiento; el ensayo propuesto sigue pendiente de ejecución.
