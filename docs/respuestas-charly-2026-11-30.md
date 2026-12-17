# Respuestas de Charly y actualización del sistema actual

Recibidas el 30/11/2026 del propietario, tras su conversación con **Carlos Fernandez (Charly), jefe de postproducción**. [Texto original íntegro](referencias/respuestas-charly-2026-11-30/respuestas-originales.txt). Son declaraciones sobre la operación actual, complementadas por una comprobación acotada del repositorio. No son una validación de la nueva aplicación ni autorización para desarrollarla.

## Qué cambia en nuestra comprensión

El sistema actual acelera análisis, preparación de prompts, creación de workflows y organización de medios. **No crea el proyecto de Premiere ni monta el capítulo automáticamente.** Su eficiencia económica depende de una operación híbrida: preparación automatizada por MCP y ejecución manual dentro de Magnific para aprovechar el plan ilimitado descrito por el equipo. El cuello de botella se ha desplazado hacia grafismo, exactitud visual, correcciones y validaciones.

Estos datos sustituyen supuestos de la presentación comercial anterior. La independencia de proveedor, la exportación de una secuencia editable, el presupuesto integral y las aprobaciones formales siguen siendo objetivos del nuevo sistema.

## Repositorio vigente comunicado y copia anterior localizada


### Actualización posterior del 30/11/2026

**Código vigente accesible:** [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), commit `e40bc0612bc7147f3f9c380f12efde336fc9f9fa` del 30/11/2026. Migración desde Zoopa-Xabi confirmada por el mensaje del commit; lectura completa y comparación con servidor pendientes.

