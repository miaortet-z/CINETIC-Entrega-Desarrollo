# Cinetic — Paquete de definición de producto y operación

Versión 0.12 · 06/12/2026 · **Borrador para validación**.

Encargo del propietario: preparar casos de uso validados, primera versión, requisitos del servidor, decisiones de arquitectura y plan de aceptación. La preparación está autorizada; el desarrollo de la aplicación continúa condicionado al cierre de investigación establecido en [AGENTS.md](../../AGENTS.md).

El paquete convierte la investigación en entregables revisables. Los requisitos heredados del [índice operativo](../decisiones-y-trabajo-vigente.md) conservan su aprobación. Las decisiones nuevas conservan las confirmaciones expresas del propietario; las soluciones aún no aprobadas se presentan como propuestas. Los casos de uso cuentan con evidencia documental o de demo, pero **todavía no están validados mediante sesiones con el equipo**. Ninguna prueba de aceptación se ha ejecutado.

## Contenido y lectura por responsabilidad

| Documento | Para qué sirve | Quién debe revisarlo |
|---|---|---|
| [01 — Usuarios y casos de uso](01-usuarios-y-casos-de-uso.md) | Recorridos, excepciones, evidencia y protocolo de validación | Producción, realización, operación y montaje |
| [02 — Primera versión](02-primera-version.md) | Resultado útil, alcance, exclusiones y requisitos trazables | Propietario y responsables de producción |
| [03 — Servidor y operación](03-servidor-y-operacion.md) | Despliegue local, carga, datos, recuperación y soporte | Sistemas y producción |
| [04 — Decisiones de arquitectura](04-decisiones-de-arquitectura.md) | Límites, alternativas, consecuencias y pruebas para decidir | Responsable técnico, montaje y sistemas |
| [05 — Plan de aceptación](05-plan-de-aceptacion.md) | Datos de prueba, escenarios, métricas y condiciones de salida | Equipo usuario y responsables técnicos |
| [09 — UX y sistema de diseño](09-ux-y-sistema-de-diseno.md) | Navegación, componentes, estados, accesibilidad y prototipo validado antes del frontend | Producto, diseño y usuarios validadores |
| [08 — Viabilidad y aprobaciones](08-viabilidad-y-aprobaciones.md) | Previsión de horas, tokens y grabación; aprobaciones internas y de cliente por etapas | Producto, producción, realización y responsable del cliente |
| [07 — Planificador de realización](07-planificador-de-realizacion.md) | Material utilizable, transformaciones, reglas entre secuencias y viabilidad global | Producto, realización y producción |
| [06 — Validación y preparación del desarrollo](06-validacion-y-preparacion.md) | Registro de respuestas, puertas de fase y contratos de trabajo para agentes | Propietario y coordinación técnica |
| [10 — Formatos predefinidos y propios](10-formatos-y-plantillas.md) | Catálogo inicial, adaptación, creación de plantillas y aplicación por proyecto | Producto, realización y usuarios |
| [11 — Copilotos creativos](11-copilotos-creativos.md) | Ayudantes por especialidad con directrices de sus creadores y autoridad humana | Producto, dirección y responsables creativos |
| [12 — Fotografía y color](12-fotografia-color-raw.md) | Cámara/óptica, fuentes RAW y formato real de IA, acabado interno o en laboratorio | Producto, DF, colorista, montaje y sistemas |
| [13 — PPM y libro de preproducción](13-ppm-y-libro-de-preproduccion.md) | Reunión opcional, propuestas, aprobaciones humanas, libro/acta y cambios con impacto | Producto, producción, dirección, especialistas y cliente/agencia |
| [14 — User journeys de promo y drama vertical](14-user-journeys-promo-y-drama-vertical.md) | Cuatro recorridos conectados y 105 pasos con responsable, click, entrada, decisión y entregable | Producto, producción, realización, DF, postproducción y montaje |

[Documento Word editable de los cuatro recorridos](../../output/documents/CINETIC-User-Journeys-Promo-TV-y-Drama-Vertical-v1.docx). Incluye roles, cinco controles propuestos, rutas de excepción, contenido de entregables y pruebas para la validación. Los dos ejemplos son ficticios; el flujo de serie/drama vertical requiere priorización y no amplía automáticamente V1.

## UX y frontend

Se incorpora un frente explícito de [UX y sistema de diseño](09-ux-y-sistema-de-diseno.md): recorridos, fundamentos visuales, componentes/patrones, accesibilidad, prototipo y contrato para agentes de frontend. Definición preparada; diseño y validación aún pendientes.

## Configuración de cada proyecto

Cada proyecto dispone de tipos de assets permitidos, estilo/reglas de realización y coste objetivo propios, confirmados por el propietario. Las propuestas y su viabilidad se evalúan contra esa configuración; compartir catálogo no implica compartir permisos ni estilo.

## Planificación de realización incorporada

La aclaración del propietario confirma carga de guion, carpeta y permisos; elección entre usar, transformar o generar; estructura y cantidad de recursos; reglas de estilo entre secuencias; objetivos globales de dinero y tiempo. Ver [07 — Planificador de realización](07-planificador-de-realizacion.md). Es complementario al generador por planos y contempla guiones técnicos incompletos.

## Equipo y sistema anterior

**Mia Ortet es la directora de producto.** Carlos Fernandez (Charly), jefe de postproducción, Carlos Ortet y Mer Canet validan casos de uso; autoridad de aprobación y reparto restante pendientes. Se ha localizado [documentación del sistema anterior de inventario y escaleta TCF](../sistema-realizacion-tcf-recuperado.md), que debe informar la planificación antes de generar. El propietario confirma ElevenLabs vía API como práctica habitual y biblioteca de voces por proyecto como requisito.

