# Planificador de realización con materiales, estilo y presupuesto

29/11/2026. **Descripción funcional confirmada por el propietario** en el chat. Precisa el sistema anterior y su papel complementario a Cinetic. El ejecutor original sigue sin localizarse; campos, contratos y pruebas de este documento son propuestas de diseño pendientes de validación con el equipo.

## 1. Función y entradas

El sistema anterior recibía **guion, carpeta de assets y lista de assets con sus permisos**. Analizaba qué necesitaba cada escena y decidía qué usar, generar o transformar según normas de estilo y un objetivo total de dinero y tiempo. Proponía estructura, cantidad y tipo de recursos. No producía películas ni assets.

Esta capacidad debe formar parte de la definición de Cinetic: no dar por hecho que todo el material existente es solo referencia, que la realización es siempre fotorealista o que el guion técnico llega completo. La entrada inicial sigue siendo guion técnico; completar decisiones de realización no equivale a ampliar automáticamente V1 a escritura desde idea.

| Entrada | Contenido mínimo propuesto |
|---|---|
| Guion y revisiones | Escenas/bloques, texto, intención, duraciones conocidas y decisiones pendientes; conservar lo recibido |
| Carpeta o conjunto de medios | Foto, vídeo, documentos, voz y otros recursos; identidad propia, archivos y fragmentos |
| Manifiesto de permisos | Asociación con cada recurso; usos permitidos, restricciones y evidencia; discrepancias o ausencia como incidencia |
| Perfil de realización | Familias y tratamientos admitidos, estructura, ritmo, reglas de alternancia y preferencias |
| Objetivos y límites | Presupuesto monetario total, esfuerzo humano y plazo/tiempo transcurrido; señalar qué es objetivo negociable y qué es límite obligatorio |
| Entregable | Duración/formato y necesidades editoriales; responsable de aprobación |

La forma de cargar carpeta y manifiesto se definirá para servidor local: no asumir que el navegador puede leer libremente una carpeta del servidor ni que una ruta del ordenador del usuario es accesible desde allí.

## Configuración por proyecto

**Confirmado por el propietario:** cada proyecto define sus tipos de assets permitidos, su propio estilo de realización y su coste objetivo. La disponibilidad de un tipo en el catálogo general no lo habilita para cualquier proyecto. El planificador filtra candidatos por la configuración del proyecto antes de comparar alternativas y comprueba las reglas sobre el conjunto.

Propuesta de diseño: configuración versionada, con plantillas reutilizables copiadas o fijadas a una versión; cambios globales no modifican proyectos aprobados. Separar tipos permitidos, preferencias estéticas, reglas obligatorias y coste objetivo. Un objetivo económico no se convierte por defecto en un límite duro de gasto: registrar también el presupuesto autorizado. Si no hay plan compatible, mostrar conflictos y solicitar decisión en vez de habilitar tipos prohibidos o cambiar el estilo silenciosamente.

## 2. Decisiones por escena y visión de conjunto

Para cada necesidad visual o sonora, el sistema propone una de estas vías o una combinación explícita:

- **Reutilizar:** incorporar una foto, clip, audio o documento existente apto para el uso previsto.
- **Transformar:** derivar un recurso, por ejemplo animar una foto real, hacer un paneo de varios segundos sobre una imagen de documento, reencuadrar o componer capas. Indicar si requiere edición determinista, composición o generación IA.
- **Buscar/adquirir:** localizar material faltante y someter la selección y uso a validación.
- **Generar:** producir recurso nuevo con modelo, referencias y parámetros adecuados.
- **Grabar o encargar:** dejar tarea para rodaje, declaración auténtica, ilustración o grafismo cuando sea la opción necesaria.

Un paneo sobre documento no exige necesariamente un modelo generativo. Un asset animado a partir de una foto es un derivado nuevo con su propio linaje; no se vuelve registro real del acontecimiento por partir de una fotografía.

No basta elegir la alternativa más barata de cada escena: el conjunto tiene que cumplir duración, estructura, ritmo, continuidad, reglas de sucesión y límites globales. Reutilizaciones y costes compartidos se contabilizan una vez cuando corresponda; se distinguen elaboración inicial, adaptación por uso e intentos/descartes.

## 3. Reglas de realización entre escenas

Ejemplo aportado por el propietario: **después de una secuencia de animación, no colocar otra; introducir una declaración de alguien real o fotorealista**. Es un ejemplo de perfil a configurar, no una prohibición universal para todos los géneros.

La regla necesita definir qué cuenta como animación, si el alcance es plano/bloque/secuencia, qué se entiende por declaración y qué excepciones se admiten. El perfil separa condiciones obligatorias y preferencias. El sistema comprueba la sucesión sobre el plan completo y explica cualquier incumplimiento.

