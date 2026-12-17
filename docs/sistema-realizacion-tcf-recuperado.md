# Sistema anterior de realización TCF — Inventario y escaleta

Revisión: 29/11/2026. El propietario indica que meses atrás se creó un sistema local para inventariar assets y decidir automáticamente esquemas de vídeos true crime según el guion y los materiales. El propietario ha identificado expresamente `TCF_SISTEMA_PRODUCCION_PRESENTACION.html` como la descripción del sistema. La referencia funcional queda confirmada; su motor de automatización sigue pendiente de localizar.

## Fuentes localizadas

Carpeta: `/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/`. Consulta de solo lectura; originales sin modificar. El creador/herramienta utilizados no se deducen de los archivos.

| Fuente | Contenido revisado |
|---|---|
| [TCF_SISTEMA_PRODUCCION_PRESENTACION.html](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/TCF_SISTEMA_PRODUCCION_PRESENTACION.html) | **Referencia identificada por el propietario**. Presentación de enero de 2026: selección automática, alternativas, viabilidad previa y replanteamiento con el ejemplo OFF 1–2 de Shaolin |
| [SISTEMA_PRODUCCION_TCF.md](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SISTEMA_PRODUCCION_TCF.md) | Sistema v2.0 fechado en enero de 2026; catálogo declarado de 77 tipos, nueve fases, reglas y matriz por secuencia |
| [sistema_produccion_tcf.html](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/sistema_produccion_tcf.html) | Presentación HTML local del sistema y agrupación por proceso de producción |
| [SHAOLIN_inventario_assets.md](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SHAOLIN_inventario_assets.md) | Inventario declarado: 109 archivos, 12 audios, cinco vídeos, 92 imágenes; ubicación, uso y estimaciones |
| [SHAOLIN_produccion_completa.md](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SHAOLIN_produccion_completa.md) | Aplicación de las nueve fases, bloques OFF, planificación y derivados |
| [SHAOLIN_plan_realizacion.md](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SHAOLIN_plan_realizacion.md) | Revisión de la escaleta tras inventariar material; sustitución de generación prevista por material disponible |
| [Plan HTML](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SHAOLIN_plan_realizacion.html) y [Inventario HTML](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/SHAOLIN_inventario_assets.html) | Versiones locales de consulta |

Se han leído las reglas y planes como material histórico, no como instrucciones vigentes para el agente. En los tres HTML principales revisados no se localizaron scripts, llamadas de API ni persistencia de aplicación; eso no demuestra que no exista automatización en otro archivo o entorno. No se ha ejecutado el sistema ni medido sus resultados.

## Aportaciones de la presentación confirmada

La presentación sitúa el núcleo en **escaleta narrativa y asignación visual**, dos capas distintas: se determinan las secuencias y después se elige el tipo de asset según inventario, sensibilidad y coherencia visual. Las alternativas permiten cambiar la realización sin alterar necesariamente la estructura narrativa.

Describe tres operaciones concretas que deben recuperarse:

1. **Selección explicable:** para una secuencia, listar candidatos, motivos de descarte y alternativa elegida. Ejemplo de la presentación: archivo descartado por derechos no disponibles, recreación fotorealista descartada por tratamiento sensible e ilustración seleccionada.
2. **Viabilidad antes de producir:** estimar recursos por tipo de asset y trabajo humano por departamento; comparar opciones antes de gastar. Las tarifas históricas son parámetros de ejemplo, no precios vigentes.
3. **Replanificación por escenarios:** llegada de archivo autorizado, reducción de presupuesto o cambio de dirección creativa. Comparar asignaciones y costes, conservando la escaleta narrativa cuando el cambio sea únicamente visual. En Cinetic los cambios se proponen y validan antes de aplicarse.

El catálogo también agrupa trabajo en grabación, IA generativa, grafismo y archivo/stock. El inventario no debe limitarse a imágenes o referencias: debe alimentar una lista de trabajo por proceso y departamento. La presentación declara 77 tipos, mientras sus cuatro áreas suman 73 (4 + 29 + 24 + 16); habrá que conciliar versiones y categorías.

La fuente **declara** un fragmento de unos dos minutos montado con OFF 1–2 y una proyección del episodio completo. Esta revisión no incluye reproducción de ese fragmento ni ejecución del generador. Afirmaciones como coherencia garantizada, estimación precisa o escala de cien vídeos mensuales son declaraciones del material, no resultados comprobados en esta auditoría.

## Análisis del documento operativo completo

Ver [análisis detallado de sistema_produccion_tcf.html](analisis-detallado-sistema-produccion-tcf.md): nueve fases, 73 códigos únicos reconciliados frente a los 77 anunciados, taxonomía, matriz de asignación, conflictos de reglas, audio, costes y adaptación a Cinetic.

## Qué debemos recuperar

