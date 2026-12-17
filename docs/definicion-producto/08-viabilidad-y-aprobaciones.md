# Viabilidad previa y aprobaciones de producción

29/11/2026. El propietario confirma dos requisitos: **prever horas, coste de tokens y necesidad de grabación antes de comprometer el proyecto**, y establecer aprobaciones intermedias de decisiones, estructura e imágenes clave para el trabajo con clientes. La matriz y el procedimiento siguientes son propuestas para validar con Mia Ortet y el equipo; responsables de cliente y umbrales concretos aún por asignar.

## 1. Ficha de viabilidad antes de producir

Cada opción de realización debe generar una ficha versionada que permita decidir si el proyecto se hace y con qué alcance. Distinguir estimación inicial, presupuesto aprobado, importe reservado/comprometido, consumo real y previsión restante. El coste de preparar el plan y las pruebas creativas iniciales también se contabiliza: se acuerda una bolsa de preparación antes de gastar en análisis o muestras.

| Concepto | Qué debe prever el sistema |
|---|---|
| Horas humanas | Desglose por planificación, búsqueda/permisos, realización, operación IA, grabación, grafismo/VFX, montaje, sonido/color, revisiones, QC y coordinación; responsables y tarifas internas cuando se usen |
| Tokens | Por tarea, agente, modelo y proveedor: entrada, entrada cacheada cuando sea facturable de forma distinta y salida; cantidad estimada, unidad/tarifa y fecha de consulta; herramientas y llamadas asociadas por separado |
| Generación audiovisual | Imágenes, vídeo, voz ElevenLabs, transformación y procesamiento según la unidad real de facturación: imagen, segundos, caracteres, créditos, tokens u otra; no convertir todo a tokens ficticios |
| Rodaje/grabación | Necesario / no necesario / pendiente de decisión; qué falta, motivo, personas/talento, voz o cámara, sesiones, duración, equipo/localización, permisos, disponibilidad y coste |
| Adquisición e infraestructura | Archivo/stock/licencias, servicios externos, render/cómputo y almacenamiento atribuibles; costes fijos compartidos sin duplicar imputación |
| Iteración y riesgo | Cantidad de alternativas, descartes, reintentos, rondas de revisión, incertidumbre y contingencia; indicar supuestos sin prometer precisión inexistente |
| Calendario | Esfuerzo por persona, esperas de proveedor/cliente, dependencias y plazo total; horas humanas sumadas no equivalen a duración de calendario |

Fórmula conceptual: coste de trabajo humano + consumos externos + adquisición/grabación + infraestructura atribuible + contingencia. Evitar sumar dos veces una tarifa que ya incluya alguno de esos conceptos. Separar coste interno de producción de precio de venta, margen e impuestos; no fijar estos últimos por inferencia.

Para tokens, sumar por modelo y categoría `cantidad prevista / unidad tarifaria × tarifa aplicable`; guardar consumo real devuelto por proveedor cuando exista. No asumir que un único análisis del guion cubre todas las revisiones, memoria, evaluadores y reintentos. Si no hay datos fiables, mostrar rango y motivo, no un total aparentemente exacto. Las tarifas se verifican al elaborar un presupuesto real; este documento no fija precios de proveedores.

La ficha resume duración y entregables, número/tipo de assets, reutilizados/transformados/nuevos, reglas, necesidad de grabar, horas, coste por partida, plazo, incertidumbres y decisiones pendientes. Comparar alternativas y señalar qué objetivo o límite incumple cada una. No autorizar automáticamente el proyecto por disponer de una estimación.

## 2. Puntos de aprobación propuestos

Cada proyecto configura quién aprueba internamente y quién por parte del cliente, qué revisión se presenta y qué trabajo puede empezar después. La revisión creativa y la autorización de gasto son responsabilidades diferentes. No hace falta que el cliente apruebe cada prompt o cada plano: acordar paquetes representativos y excepciones según riesgo.

| Punto | Paquete a revisar | Decisión y trabajo que habilita |
|---|---|---|
| C0 — Encargo y preparación | Brief, objetivos, destinatarios, material, derechos conocidos, entregables y bolsa de preparación | Autorizar análisis y muestras dentro del límite acordado |
| C1 — Viabilidad y enfoque | Opciones, necesidad de grabación, horas, tokens/otras unidades, presupuesto, plazo y riesgos | Elegir enfoque y autorizar la siguiente fase; cualquier compromiso de rodaje/adquisición requiere autorización de su partida |
| C2 — Estructura y realización | Escaleta, cobertura de guion, número/tipo de recursos, reglas de estilo y tratamiento de escenas | Fijar la estructura para el diseño visual y sonoro; cambios posteriores muestran impacto |
| C3 — Dirección visual/sonora clave | Imágenes clave, personajes/looks, ejemplos de grafismo y transformación; muestra de voz cuando proceda | Aprobar referencias y ejemplos antes de generación masiva; muestras realizadas dentro de presupuesto autorizado |
| C4 — Piloto representativo | Secuencia corta montada que pruebe ritmo, alternancia de recursos, movimiento y voz cuando proceda | Autorizar producción por lotes dentro del plan y presupuesto; una imagen fija por sí sola no aprueba movimiento ni montaje |
| C5 — Montaje de revisión | Corte con audio editorial y lista de elementos provisionales | Consolidar notas y aprobar corte/picture lock con alcance explícito antes de acabado dependiente |
| C6 — Acabado y entrega | Revisiones de sonido/color/grafismo, QC y paquete final | Aceptar entrega específica; conformidad técnica separada de aprobación creativa |

