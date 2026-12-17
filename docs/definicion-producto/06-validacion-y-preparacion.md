# Validación y preparación del desarrollo

Actualizado 30/11/2026. La preparación del paquete está autorizada; el desarrollo sigue condicionado al cierre de investigación. Este plan organiza lo que falta sin presentar entrevistas, auditorías ni pruebas como realizadas.

## Confirmaciones recibidas

| Fecha / fuente | Confirmación | Efecto |
|---|---|---|
| 29/11/2026, respuesta del propietario en el chat | Empezar por guion técnico; referencias opcionales; buscar y pedir validación si no existen | Alcance inicial y UC00/F12/A13 |
| 29/11/2026, respuesta del propietario en el chat | Servidor local con APIs externas autorizadas | Política inicial de despliegue; autorización por proveedor/proyecto aún por concretar |
| 29/11/2026, respuesta del propietario en el chat | Dos personas simultáneas al principio | Carga inicial de aceptación; no fija concurrencia de jobs |
| 29/11/2026, respuesta del propietario en el chat | Charly Fernandez, Carlos Ortet y Mer Canet validan casos de uso | Validadores identificados; reparto de responsabilidades y fechas pendientes |
| 29/11/2026, propietario | Mia Ortet es directora de producto | Incorporada al equipo; alcance de aprobación por acordar |
| 29/11/2026, propietario | Recuperar el sistema anterior de inventario y escaleta | Fuentes TCF/Shaolin localizadas; mecanismo de automatización pendiente |
| 29/11/2026, propietario | Audio habitual con ElevenLabs API y biblioteca de voces por proyecto | F15/UC12/A18; inventariar biblioteca y configuración actuales |
| 29/11/2026, aclaración del propietario | Motor local recibía guion, carpeta y permisos; proponía qué usar/transformar/generar, estructura y recursos según estilo y objetivos totales de dinero/tiempo | [Planificador](07-planificador-de-realizacion.md), F16–F19, A19–A22; motor original pendiente de localizar |
| 29/11/2026, propietario | Prever horas, coste de tokens y necesidad de grabar antes de definir proyecto; aprobaciones intermedias de decisiones/estructura/imágenes clave con cliente | [Viabilidad y aprobaciones](08-viabilidad-y-aprobaciones.md), F20–F21 / A23–A25 |

## Aclaraciones recibidas de Postpo

[Registro completo, 30/11/2026](../respuestas-charly-2026-11-30.md). Carlos Fernandez (Charly) es jefe de postproducción. Ruta vigente accesible: [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), e40bc06 del 30/11, migrada desde Zoopa-Xabi. Se leyó parcialmente una rama anterior de Postpo del 12/11, no se ejecutó el sistema. No marcar G2 como superada.

Charly confirma MCP + generación manual en Magnific, montaje manual, ausencia de histórico de métricas, audio/acabado repartidos y biblioteca por capítulo. No respondió invalidación P11; sincronización P08 sigue incompleta. Se obtiene una estimación de dos semanas para estructura tipo Ganaderos, sin coste integral medido. Entrevista resuelve hechos operativos, no aprueba el alcance V1 ni sustituye sesiones de casos.

## Precisión editorial aprobada el 30/11/2026

El propietario requiere creación automática del proyecto Premiere y primer montaje editable, con depuración/cierre manual. Resultado confirmado; mecanismo técnico, versión y pruebas pendientes. Registrar como aceptación de D05/F09–F10, no como capacidad existente ni como cierre global de V1/G3.

## Registro pendiente de completar con el equipo

| Tema | Dato o decisión necesaria | Persona que lo confirma |
|---|---|---|
| Responsabilidades | Quién valida producción, realización, operación, montaje y sistemas; firmante final | Coordinar con Mia Ortet y los tres validadores designados |
| Trabajo real | Una producción autorizada y tareas/tiempos actuales | Equipo usuario |
| Referencias | Bibliotecas/fuentes permitidas, factual frente a original, derechos y criterio para aprobar | Realización y responsable de derechos por asignar |
| Código | Auditar carpeta vigente de main y servidor, comparar e40bc06, instalación, esquema y proyecto exportable; auditar diferencias con copia anterior | Equipo técnico actual |
| Sistema anterior | Presentación confirmada: `TCF_SISTEMA_PRODUCCION_PRESENTACION.html`; localizar prompts o motor de inventario/escaleta | Propietario y equipo técnico |
| Voces | Biblioteca actual, IDs y configuración, permisos y lugar de F15 en V1 | Producto, realización y equipo técnico |
| Servidor | Inventario, red, copias, responsable y ventana de soporte | Sistemas por asignar |
| Premiere | Actual manual confirmado; versión, estación, plantilla y contrato de la nueva secuencia editable | Montaje y equipo técnico |
| Cliente y aprobaciones | Responsable autorizado, paquetes por etapa, canales/evidencia, revisiones y alcance de autorización de gasto | Producto, producción y representante de cliente por asignar |
| Límites | Presupuesto de piloto, cuotas de API, retención, RPO/RTO y mejora mínima exigida | Propietario, producción y sistemas |