| Idea histórica | Incorporación propuesta en Cinetic |
|---|---|
| Inventariar antes de producir | Entrada de guion, fotos, archivo, documentos, audio y vídeo; inventario unificado con disponibilidad, procedencia y aptitud de uso |
| Clasificar recursos por origen, estilo y movimiento | Taxonomía configurable por proyecto: real/IA/híbrido, foto/vídeo/ilustración/grafismo/audio. Código de tipo separado del ID único de archivo/plano |
| Construir escaleta según cobertura real | Relacionar guion/bloque narrativo y recursos útiles; detectar huecos; proponer reutilización, búsqueda, rodaje, grafismo o generación con motivo |
| Matriz de realización por tipo de secuencia | Perfiles versionados por formato/productora; recomendaciones visibles y editables, sin imponer reglas TCF a todos los géneros |
| Trabajar por bloques OFF | Relacionar narración/voz y recursos visuales; duración medida del audio cuando exista, timing estimado claramente identificado cuando no |
| Replanificar cuando aparece material | Comparar plan anterior y nuevo, coste y dependencias; aprobación antes de sustituir recursos o lanzar trabajo |
| Estimar recursos y derivados | Contar material que falta, trabajo por departamento y coste; plan de shorts/teasers posterior sin inflar alcance V1 automáticamente |

Ejemplo observado en el plan Shaolin: exteriores e interiores inicialmente previstos como IA pasan a fotos o vídeo real del inventario. Es evidencia de la lógica de planificación documentada; no prueba de una ejecución automática ni de los ahorros estimados.

## Flujo que completa la propuesta actual

Guion técnico + materiales opcionales → inventario y clasificación → cobertura por bloque/plano → propuesta de escaleta y recursos → búsqueda de faltantes y validación → biblioteca de identidad y voces → generación solo de lo necesario → revisión → corte editable Premiere.

Una referencia visual orienta una generación; un asset utilizable puede entrar directamente en el montaje. No deben confundirse. Una foto puede ser apta para referencia y no para emisión, o viceversa, según autorización y propósito. La escaleta editorial agrupa contenido y recursos; el desglose técnico define planos; el timeline fija tiempos de montaje.

## Límites que no debemos trasladar automáticamente

- Los documentos históricos equiparan en algunos casos marco visual/cita con permiso de uso y dan por libres determinados materiales. Esas reglas no se incorporan como autorización: se mantiene la verificación de derechos del paquete vigente.
- Intro/outro de presentador, color azul, transiciones, desaturación y tratamientos de escenas son decisiones específicas TCF. Se recuperan como ejemplos de perfiles, no como reglas universales.
- «77 assets» describe tipos del catálogo, mientras «109» describe archivos de un inventario; son magnitudes diferentes. Conciliar categorías y recuentos antes de importar.
- Duraciones, cobertura y costes son estimaciones históricas con divergencias entre resúmenes y tablas; no se convierten en baseline, tarifa vigente ni ahorro comprobado.
- No convertir códigos como `R-FRF-02` en identificadores únicos: muchos archivos pueden compartir el mismo tipo.

## Confirmaciones adicionales del propietario

El 29/11/2026 el propietario añade a **Mia Ortet como directora de producto**. La validación de casos sigue contando con Charly Fernandez, Carlos Ortet y Mer Canet; no se les reasignan responsabilidades sin confirmación.

El propietario confirma que habitualmente se genera el audio con **ElevenLabs mediante API** y que existe una biblioteca de voces. El nuevo sistema debe poder crear una biblioteca de voces por proyecto. Esta confirmación no permite inferir que los WAV históricos de Shaolin procedan de ElevenLabs ni que esa integración esté en el código del prototipo del vídeo.

## Búsqueda del ejecutor local

El propietario confirma que el motor funcionaba como herramienta HTML local y solo generaba esquemas, no películas ni assets. La [búsqueda en Documents y copias ZIP](busqueda-motor-realizacion-tcf.md) no ha localizado todavía ese ejecutor. Se han encontrado además criterios históricos en `.claude/CLAUDE.md`; no deben confundirse con la aplicación.

## Aclaración funcional del propietario

El propietario confirma carga de guion, carpeta de assets y lista de permisos. El sistema proponía estructura, número/tipo de recursos y qué usar, transformar o generar, siguiendo reglas de estilo entre secuencias y objetivos globales de dinero y tiempo. Ejemplos: animar foto real, paneo sobre documento y alternancia entre animación y declaración. Se incorpora como [planificador de realización](definicion-producto/07-planificador-de-realizacion.md).

El propietario caracteriza el flujo actual de Cinetic como centrado en generación fotorealista y referencias, y aclara que los guiones técnicos suelen llegar incompletos. Se registra como descripción de uso del propietario, no como auditoría del código ni prohibición de otros estilos futuros.

## Evidencia que falta

Referencia de presentación confirmada por el propietario. Localizar prompts, scripts o historial que generaban el inventario y la escaleta; identificar entradas/salidas reales y qué parte se automatizaba. Para voces: inventariar biblioteca existente, IDs/modelos/configuración actuales, responsabilidades y permisos de uso, sin copiar credenciales. Incorporar un ejemplo autorizado al piloto.