C6 pertenece al ciclo completo: V1 puede registrar aprobaciones y evidencia de acabado realizado fuera de Cinetic, sin implicar que automatice mezcla, color o QC. El montaje editable en Premiere sigue siendo parte del flujo. Los puntos se aplican por pieza, capítulo, secuencia o lote según contrato; no obligan a detener trabajo independiente ya autorizado.

## 3. Registro y reglas de avance

Cada solicitud contiene ID, proyecto, responsable, destinatario, alcance, revisión exacta, assets/corte presentados, notas, coste/plazo y qué habilitaría la aprobación. Estados propuestos: borrador, enviada, cambios solicitados, aprobada, rechazada y retirada/sustituida. El silencio no aprueba. Una aprobación parcial enumera el subconjunto aceptado; las condiciones pendientes no se consideran resueltas por defecto.

Registrar persona y autoridad delegada, fecha, decisión y evidencia. Si se aprueba por correo o reunión, conservar vínculo o registro de la confirmación con procedencia; no inventar una firma del cliente. En V1 puede registrarse esa evidencia sin construir todavía un portal externo. La información compartida con el cliente puede omitir tarifas internas, prompts, secretos y notas internas; su aprobación se vincula al paquete compartido exacto.

Las acciones dependientes comprueban aprobaciones vigentes y presupuesto autorizado. Se puede permitir una prueba exploratoria o un trabajo anticipado solo con alcance y gasto expresamente autorizados. El sistema informa qué está aprobado, qué espera decisión, quién debe decidir y qué trabajo puede avanzar.

## 4. Cambios después de aprobar

Una petición de cambio calcula impacto en estructura, recursos, aprobaciones, horas, consumos, necesidad de grabación y fecha. Mostrar gasto ya realizado no recuperable, trabajo aprovechable y coste adicional estimado. Proponer nueva revisión y autorización de lo afectado; conservar el historial y las aprobaciones anteriores sin trasladarlas automáticamente a contenidos distintos.

Un cambio local no invalida todo el proyecto: bloquear únicamente tareas y entregables que dependan de la decisión modificada. Si supera el límite o modifica una decisión del cliente, no iniciar ese trabajo hasta la aprobación correspondiente. Las desviaciones y alertas se controlan frente a umbrales acordados, no inventados por el agente.

## 5. Validación pendiente

Concretar responsables internos y del cliente, límites de preparación/piloto/producción, rondas previstas, fechas de respuesta y escalado, qué muestras representan cada estilo y qué pruebas requieren grabación. No se contacta a clientes ni se envían solicitudes como parte de esta documentación.

En el piloto, comprobar previsión frente a consumo real, incluida preparación, y ensayar aprobación parcial, cambio posterior, falta de respuesta, presupuesto insuficiente y acceso a paquete compartido. La aprobación del producto por el equipo y las aprobaciones de una producción para un cliente son registros distintos.

## Baseline comunicado por Postpo el 30/11/2026

Sin coste integral calculado. Dos semanas para un capítulo tipo Ganaderos es estimación condicionada; Sancho añade grafismo y exigencia visual. Medir por separado preparación de prompts/workflows, creación/animación de grafismo, corrección de detalles/textos, generación y esperas, validación cliente, montaje manual y acabado externo. Separar cuota Claude del coste teórico mostrado, cuota/cupo ilimitado Magnific de créditos adicionales y 720p nativo de transformación HD/upscale 4K. Approved manual del equipo no equivale a aprobación contractual del cliente. Fuente: [respuestas](../respuestas-charly-2026-11-30.md).

## PPM opcional (03/12/2026)

[D26: PPM y libro de preproducción](13-ppm-y-libro-de-preproduccion.md) presenta los paquetes de C1–C3 y, cuando proceda, el plan del piloto C4. Trece apartados con bots presentadores, responsables humanos, preguntas y acta. Cerrar la reunión con pendientes no libera producción; los cambios de una base aprobada o trabajo iniciado estiman impacto y requieren aceptación aplicable. No se deduce un cargo automático por una decisión pendiente. Mockup disponible, matriz/aceptación por validar.