## Puertas de preparación

| Puerta | Evidencia de salida | Estado |
|---|---|---|
| G0 — Borrador | Documentos enlazados, alcance confirmado separado de propuestas | Preparado en versión 0.9 |
| G1 — Validación de producto | Sesiones registradas, recorridos/excepciones aceptados y alcance V1 completo aprobado | Pendiente |
| G2 — Operación y arquitectura | Inventario y código auditados, objetivos medibles acordados y decisiones críticas aceptadas | Pendiente |
| G2-UX — Diseño de la primera entrega | UX01–UX04: recorridos, sistema mínimo, prototipo probado y contrato frontend; [detalle](09-ux-y-sistema-de-diseno.md) | Pendiente; responsable UX/UI por asignar |
| G3 — Inicio de implementación | Cierre de investigación registrado, responsables, diseño de primera entrega (G2-UX) y plan de trabajo/aceptación aprobados | Pendiente |
| G4 — Piloto | Software probado con datos autorizados, resultados y defectos visibles | Pendiente; posterior al desarrollo |
| G5 — Producción | Aceptación funcional/técnica, restauración y soporte comprobados | Pendiente; posterior al piloto |

G1 y recogida de evidencia de G2 pueden avanzar sin escribir aplicación. Las pruebas técnicas que requieran código o servicios se encargarán tras acordar su alcance y respetar G3 y las instrucciones del proyecto. No se impone resolver todo el producto futuro para aprobar una V1 acotada.

## Frente UX y sistema de diseño

Con Mia Ortet, asignar responsable UX/UI; validar recorridos con el equipo, definir fundamentos/componentes/estados y probar un prototipo antes de implementar pantallas. La investigación de interfaz es insumo, no un sistema de diseño ya aprobado. La implementación de componentes y su catálogo ejecutable pertenecen al desarrollo.

## Contrato de tarea para agentes de desarrollo

Cada tarea debe incluir: resultado esperado; requisitos/casos/pruebas afectados; referencias mínimas y patrones/componentes UX aprobados cuando corresponda; archivos o módulos de alcance; contratos y dependencias; datos de prueba; criterios de aceptación; restricciones de coste/datos; forma de verificar; entregable y responsable revisor. Si falta una decisión de producto, explicitarla en vez de convertir una suposición en requisito.

El implementador trabaja sobre un incremento pequeño. La verificación comprueba el comportamiento y la aplicación en ejecución cuando corresponda, sin limitarse a revisar el código generado. Paralelizar solo tareas con contratos acordados y cambios aislables; integrar y probar antes de acumular ramas. No fijar un número de agentes por imitación de un organigrama.

Antes de arrancar desarrollo: control de versiones y ramas; entorno reproducible con datos de prueba autorizados; configuración y secretos fuera del repositorio; comprobaciones automáticas; entorno de ensayo; revisión e integración; registro de avance y decisiones; límites de herramientas/gasto. El chat no será la única memoria del proyecto.

## Próxima sesión de validación

Propuesta de agenda, fecha y reparto por acordar: revisar el recorrido con y sin referencias; asignar responsabilidades con Mia Ortet; revisar inventario, escaleta y biblioteca de voces; recorrer importación/cambio de look/lote fallido/aprobación/exportación; identificar qué se hace fuera de Cinetic; acordar límites V1 y qué resultado justificaría adoptar la nueva herramienta. Registrar acuerdos y desacuerdos por caso y actualizar este paquete.

## Formatos para validar

Requisito confirmado por propietario el 30/11/2026: colección ampliable y formatos propios. Validar los valores de los nueve formatos iniciales, permisos de edición/publicación y aplicación a proyecto con trabajo iniciado; F23/UC17/A35–A36.

## Validación de copilotos creativos

Con los responsables de dirección/fotografía/vestuario/maquillaje, recoger directrices reales, excepciones y conflictos; probar utilidad sobre una secuencia y acordar roles/alcance de primera entrega. Enfoque del propietario confirmado, eficacia y diseño aún pendientes.