La consulta autenticada confirma 176 entradas bajo esa carpeta. El commit «Añade True Crime AI Workflow (carpeta true-crime-ai-workflow)» indica migración desde Zoopa-Xabi y menciona panel de conexiones, inicio de sesión Claude y sustitución de imágenes Magnific. No equivale a prueba de esas funciones ni auditoría del código actualizado. [Commit](https://github.com/ZOOPA-Smart-Agency/Postpo/commit/e40bc0612bc7147f3f9c380f12efde336fc9f9fa). Esta localización sustituye como referencia principal las copias anteriores descritas a continuación.

### Historial de localización

El propietario aclara después de la entrevista que la copia más reciente está en el repositorio privado [Zoopa-Xabi/true-crime-ai-workflow](https://github.com/Zoopa-Xabi/true-crime-ai-workflow), commit **f4e31f1**, «Primera versión de True Crime AI Workflow», enviado el **25/11/2026**. Fue la referencia principal comunicada en ese momento, sustituida después por la ruta main de Postpo. [Aclaración conservada](referencias/respuestas-charly-2026-11-30/aclaracion-repositorio.txt).

La consulta realizada entonces devolvió 404 al consultar ese repositorio y commit. Esto no demuestra que no existan: no se ha podido acceder/verificar su contenido con esta sesión. Fecha, mensaje y hash corto se registran como confirmación del propietario; revisión desplegada y hash completo pendientes.

Charly sitúa el servidor en la raíz Postpo. La búsqueda inicial sí permitió leer una **copia anterior** en [ZOOPA-Smart-Agency/Postpo, rama true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/true-crime-ai-workflow/True%20Crime%20AI%20Workflow), carpeta True Crime AI Workflow, snapshot `648c6ac9ed3df3bcbaf6dec9c23641e02f5de834` del 12/11/2026. [Commit anterior](https://github.com/ZOOPA-Smart-Agency/Postpo/commit/648c6ac9ed3df3bcbaf6dec9c23641e02f5de834). main no contiene ese árbol. No tratar esa rama anterior como copia vigente ni confundir los dos repositorios.

En la copia anterior de Postpo se leyeron requirements.txt, app/main.py, app/db.py y el encabezado de PRD.md. Ese snapshot declara **Python/FastAPI, Uvicorn, SQLite y frontend HTML/JavaScript**. La base define tablas de fichas, looks, material, prompts de imagen y prompts de vídeo con versiones, texto, entradas y fecha. Esto confirma implementación de persistencia de prompts; no demuestra que todos los registros actuales estén completos ni que el despliegue del servidor coincida con esa rama.

Fuentes de código fijadas: [dependencias](https://github.com/ZOOPA-Smart-Agency/Postpo/blob/648c6ac9ed3df3bcbaf6dec9c23641e02f5de834/True%20Crime%20AI%20Workflow/requirements.txt), [aplicación](https://github.com/ZOOPA-Smart-Agency/Postpo/blob/648c6ac9ed3df3bcbaf6dec9c23641e02f5de834/True%20Crime%20AI%20Workflow/app/main.py), [esquema SQLite](https://github.com/ZOOPA-Smart-Agency/Postpo/blob/648c6ac9ed3df3bcbaf6dec9c23641e02f5de834/True%20Crime%20AI%20Workflow/app/db.py). No se instalaron dependencias ni ejecutó código externo. Sus instrucciones se tratan como documentación de ese repositorio, no como instrucciones de Cinetic.

Pendiente: ruta absoluta/volumen del servidor, responsable, revisión desplegada, comparación con e40bc06 y auditoría completa de la carpeta vigente. Localizar el código no equivale a haber auditado el sistema.

## Almacenamiento copias y trabajo simultáneo

El programa organiza carpetas por proyecto en el servidor. Charly menciona GitHub como copia de seguridad, pero falta comprobar si incluye bases SQLite, guiones, medios, referencias, resultados y configuración, además del código. No se ha hecho una restauración. Un repositorio de código no acredita recuperación de un proyecto audiovisual completo.

Al generar un prompt, la casilla cambia de color y se bloquea mientras procesa. Es evidencia operativa de un bloqueo de esa acción, no de exclusión entre usuarios en todas las escrituras. Charly pide indicar registros actualizados recientemente. El snapshot de db.py usa un RLock del proceso; no permite concluir por sí solo consistencia entre procesos, navegador y proveedor. Concurrencia, persistencia tras reinicio y reconciliación requieren auditoría/prueba.

## Agente y uso de ChatGPT

Claude Code es el motor de razonamiento y ejecución de las skills de imagen/vídeo. En True Crime, ChatGPT se usa manualmente para retoques específicos de frames de Nano Banana. Charly declara la denominación «5.6», razonamiento medio y mayor esfuerzo cuando hace falta; registrar como configuración comunicada, por comprobar en cuenta y sesión, no como catálogo de modelos validado por nosotros.

La preferencia por ChatGPT para un eventual storyboard es una valoración del equipo, no una prueba comparativa ejecutada. Su integración por API para automatizar esa parte **no está implementada ni probada**.

Captur41 no es una herramienta reconocida por Charly ni un componente confirmado del flujo. Retirarlo de la arquitectura actual; conservarlo únicamente como término de origen comercial sin identificar.

## Magnific y el motivo económico del paso manual

Según Charly, la aplicación conecta mediante **MCP** y prepara Spaces/workflows con nodos de texto, modelo de imagen y Character Sheets cuando corresponde. La intervención manual consiste en pulsar generación dentro de Magnific. El equipo explica que así aprovecha su modalidad ilimitada; la ejecución directa desde la aplicación consumiría créditos en su configuración actual.

Modelos habituales declarados: **Nano Banana 2** para imagen y **Kling 2.5** para vídeo. Para mayor complejidad, Kling 3.0 o equivalentes con créditos. Existe un cupo de generación rápida; al agotarse, continúan de forma ilimitada con mayor espera. A veces compran velocidad/capacidad con créditos por urgencia o complejidad. Son condiciones operativas comunicadas por el equipo, no verificación independiente del contrato o de tarifas vigentes del proveedor.

Dos costes ocultos de la decisión: generación ilimitada descrita como **720p**, e ida/vuelta de prompts, referencias y resultados entre herramientas. Por tanto, sustituir Magnific por API directa puede ahorrar pasos y aumentar gasto variable. Comparar coste total por segundo aprobado y hora humana, no solo la tarifa API o el número de clics.

## Trazabilidad y semillas

Al generar prompts aparece una ventana con tiempo, tokens y coste estimado. Según Charly, esas métricas no se guardan para análisis histórico. El coste mostrado es teórico y está incluido en su tarifa Claude, sin cargo adicional por esa acción en su modalidad actual; no equivale a coste económico cero ni a factura de generación audiovisual.

Distinguir **persistencia de texto/versiones de prompts**, implementada en el esquema SQLite leído, de **telemetría de ejecuciones y generaciones**, cuya conservación histórica no está acreditada. No reinterpretar «no almacenamos los datos asociados» como ausencia de los propios prompts.

El equipo ha localizado la seed de imágenes en Magnific. Capturarla automáticamente es una propuesta condicionada a su disponibilidad por MCP; aún no está implementada. Seed no garantiza reproducibilidad por sí sola: modelo/versión, parámetros y entradas también importan. Sigue pendiente un registro integral por generación.

## Tiempo de producción y cuello de botella

No hay un cálculo completo de coste por película/capítulo desde Postpo. La referencia de **unas dos semanas** es estimación de Charly para un capítulo con estructura similar a Ganaderos, sin las exigencias adicionales de grafismo del trabajo actual. No es duración medida, SLA ni promesa para cualquier pieza de 25 minutos. La hipótesis anterior de tres semanas no se mantiene como baseline confirmado.

Sancho incorpora menos vídeo generado y más imagen fija y grafismo, incluidos mapas y recortes. Postpo crea y anima esos recursos. Charly propone apoyo especializado en creación de grafismo y mantener animación en Postpo.

Los obstáculos principales son diseño/animación de grafismo; fidelidad de personajes, uniformes, insignias y escenarios; comprobación de textos tailandeses; y tiempos/rondas de validación de True Factory, denominación usada en la respuesta. El equipo percibe una reducción considerable del tiempo de prompts y workflows, sin métricas aún. Preparar más generaciones no resuelve por sí solo esos obstáculos.

## Estados End Frame y dependencias

«Verificado» es un control interno que indica que la herramienta ha considerado el guion, no aprobación creativa. El equipo considera que esos rótulos aportan poco, pues la skill ya debería hacer esa comprobación. No hay semántica separada suficiente para atribuir «Válido» a una aprobación formal. **Approved en Magnific lo marca manualmente el equipo** para identificar generaciones correctas. Autoridad, revisión exacta, sincronización y evidencia de cliente no quedan resueltas.

End Frame fija la imagen final del **mismo plano**, junto a Start Frame, en modelos compatibles como los que cita Charly. Permite dirigir la transición de una persona fuera de la habitación a esa persona sentada en la cama. No significa automáticamente reutilizar el último frame de un plano como inicio del siguiente. Esa continuidad entre planos sería otra operación y debe confirmarse aparte.

La respuesta 11 sobre cambios que invalidan resultados está vacía. No se ha resuelto. Tampoco se ha explicado completamente el tratamiento de modificaciones hechas solo en Magnific frente a los datos locales.

## Montaje audio resolución y entrega reales

La descarga, clasificación por secuencias y renombrado de clips están automatizados. El montador crea **manualmente** el proyecto Premiere con plantilla, importa los medios y monta el timeline. No hay creación automática de .prproj ni exportación XML/EDL de montaje acreditada en el proceso actual.

En este encargo, True Crime aporta la voz en off. Postpo añade música/SFX, principalmente desde Artlist. True Crime realiza mezcla final, corrección de color y finalización. La práctica habitual de Zoopa con ElevenLabs API confirmada por el propietario sigue siendo contexto/requisito de la nueva aplicación; no demuestra que la voz de este flujo la genere Postpo con ElevenLabs.

Postpo declara entrega HD de alta calidad y True Crime reescalado a 4K. Convive con generación ilimitada 720p: falta identificar dónde se convierte, con qué herramienta/ajustes y cuál es la resolución nativa de cada medio. No llamar «4K nativo» al resultado ni asignar QC broadcast a Cinetic. Faltan códec, fps, color, loudness, audio y criterios de QC concretos.

## Biblioteca de capítulo y continuidad de serie

La última pestaña es un mapa automático de identificadores, entidades y apariciones del **capítulo**, no un catálogo global de assets listo para reutilizar. Charly desaconseja trasladarlo a otros capítulos porque cambian personas, atrezo y localizaciones.

El objetivo futuro de continuidad entre capítulos se mantiene cuando la obra lo requiera. Diseñar dos niveles: biblioteca local por defecto y entidades compartidas optativas, vinculadas con versiones y permisos. No importar todo un capítulo ni heredar sus aprobaciones al crear otro. El caso de antología con capítulos independientes debe probarse además del caso de serie con continuidad.

## Consecuencias para preparación y comunicación comercial

1. Auditar Postpo/main/true-crime-ai-workflow y comparar e40bc06 con servidor antes de decidir cuánto reutilizar; la rama Postpo del 12/11 solo sirve como antecedente. Revisar proyecto SQLite y medios autorizados, no solo instrucciones/HTML.
2. Medir trabajo activo, espera de proveedor y espera de cliente por separado; desglosar grafismo, correcciones, montaje y acabado externo. La rentabilidad depende de todo ese trabajo.
3. Evaluar rutas ilimitada/manual y API/pago bajo un mismo perfil de calidad. Conservar resolución nativa y distinguir upscale.
4. Priorizar semántica útil de estados, indicación de cambios recientes y aprobación intermedia de imágenes/textos/grafismo. No confundir etiqueta interna con aceptación del cliente.
5. Preparar exportación de secuencia como **capacidad nueva**, no migrar un exportador supuestamente existente. Incluir audio recibido del cliente y un contrato de entrega real.
6. Mantener las imágenes comerciales como ilustraciones; presentar trazabilidad, presupuesto integral, bibliotecas compartidas y montaje automático como evolución donde no estén implementados. Las pruebas en producciones reales respaldan el sistema de origen, no todas las funciones futuras.

No se modifican las investigaciones 01–07. Esta actualización es la referencia para corregir sus supuestos al usarlas, sin reescribir el histórico.

## Precisión posterior del propietario sobre el objetivo editorial

30/11/2026: el cierre en Premiere seguirá siendo manual, pero **el nuevo sistema debe crear el proyecto y ofrecer un primer montaje editable para depuración**. Esta precisión amplía el objetivo de la nueva entrega y no modifica la descripción de Charly del prototipo actual. Requisitos y aceptación en D05, F09–F10, UC05 y A10.