## Confirmaciones del propietario

| Pregunta | Situación actual | Qué afecta |
|---|---|---|
| Entrada de la primera versión | Confirmado: guion técnico con referencias opcionales; si faltan, buscar candidatas y solicitar validación | Añade UC00/F12/A13; la creación desde idea permanece fuera de V1 |
| Despliegue | Confirmado: servidor local con APIs externas autorizadas | Permisos y credenciales por concretar |
| Usuarios y validadores | Confirmado: dos simultáneos; Charly Fernandez, Carlos Ortet y Mer Canet validan casos de uso | Reparto de responsabilidades y sesiones pendientes |

Las preguntas técnicas del prototipo siguen centralizadas en [preguntas pendientes](../preguntas-pendientes.md). No es necesario resolver todas para entrevistar usuarios; sí conocer código, almacenamiento e intercambio Premiere antes de decidir migración y stack.

## Viabilidad y aprobación del cliente

Requisito confirmado: prever horas, coste de tokens y otros consumos, y necesidad de grabar antes de decidir el proyecto. Establecer aprobaciones intermedias de enfoque, estructura, imágenes clave y siguientes fases, con alcance y presupuesto explícitos. La [matriz propuesta](08-viabilidad-y-aprobaciones.md) está pendiente de concretar por proyecto y cliente.

## Condición de paquete validado

El paquete podrá marcarse como validado cuando estén registrados el alcance aprobado, los responsables reales, las sesiones y sus resultados, los requisitos operativos medibles, las decisiones técnicas críticas y el plan de aceptación acordado. La aceptación del documento no equivale a que el software haya superado sus pruebas.

Fuentes de base: [demo](../cinetic-sistema-actual-analisis-video.md), [sistema actual](../sistema-actual.md), investigación de [migración](../../research/07_del_prototipo_al_nuevo_sistema.md), [interfaz](../../research/04_interfaz.md), [datos](../../research/03_modelo_de_datos.md) y [criterios](../../research/05_criterios_y_riesgos.md). Consultar esas referencias solo cuando el tema lo requiera.

## Actualización v0.6 por las respuestas de Postpo

[Aclaraciones de Charly](../respuestas-charly-2026-11-30.md): registro operativo recibido, no sesión completa de validación V1. Copia vigente accesible en [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), e40bc06 del 30/11. Copia anterior leída parcialmente; auditoría de la nueva revisión pendiente. El punto de partida real entrega clips organizados a montaje manual. La nueva secuencia editable será una mejora a construir. Comparar coste global frente a la ruta Magnific ilimitada/manual; incluir grafismo, correcciones y esperas de cliente. Biblioteca local por defecto y continuidad compartida optativa. En True Crime la voz llega del cliente; ElevenLabs sigue como capacidad habitual/requisito aparte.

## Actualización v0.7 de montaje (30/11/2026)

El propietario confirma como resultado requerido que Cinetic cree el proyecto Premiere y un primer montaje editable para depuración humana. F09/F10, UC05, A10 y AR08 se precisan para excluir la mera entrega de clips/XML que deje al montador crear y ensamblar el primer proyecto. El estado actual comunicado por Charly sigue siendo montaje manual; el requisito describe lo que debe hacer la nueva versión.

## Actualización v0.8 de formatos (30/11/2026)

Colección inicial confirmada de nueve formatos y creación de otros por el usuario: D19/F23/UC17/A35–A36. El formato orienta estructura y realización sin sustituir estilo, assets permitidos ni coste objetivo de cada proyecto.

## Actualización v0.9 de copilotos (30/11/2026)

D20/F24/UC18/A37–A38: agentes ayudantes de dirección, fotografía, vestuario, maquillaje y otras especialidades, configurados con directrices del creador responsable. Enfoque solicitado; diseño, criterios y cobertura de entrega por validar.

## Actualización v0.10 de fotografía y color (03/12/2026)

D22–D23: directrices de cámaras/ópticas concretas y rutas de acabado dentro del sistema o en laboratorio con colorista y DF. Preservar RAW donde existe en rodaje y el formato real de fuentes IA. [Detalle y comprobaciones propuestas](12-fotografia-color-raw.md). Diseño y aceptación pendientes; no se amplía automáticamente V1. D24 precisa el destinatario profesional y la integración en el workflow; los materiales comerciales distinguen la experiencia de origen y la evolución.

## Actualización v0.11 de PPM (03/12/2026)

D26 añade la opción PPM con trece apartados y robots como presentadores, aprobación humana por alcance/versión, preguntas y libro/acta. [Detalle y aceptación propuesta](13-ppm-y-libro-de-preproduccion.md), [mockup](../prototipo-visual/ppm-v1/README.md). Diseño y validación pendientes; no aumenta automáticamente V1. La textura de celuloide y el parallax amplían la dirección visual D25 en [design system v2](../design-system/v2/README.md).

## Actualización v0.12 de recorridos detallados (06/12/2026)

El propietario pide cuatro user journeys para una promo de formato televisivo y un episodio de drama vertical. [Documento 14](14-user-journeys-promo-y-drama-vertical.md), [datos estructurados](user-journeys/promo-y-drama-vertical-v1.json) y Word editable: preparación/aprobación y producción/entrega por cada caso, con 26, 27, 26 y 26 pasos respectivamente. Se concretan uploads, criterios, autoridad humana, permisos, gasto, PPM opcional, voces, continuidad, primer corte Premiere, acabado y QC. Son propuestas para validar, sin pruebas de aceptación ejecutadas ni nuevo código de aplicación.