Si no existe una declaración apta, no inventar un testimonio factual para satisfacer la regla. Mostrar el conflicto y proponer búsqueda, grabación o cambio de realización/regla autorizado. Representación fotorealista, autenticidad y procedencia son atributos distintos.

Al completar un guion técnico incompleto, separar **texto/intención recibidos**, **interpretación propuesta** y **decisión validada**. Solicitar decisión cuando la ambigüedad cambie contenido, atribución, significado o gasto relevante; las decisiones creativas propuestas permanecen editables.

## 4. Salida revisable del planificador

Cada versión del plan incluye estructura y orden; número y tipo de recursos; escena y función narrativa; recurso/fragmento de origen; uso o transformación elegidos; duración estimada o medida; alternativas y motivo; permisos necesarios; tareas por departamento; dependencias; coste externo, esfuerzo y plazo estimados; reglas satisfechas o en conflicto; incertidumbres y aprobación.

Cuando haya opciones viables, presentar alternativas comparables —por ejemplo mayor reutilización, menor coste o mayor ambición visual— sin fingir un óptimo matemático. Si no se cumplen todos los límites, devolver **plan no viable con los límites actuales**, déficit y cambios posibles; no ocultarlo bajando calidad o saltándose reglas silenciosamente.

La aprobación fija guion, inventario, permisos, perfil y tarifas usados en esa revisión. Solo después se crean o autorizan trabajos de producción. Cambiar material, permiso, texto, voz, estilo o presupuesto genera un análisis de impacto y una nueva propuesta; no sustituye automáticamente el montaje aprobado.

## Viabilidad y aprobación antes de ejecutar

El propietario requiere previsión de horas, coste de tokens y necesidad de grabación para definir el proyecto antes de producirlo. El planificador entrega esa ficha y propone paquetes de aprobación de enfoque, estructura, imágenes clave y piloto, según [viabilidad y aprobaciones](08-viabilidad-y-aprobaciones.md). Se separa consumo por tokens de tarifas de imagen, vídeo y voz; la preparación y las muestras también tienen presupuesto.

## 5. Arquitectura conceptual

Inventario y permisos → análisis de necesidades → candidatos por escena → propuesta de estructura/asignación → comprobación global de reglas y viabilidad → revisión humana → trabajos de reutilización/transformación/búsqueda/generación → revisión de resultados → corte Premiere.

Los agentes ayudan a interpretar y proponer. Los permisos, cálculos de presupuesto, validaciones y estados se comprueban mediante contratos y reglas explícitas. No se selecciona todavía un algoritmo de optimización: comparar opciones simples, heurísticas o un solucionador de restricciones requiere ejemplos y métricas. La documentación no acredita qué técnica usaba el motor anterior.

## 6. Comprobaciones que debemos validar

1. Guion con decisiones de realización ausentes: el sistema detecta huecos y propone cobertura, sin presentar propuestas como instrucciones originales.
2. Foto real y foto de documento aptas: comparar uso directo, animación y paneo; explicar tarea, duración, permiso y coste, sin generar vídeo innecesariamente.
3. Dos secuencias animadas consecutivas con una regla de alternancia: detectarlas y proponer una solución; sin declaración disponible, informar conflicto.
4. Restricciones de dinero y tiempo: evaluar el conjunto y distinguir esfuerzo total de plazo por paralelismo y dependencias.
5. Objetivo imposible: mostrar inviabilidad y opciones de cambio sin gasto ni alteraciones silenciosas.
6. Permiso de transformación ausente o revocado: impedir ese uso y mostrar impacto en las propuestas dependientes.

Estos escenarios se incorporan al plan de aceptación; continúan pendientes de prueba. Mia Ortet y los validadores designados deberán concretar el perfil de ejemplo y los límites del primer piloto.

## Caso operativo aportado por Charly el 30/11/2026

Sancho combina menos vídeo generado y más imagen fija/grafismo que Ganaderos. El plan debe representar creación de mapas/recortes y su animación como tareas diferenciadas, con apoyo de grafismo y responsable de validación visual/textual. No recomendar siempre vídeo IA para cubrir un hueco. Comparar el esfuerzo de preparar/corregir cada recurso y las esperas de cliente; la biblioteca de cada caso permanece local por defecto. Fuente: [respuestas de Postpo](../respuestas-charly-2026-11-30.md).

## Formatos como entrada del planificador

La plantilla de [formato](10-formatos-y-plantillas.md) aporta estructura, función narrativa y criterios de realización. El planificador la combina con guion, materiales y configuración del proyecto; detecta conflictos en vez de aplicar recomendaciones como reglas universales. Seleccionar un formato no autoriza gasto ni sustituye el guion o la estructura aprobados.
