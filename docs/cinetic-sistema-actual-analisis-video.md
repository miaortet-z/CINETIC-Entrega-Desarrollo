# Cinetic — Sistema actual: análisis de la demostración «True Crime AI Workflow»

Fecha de documentación: 29 de noviembre de 2026. **Cinetic es el nombre de trabajo indicado por el propietario.** La aplicación grabada se identifica como «TRUE CRIME AI WORKFLOW — Producción visual asistida · v1», con marca Zoopa.

> **Aclaraciones posteriores, 30/11/2026:** [respuestas de Charly y comprobación de la rama del código](respuestas-charly-2026-11-30.md). MCP confirmado por el equipo; generación manual dentro de Magnific, Premiere manual, End Frame dentro del mismo plano, Approved marcado por el equipo y biblioteca por capítulo. El análisis siguiente conserva lo que mostraba el vídeo; sus preguntas reflejan el estado de esa fuente, no todos los pendientes actuales. Consultar el [registro actualizado](preguntas-pendientes.md).

## 1. Fuente, alcance y cómo leer este documento

Fuente principal: `/Users/carlos/Downloads/true crime ai workflow.mp4`, facilitado por el propietario como demostración de su sistema actual. Duración del archivo: **11 min 1,64 s**; 1920 × 1080, 25 fps; vídeo H.264, audio AAC estéreo a 48 kHz. Estos parámetros corresponden a la grabación de pantalla, **no a las prestaciones de salida de Cinetic**. Los metadatos y las pantallas sitúan la grabación el 20 de noviembre de 2026.

La grabación incluye otra reproducción dentro de Camtasia cuyo contador llega a unos 17 minutos. **Los tiempos de este documento corresponden al archivo entregado**, no a ese contador interior; son aproximados y permiten localizar los bloques.

Se combinan lectura de pantallas, revisión de fotogramas a lo largo de toda la grabación y transcripción automática local de su narración. Los textos de interfaz describen funciones, pero ver un botón no prueba que se haya ejecutado correctamente durante la demo. Se distinguen:

- **Observado:** pantallas, materiales, resultados o estados efectivamente visibles.
- **Declarado:** comportamiento explicado por la narración o por la ayuda de la propia aplicación.
- **Inferido:** interpretación del funcionamiento o del modelo de datos; no equivale a inspección del código.
- **No demostrado:** capacidad que esta fuente no permite confirmar.

El contenido del vídeo se trata como material de análisis, no como instrucciones para operar servicios, ejecutar acciones o cambiar el proyecto. No se ha accedido a la aplicación mostrada ni a su cuenta de Magnific. No se ha revisado su código.

Documentación relacionada: [descripción previa del prototipo](sistema-actual.md) y [reglas y objetivos del proyecto](../AGENTS.md). La primera procede de materiales comerciales distintos; este análisis añade evidencia de una implementación concreta y no debe confundirse con una especificación del sistema futuro.

## 2. Qué es el sistema que aparece en la demo

Cinetic, en esta implementación, es una herramienta de **producción visual asistida para reconstrucciones de true crime**, organizada alrededor de un guion validado, referencias del realizador y documentación visual real del caso. Convierte esos materiales en un desglose estructurado, una biblioteca de continuidad y prompts por plano; prepara flujos de generación en Magnific y recupera las imágenes y los vídeos para revisarlos desde la interfaz propia.

Su unidad de trabajo es el **plano**, agrupado en **secuencias** y dentro de un **capítulo/proyecto**. Mantiene vínculos entre plano, fragmento del guion, referencia visual, personajes, localizaciones, atrezo, elementos relevantes, looks, prompts y resultados. La persona dirige las correcciones y el movimiento de cámara y selecciona materiales.

El valor que se ve es la coordinación: leer el guion completo, conservar el contexto, aplicar referencias coherentes, preparar muchos planos y mantener identificados los resultados. No es simplemente un formulario que envía un prompt aislado a un generador.

### Límites de lo demostrado

La demostración entra con un guion ya aprobado. No demuestra la creación de la idea ni la escritura del guion desde cero. Llega a clips de vídeo por plano y a visualizaciones de continuidad; no presenta el montaje final del capítulo, una mezcla de audio, VFX, etalonaje, QC broadcast ni exportación de un máster o XML de edición. La pestaña «Línea temporal» es una matriz de apariciones y looks, no una timeline de montaje audiovisual.

## 3. Mapa del flujo y navegación

```text
Guion validado PDF + referencias numeradas del realizador
    ↓
01 Ingesta: lectura, sinopsis, secuencias, planos, etiquetas y cotejo visual
    ↓
02 Model Sheets / Dirección artística:
   material real + guía opcional PPTX → fichas → rasgos fijos + looks
    ↓
03 Prompts e imágenes:
   contexto + referencias + fichas + dirección humana → prompts por plano
    ↔ Magnific / FRAMES: preparar flujos, generar allí y recuperar imágenes
    ↓
04 Prompts y vídeos:
   imagen válida + acción + cámara + indicaciones → prompt de vídeo
    ↔ Magnific / VIDEO: preparar flujos, generar allí y recuperar clips

Biblioteca transversal: mapa de etiquetas / mapa de nodos / línea temporal
Revisión y corrección humana durante el proceso
```

La cabecera mantiene visibles cinco destinos: **Ingesta — Guion + referencias**, **Model Sheets — Dirección artística**, **Prompts e imágenes — Procesamiento masivo**, **Prompts y vídeos — De imagen a vídeo** y **Biblioteca — Relaciones entre planos**. Las fases completadas se señalan con marcas verdes; la fase activa usa naranja. Se ven un selector de capítulo con «Cambiar», el identificador de la estación conectada y la marca Zoopa. El proyecto de ejemplo es `CAP_3_DANIEL SANCHO`.

La interfaz es web, abierta en Chrome en una dirección de red privada con puerto 8765. Se ve una estación `edicion_2 (HOST)` y otra `edicion_03`. Al principio aparece un aviso de pérdida de conexión que propone tomar el relevo si se ha apagado o cerrado el Mac anfitrión. Esto acredita una preocupación explícita por el anfitrión y la continuidad de la sesión; no permite determinar el protocolo de colaboración, bloqueo o persistencia.

## 4. Fase 01 — Ingesta inicial

Localización aproximada: **00:00–01:55**.

### 4.1 Entradas

1. **Guion validado en PDF.** Contiene texto narrativo y, tras cada fragmento, las imágenes de los planos. En el ejemplo se llama `Daniel Sancho_Guion Técnico_V1.pdf`, de unos 1,8 MB.
2. **Referencias del realizador.** Una imagen por plano, numerada en el nombre (`P_001.jpg`, `P_002.png`…). Se pueden elegir imágenes sueltas, una carpeta o arrastrar archivos.

La narración explica que las imágenes vienen tanto incrustadas en el guion como en una carpeta separada con buena calidad. El sistema coteja ambas, en lugar de tratar el PDF como la única fuente de imágenes.

### 4.2 Procesamiento y salidas

La herramienta lee el documento completo, construye el contexto de la historia y extrae:

- Lectura y estructura del guion.
- Sinopsis y contexto narrativo del caso.
- Desglose de secuencias.
- Desglose de localizaciones.
- Personajes.
- Elementos importantes.
- Planos vinculados al guion, con resumen, etiquetas y secuencia.

Los siete controles del guion se muestran como **7/7 correctos**. Para las referencias hay dos controles: igualdad del número de planos y **coincidencia visual guion ↔ referencias**, ambos completados. La vista de detalle muestra miniaturas y porcentajes de coincidencia por plano.

Se pueden consultar pestañas de historia, etiquetas, secuencias y planos. Las etiquetas aparecen con su descripción y número de planos asociados. El contexto de la historia incluye apartados sobre el crimen, desenlace y líneas de investigación; son contenidos extraídos o redactados para este proyecto, no una verificación independiente de los hechos del caso.

La narración destaca que las **etiquetas son la base de toda la herramienta**: identifican dónde aparece o se menciona una entidad en el guion y permiten recuperar después su material y sus relaciones.

### 4.3 Volumen del ejemplo y discrepancias que conviene conservar

| Dato visible | Valor |
|---|---:|
| Páginas del guion | 55 |
| Palabras | 4.992 |
| Planos leídos como numerados | 237 |
| Bloques de texto | 112 |
| Gráficas | 4 |
| Imágenes de referencia | 237 |
| Coincidencias guion/referencias | 237 de 237 |
| Secuencias | 17 |
| Localizaciones del desglose inicial | 16 |
| Personajes del desglose inicial | 17 |
| Elementos importantes iniciales | 17 |
| Planos vinculados con resumen, etiquetas y secuencia | 241 de 241 |
| Total de etiquetas mostrado en otra vista | 68 |

**237 y 241 no son intercambiables.** La presencia de cuatro gráficas podría explicar parte de la diferencia, pero el vídeo no establece inequívocamente esa regla. Debe verificarse en los datos o código antes de normalizar el recuento.

### 4.4 Operación y control

Hay controles para reemplazar el PDF y volver a analizar. La ayuda indica que el análisis usa **Claude Code en local**, puede tardar varios minutos y que volver a analizar sustituye el resultado anterior. Al completar la fase se habilita «Ir a la Fase 2».

![Ingesta y validaciones](referencias/cinetic-workflow-2026-11-20/ingesta.jpg)

## 5. Fase 02 — Model Sheets / Dirección artística

Localización aproximada: **01:55–03:20**; las fichas también se vuelven a abrir al final.

### 5.1 Material real del caso

Se añaden carpetas completas con subcarpetas o imágenes sueltas tal como las entrega el cliente. La interfaz admite **JPG, PNG, WebP, HEIC y AVIF**. El nombre de archivo y su carpeta sirven de pista para la clasificación.

La función declarada es mirar cada imagen, clasificarla, asociarla a las etiquetas del guion, redactar su descripción/prompt y proponer qué descartar. Se ven **246 imágenes y 246 analizadas**. No se demuestra entrenamiento ni ajuste de pesos de un modelo: «aprender» del material debe entenderse aquí como analizar y usar referencias/contexto.

La ayuda estima entre **10 y 15 minutos para unas 150 imágenes**. Es una estimación mostrada en la aplicación, no un benchmark medido en esta revisión.

### 5.2 Guía del realizador opcional

Se admite un **PowerPoint con el texto del guion y sus imágenes**. En el ejemplo, `Fotografías guión.pptx`: **83 diapositivas, 130 imágenes emparejadas y 68 diapositivas situadas en el guion**.

Se señalan elementos presentes en la guía pero ausentes del material, entre ellos exterior del local de alquiler de motos, recorrido puerto–Bougain Villas, verja de madera y referencias de vídeo de Darling. Si el material ya estaba analizado, la aplicación pide volver a analizarlo para incorporar la guía. Hay controles para reemplazarla o quitarla.

### 5.3 Fichas, identidad y looks

El resultado visible es una biblioteca con **77 fichas**: **18 de personajes, 23 de atrezo, 18 de elementos importantes y 18 de localizaciones**. Los recuentos son de una fase enriquecida con material y no tienen por qué igualar los del primer desglose.

Cada ficha corresponde a una etiqueta del guion o del material y separa:

- **Imagen o imágenes base:** selección visual que sirve de referencia de identidad o aspecto. Las miniaturas se marcan o desmarcan; se pueden añadir fotos.
- **Rasgos fijos:** lo que no cambia en esa entidad. Por ejemplo, aspecto físico del personaje o arquitectura y entorno de una localización.
- **Looks:** variaciones ligadas a las secuencias. Para personajes: peinado, ropa y estado; para objetos o lugares: sus estados.
- **Vinculación con planos/secuencias:** permite saber dónde se utiliza una entidad y qué look corresponde.

La interfaz declara que **el guion manda sobre rasgos fijos y looks al escribir cada prompt**. Las fichas sin imágenes o secuencias se señalan en rojo. En las tarjetas se ven número de imágenes base, looks, planos sin look y marcas de retoque manual.

En la ficha de Daniel Sancho se ven fotos reales con distintas apariencias, tres imágenes marcadas como base y rasgos fijos retocados a mano. En la ficha de Bougain Villas se ven rasgos de arquitectura, vegetación y entorno y un look base, con la acción «Redactar con la IA». Esto muestra que el esquema no se limita a caras o vestuario: también sirve para continuidad espacial.

Las fotos nuevas, según la ayuda visible, se añaden a la ficha y se analizan; quitar una imagen de una ficha no borra el material original.

### 5.4 Detección de inconsistencias

La demo muestra dos avisos concretos:

- **9 fichas sin secuencias.** La ayuda lo atribuye frecuentemente a nombres distintos entre material y guion; sin planos asociados no tendrán prompt.
- **4 fichas con rasgos fijos por actualizar.** Ha cambiado la imagen base —por nuevas fotos, selección diferente o unión de fichas— y la descripción todavía corresponde a la anterior.

Ambos tienen «Revisar». La ficha abierta al final confirma el aviso «Has cambiado la imagen base. ¿Actualizar los rasgos fijos?». El sistema hace visible que una referencia ha quedado desactualizada, en lugar de ocultar la dependencia.

![Dirección artística, material, guía y avisos](referencias/cinetic-workflow-2026-11-20/arte.jpg)

## 6. Fase 03 — Prompts e imágenes

Localización aproximada: **03:20–07:25**.

### 6.1 Organización y generación de prompts

La pantalla presenta una parrilla de planos, filtros por secuencia y búsqueda por plano o texto del prompt. En el ejemplo se trabaja sobre **S03 — Inspección ocular en el vertedero**. Se muestran **237/237 prompts generados** y **0 pendientes**. La ayuda indica procesamiento de tres planos simultáneamente y posibilidad de regenerar o retocar cualquiera desde su ventana.

Cada tarjeta combina miniatura, identificador (`P_013`, `P_014`, `P_015`…), secuencia, extracto del prompt, indicación de dirección humana y controles. Hay estados o señales como «Verificado», «Referencia», «Generada», «Asignado en Magnific» y «Model Sheet»; también navegación entre variantes/resultados y planos BIS.

La narración explica que los prompts proceden de una **skill adaptada específicamente a la herramienta y al proyecto**, con criterios cinematográficos/documentales, ópticas y tratamiento visual. El narrador la llama «entrenada»; sin acceso a esa skill no se puede afirmar que se haya entrenado un modelo. Conviene recuperar sus instrucciones como parte de la documentación técnica.

Los prompts integran encuadre, óptica, posición y altura de cámara, acción, personajes, vestuario, localización y ambiente. Se ve una referencia del tipo `@MS_Policia_tailandesa_Look01_Trasera`, que identifica un model sheet y look concreto. Es una evidencia de referencias identificadas, no prueba de un sistema de embeddings o de fine-tuning.

### 6.2 Ventana de un plano

En `P_013` se ve:

- Página del guion: 4.
- Resumen: un grupo de agentes llega al vertedero.
- Etiquetas: policía tailandesa, vertedero municipal y furgón policial.
- Looks asociados a cada entidad.
- Referencia visual y secuencia.
- Prompt con número de versión: se observa **versión 9**.
- Copiar, editar, regenerar con IA, actualizar en Magnific e importar.
- Resultado de verificación: entidades descritas y entidades que no se ven en el encuadre.
- Campo **«Dirige la imagen»** con instrucciones libres y acción para aplicarlas.
- Apartado **«Información relevante en toda la secuencia S03»**.
- Fragmento original del guion.

La verificación distingue lo que está en el contexto de la secuencia de lo que tiene que aparecer físicamente en el plano. En el ejemplo se describen policías y vertedero, mientras se indica que el furgón no se ve. Esto evita interpretar todas las etiquetas como objetos obligatorios de cualquier encuadre.

### 6.3 Ejemplo de dirección creativa

La persona pide policías con uniforme de patrulla y gorra, fisonomías diferentes, posiciones y miradas distintas para evitar apariencia de clones. Añade que no se vea ningún camión de basura. El prompt incorpora variación de gestos, marcha natural, posiciones y exclusión de vehículos.

Se describe una estética documental con referencia a ARRI Alexa Mini, formato 16:9 y óptica de 35 mm a altura de pecho. También se pide visualmente un aspecto plano y lavado tipo **Sony S-Log3 / S-Gamut3.Cine**. Estas son instrucciones estéticas del prompt: **no prueban que el archivo generado esté codificado realmente en log, que use ese gamut o que exista gestión de color técnicamente correcta**.

![Tarjetas de imagen y estados](referencias/cinetic-workflow-2026-11-20/plano.jpg)

### 6.4 Integración con Magnific para imagen

La pantalla «Crear proyecto en Magnific» declara que crea la carpeta del capítulo, las áreas **FRAMES** y **VIDEO**, un **Space por secuencia** y un flujo de imagen por plano con su prompt, listo para ejecutar. **Preparar el flujo no ejecuta la generación.**

La herramienta declara que se puede repetir o reanudar sin duplicar ni sobrescribir lo ya hecho. Se muestran **264 flujos completos y uno a medias**, `S01_Extra_002_BIS_05`, con «Continuar donde quedó». Hay resultados de actualización —un prompt actualizado y cero iguales en el estado mostrado— y advertencia de error de un flujo.

En Magnific se ven el proyecto de true crime, la organización por secuencias y un lienzo de nodos con prompts, referencias y generaciones. Una pantalla de activos muestra el texto `google nano banana 2` y `thinking fast`; esto acredita esa etiqueta en ese activo, pero no que todos los planos se hayan generado con ese modelo.

### 6.5 Retorno de las imágenes

«Importar generaciones» recupera imágenes de Magnific y las coloca sobre la referencia de su plano. Se usa una convención del tipo `F_P013.png`. La narración confirma que los resultados se guardan en una carpeta con su nomenclatura y que el procesamiento puede hacerse en masa o individualmente. El icono de ojo permite alternar referencia y resultado generado. Hay importación general y por secuencias y contadores de nuevas, actualizadas, adoptadas de la carpeta y sin cambios.

El ejemplo muestra **69 de 277** imágenes importadas, **208 pendientes**, y una lista nominal de archivos ausentes. La última importación registra una nueva y cero en las otras categorías. La existencia de 277 elementos frente a los 237 prompts iniciales coincide con la presencia de extras y BIS, pero el vídeo no define completamente la fórmula de cada contador.

## 7. Fase 04 — Prompts y vídeos

Localización aproximada: **07:25–09:55**.

### 7.1 Dependencia de una imagen válida

La generación de un prompt de vídeo parte de un plano con imagen importada. Se ve un campo de indicaciones globales para todos los vídeos: por ejemplo, inmovilidad de cámaras de seguridad, caminar con calma o evitar rótulos legibles.

La ayuda establece **un prompt por plano con imagen, máximo 2.499 caracteres**, atribuido al límite de Kling 2.5 en esta implementación. Se generan tres a la vez y se puede dirigir la escena o regenerar un plano concreto. Esto documenta la configuración de la demo, no los límites actuales de un proveedor externo.

Se muestran **37 de 40 prompts**, tres pendientes y **36 de 40 vídeos importados**. La navegación indica 40 con imagen, 208 sin imagen y otro total de 69 en los filtros de secuencias. Los ámbitos de estos contadores no quedan completamente explicados.

### 7.2 Ventana de dirección de vídeo

El plano dispone de reproducción del clip, versión del vídeo —por ejemplo V2— y alternancia mediante un icono de ojo entre el clip y su primer fotograma, descrito como la imagen válida de la fase 3. También presenta:

- Resumen y texto del guion anterior a la imagen.
- **Supuestos de la skill:** interpretación que se ha hecho de estilo, acción o posición.
- **Avisos:** consecuencias de la puesta en escena y posibles límites.
- Prompt de vídeo versionado —se ve versión 7—, contador de caracteres, edición, copia, actualización e importación.
- Negative prompt y un valor de CFG; en el ejemplo se ve **0,5**.
- **«Dirige tu escena»**: intención del realizador en lenguaje natural.
- **Movimientos de cámara**: categoría, movimiento, ritmo y óptica.
- Descripción textual del movimiento y referencia visual de ejemplo.
- Acción **«Aplicar TODO»** y opción **«Usar fotograma de salida»**.

El menú de categorías incluye **panorámicas y tilts, zoom y óptica, dolly y travelling, movimientos físicos, aéreos y grúa, cámara humana y especiales**. Se ven un plano de seguimiento, ritmo constante y uniforme, óptica sin especificar y una selección alternativa de zoom lento de entrada. La opción de fotograma de salida está presente; no se demuestra aquí el ciclo completo de uso de un último fotograma.

El prompt de ejemplo prescribe un seguimiento desde atrás de los agentes. Cuatro siguen andando y el de la derecha se detiene, gira la cabeza y queda atrás mientras la cámara continúa. Los avisos explican esa consecuencia de encuadre. Se lee un contador de **1.516/2.499 caracteres**; otro aviso estima unos 1.700 y reconoce no haberlos contado con una herramienta. Esto muestra la diferencia entre un comentario generado y el contador de la interfaz.

![Dirección de escena y selección de cámara](referencias/cinetic-workflow-2026-11-20/video-ficha.jpg)

### 7.3 Preparación de los flujos de vídeo

La integración crea en el Space VIDEO de cada secuencia el flujo base de cada plano:

```text
F_P013                 imagen válida
PR_V_P013              prompt de vídeo
V_P013                 generador / resultado de vídeo
```

La configuración visible de base es **Kling 2.5, 720p y 10 segundos**. Se puede crear el generador con prompt ya existente o vacío; no se ejecuta al preparar la estructura. La ayuda declara que repetir la operación no duplica ni pisa lo existente.

El estado mostrado incluye:

- **61 flujos completos y 8 por crear**.
- **4 flujos con imagen antigua en Magnific**; actualizar prompts también reemplaza imágenes cambiadas.
- **1 prompt distinto en Magnific que no se ha tocado:** `P_001`.
- Última actualización: un prompt actualizado, cero iguales y una imagen reemplazada.

La detección de diferencias y la decisión visible de no tocar un texto distinto son importantes para la convivencia entre la herramienta propia y las ediciones en el proveedor. No se puede deducir del vídeo una política universal de resolución de conflictos.

![Prompts y vídeos: estado de sincronización](referencias/cinetic-workflow-2026-11-20/video.jpg)

### 7.4 Generación e importación

En Magnific se ven los nodos de texto e imagen conectados al generador, reproducción de resultados y estados «Approved» en algunos clips. Los controles de un ejemplo muestran Kling 2.5, 10 s y 720p, y una imagen fuente de **1376 × 768**. Esta resolución pertenece a esa imagen concreta y no implica una resolución única para todo el sistema.

La importación declara descargar el resultado de `V_P###` y, cuando existe, `V_P###_OUT`, como `V_P###.mp4`. Solo descarga generaciones nuevas y conserva la anterior en el historial de versiones. Hay operación general y por secuencia.

Se ven **planos BIS** y la acción para crear planos extra, con identificadores como `P_013_BIS_01`. En la demo un BIS plantea un travelling lateral a la altura de las piernas. Debe distinguirse un plano adicional de una nueva versión de la misma imagen, prompt o clip.

![Flujo de vídeo en Magnific](referencias/cinetic-workflow-2026-11-20/magnific-video.jpg)

## 8. Biblioteca y control de continuidad

Localización aproximada: **09:55–11:01**.

La biblioteca es una representación transversal de relaciones entre secuencias, planos y entidades. Tiene tres vistas: **Biblioteca / mapa de etiquetas**, **Mapa de nodos** y **Línea temporal**. Permite filtrar personajes, localizaciones, atrezo y elementos importantes, buscar plano o etiqueta y desplegar o recoger secuencias.

### 8.1 Mapa de nodos

La vista inicial muestra las 17 secuencias. Al desplegar una aparecen miniaturas de sus planos; al seleccionar un plano aparecen sus entidades, con enlaces y colores por categoría. Al fijar una etiqueta se conectan los planos donde aparece y las otras secuencias relevantes, con recuentos. La ayuda también describe resaltar apariciones al pasar el ratón y abrir plano o ficha mediante doble clic.

En S05, tienda de alquiler de motos, se ven vínculos entre `P_048`, Daniel Sancho, policía tailandesa, dependienta, tienda, moto de alquiler y moto con pegatina naranja. Los nodos de personaje incluyen una identificación de look como `L01`.

![Biblioteca: secuencias y expansión de planos](referencias/cinetic-workflow-2026-11-20/biblioteca.jpg)

### 8.2 Línea temporal de apariciones

Las columnas representan secuencias/orden de planos y las filas representan etiquetas. Cada punto o marca corresponde a un plano donde aparece la entidad; en personajes, el color del punto identifica el look. La ayuda indica que pulsar un punto abre el plano.

Sirve para recorrer la distribución de personajes, objetos y lugares y revisar cambios de look. No se ven pistas de audio, duraciones de clips, transiciones o edición de montaje. No debe registrarse como un editor no lineal.

![Línea temporal de etiquetas y looks](referencias/cinetic-workflow-2026-11-20/final.jpg)

### 8.3 Secuencias del capítulo de ejemplo

Los títulos visibles son: S01 Introducción; S02 Hallazgo en el vertedero; S03 Inspección ocular en el vertedero; S04 Investigación del supermercado; S05 Tienda de alquiler de motos; S06 La hermana en Colombia busca a Edwin; S07 Denuncia de Daniel; S08 Comprobación de la declaración de Daniel; S09 Inspección del chalé; S10 Confesión; S11 Llega la noticia a España; S12 Reconstrucción de los hechos en el chalé; S13 Reconstrucción con las cámaras; S14 Flash-forward; S15 La causa de la muerte —rueda de prensa y autopsia—; S16 Juicio; S17 Sentencia.

Estos títulos describen el proyecto de muestra, no fases universales de Cinetic.

## 9. Entidades y relaciones deducibles de la interfaz

Esta tabla es un **modelo conceptual inferido**, no el esquema real de almacenamiento.

| Entidad | Información y relaciones visibles |
|---|---|
| Proyecto/capítulo | Nombre, selección activa, fases y estructura en Magnific |
| Documento de guion | Archivo, texto, páginas, imágenes, fragmentos y análisis |
| Secuencia | Identificador Sxx, título, contexto compartido y planos |
| Plano | Identificador P_xxx, resumen, página/fragmento del guion, secuencia, referencia, etiquetas y looks |
| Plano extra/BIS | Identificador derivado, relación de complemento con un plano o secuencia |
| Material fuente | Imagen, archivo/carpeta de origen, clasificación y selección en fichas |
| Guía del realizador | PPTX, diapositivas e imágenes emparejadas y su posición en el guion |
| Etiqueta/ficha | Categoría, nombre, imágenes base, rasgos fijos, looks y apariciones |
| Look | Estado/apariencia de una entidad y asignación a secuencias/planos |
| Prompt de imagen | Texto, versión, instrucciones humanas, contexto y verificación |
| Prompt de vídeo | Texto, versión, cámara, dirección de escena, supuestos, avisos y restricciones |
| Generación de imagen | Referencia o resultado, versiones/variantes, imagen válida y archivo F_… |
| Generación de vídeo | Resultado/versiones, relación con imagen válida y archivo V_… |
| Flujo externo | Proyecto/Space/nodos, asociación con plano, estado y divergencias |
| Ejecución de sincronización | Nuevos, actualizados, pendientes, errores, continuación e importación |
| Estación/anfitrión | Identificación del equipo, conexión y relevo declarado |

Relaciones centrales: capítulo → secuencias → planos; plano ↔ fragmento de guion; plano ↔ etiquetas/fichas ↔ looks; plano → prompts versionados → generaciones; plano ↔ flujo externo. Una misma entidad aparece en muchos planos y una secuencia comparte información de continuidad.

## 10. Control humano y automatización

| Momento | Automatización mostrada o declarada | Intervención humana visible o disponible |
|---|---|---|
| Ingesta | Análisis del guion, desglose y cotejo visual | Aportar/reemplazar materiales y revisar resultados |
| Dirección artística | Clasificación, descripción y asociación | Elegir fotos base, retocar rasgos, revisar looks e incidencias |
| Imagen | Redactar/regenerar prompts y preparar flujos | Dirigir imagen, editar, seleccionar referencias y revisar resultados |
| Vídeo | Redactar prompts y preparar nodos | Dirigir acción/cámara, revisar avisos y reproducir clips |
| Integración | Preparar estructura, actualizar e importar | Ejecutar/revisar en Magnific y decidir correcciones |
| Continuidad | Mostrar relaciones y apariciones | Abrir fichas/planos y detectar o corregir inconsistencias |

Hay evidencia de supervisión durante la producción, no solo al final. Sin embargo, no se ve un sistema completo de aprobaciones con roles, firma, bloqueo de versiones, historial de quién aprobó o políticas que impidan avanzar. «Verificado» y «Approved» son estados visibles cuyo alcance debe documentarse desde el código o la operación real.

## 11. Arquitectura y dependencias: qué sabemos

**Confirmado por la pantalla o declarado por la propia herramienta:** interfaz web en red local; Mac anfitrión y estaciones identificadas; análisis mediante Claude Code local; integración con Magnific; estructura por capítulos/secuencias/planos; generador de vídeo configurado con Kling 2.5; referencias a model sheets y versiones de prompts/resultados.

**No confirmado por el vídeo:** stack, almacenamiento, repositorio, protocolo Magnific, concurrencia, recuperación y trazabilidad completa. Aclaraciones del 30/11: ruta vigente accesible Postpo/main/true-crime-ai-workflow, e40bc06 del 30/11, migrada desde Zoopa-Xabi; auditoría completa pendiente; copia anterior de Postpo leída con Python/FastAPI/SQLite/HTML-JS; equipo confirma MCP y ausencia de histórico de métricas. La ruta del servidor, revisión desplegada, restauración, concurrencia y registro integral siguen pendientes. No confundir confirmación operativa o lectura estática con pruebas de ejecución.

La interfaz muestra un proceso con estados de larga duración, operaciones reanudables y detección de datos desactualizados. Son rasgos funcionales; no permiten atribuir una arquitectura concreta de agentes, una base de grafos o un motor de workflow sin inspección adicional.

## 12. Qué cambia respecto a la documentación anterior

| Descripción anterior | Evidencia adicional de este vídeo |
|---|---|
| Frontend inexistente o sin documentar | Existe una interfaz web guiada con cuatro fases y biblioteca |
| Bibliotecas descritas a alto nivel | Hay fichas operativas, imágenes base, rasgos fijos, looks y mapas de apariciones |
| Prompts y configuración poco concretos | Hay ventanas por plano, versiones, dirección humana y controles de cámara |
| Motor llamado Captur41, pendiente de identificar | La demo muestra integración con Magnific y Kling 2.5; no aclara qué es Captur41 |
| Solo IA en la descripción comercial | La demo usa fotografías/documentación reales como referencias; no demuestra montaje híbrido con planos rodados |
| Orientación a demos/promos | Se ve un capítulo de 17 secuencias y cientos de planos; no se acredita una duración final ni continuidad entre varios capítulos |
| Entrega montada/XML en materiales comerciales | Este vídeo no demuestra montaje ni exportación de edición |
| Validación intermedia poco definida | Hay edición, revisión de referencias, versiones y estados intermedios; faltan reglas formales de aprobación |

No debe borrarse la descripción comercial previa: documenta otro alcance. Para conocer la implementación aquí mostrada, este vídeo aporta evidencia más concreta, especialmente sobre interfaz, continuidad, preparación de prompts e integración externa.

## 13. Aspectos no demostrados y preguntas para completar la referencia

1. ¿Dónde está el código de esta implementación y qué stack utiliza? ¿Qué relación tiene con Captur41?
2. ¿Cómo se almacenan guion, fichas, looks, imágenes base, prompts y versiones? ¿Qué copias y recuperación existen?
3. ¿Qué significan exactamente todos los contadores y sus ámbitos: 237, 241, 277; 69 frente a 40 en vídeo?
4. ¿Cómo se crean, ordenan y heredan las referencias de extras/BIS? ¿Cómo se distinguen tomas alternativas y versiones?
5. ¿Qué cambios invalidan prompts o resultados posteriores? Se avisan rasgos e imágenes antiguas, pero no se acredita una invalidación completa del grafo.
6. ¿Cómo se resuelven diferencias entre la edición local y la realizada en Magnific? ¿Se conservan conflictos e historial de cambios?
7. ¿Qué se considera «verificado», «válido» y «aprobado», y quién puede cambiarlo?
8. ¿Qué hace exactamente «Usar fotograma de salida» y cómo se encadena con el siguiente plano?
9. ¿Qué modelos de imagen se usan realmente en cada plano, qué alternativas existen y cómo se registran versión, semilla, parámetros y costes?
10. ¿Hay persistencia y bloqueo al cambiar de anfitrión, y cómo se evitan dos escrituras incompatibles?
11. ¿Qué material se entrega a montaje, con qué nombres, estructura y formatos? ¿Existe exportación de timeline?
12. ¿Dónde se realizan voz, música, SFX, mezcla, color, VFX, QC y masterización? No se muestran en la demo.
13. ¿Cómo se comparte continuidad entre capítulos o clientes? El selector de proyecto y la biblioteca del capítulo no prueban una biblioteca global.

## 14. Índice de consulta del vídeo

| Tiempo aproximado del archivo | Contenido |
|---|---|
| 00:00–01:15 | Ingesta, materiales, lectura del guion y controles |
| 01:15–01:55 | Sinopsis, etiquetas, desglose y referencias por plano |
| 01:55–03:20 | Dirección artística, material real, guía, fichas y looks |
| 03:20–04:00 | Parrilla de imágenes, Magnific y contadores |
| 04:00–05:20 | Plano P_013: prompt, dirección, verificación y contexto |
| 05:20–05:55 | Proyecto y lienzo de imágenes en Magnific |
| 05:55–07:25 | Revisión de imágenes, importación y sincronización |
| 07:25–08:00 | Fase de vídeo, estado y flujos |
| 08:00–08:50 | Prompt de vídeo, supuestos, avisos y cámara |
| 08:50–09:20 | Flujo de vídeo en Magnific y clips |
| 09:20–09:55 | Vuelta a la herramienta y planos BIS |
| 09:55–10:50 | Biblioteca, mapa de nodos y relaciones |
| 10:50–11:01 | Fichas de referencia y línea temporal de apariciones |

## 15. Material de referencia conservado

Las capturas enlazadas se guardan en [`docs/referencias/cinetic-workflow-2026-11-20/`](referencias/cinetic-workflow-2026-11-20/). Son fotogramas del archivo fuente y permiten comprobar campos, textos y contadores. El vídeo original permanece en Descargas y no se duplica en el proyecto. Este documento es una descripción funcional de una demostración, no una auditoría del código ni una validación de la calidad broadcast de sus resultados.

También se conserva una [galería de diez pantallas principales en PNG, a resolución original](referencias/cinetic-workflow-2026-11-20/README.md), con sus tiempos de extracción.

## 16. Anexo — Transcripción automática de la narración

Transcripción local del audio completo mediante Whisper small, en español. Conserva errores de reconocimiento, nombres propios imprecisos, repeticiones y expresiones orales; **no es una transcripción literal revisada palabra por palabra**. Para los nombres de controles y los datos técnicos se debe priorizar la descripción contrastada con pantalla de los apartados anteriores. Las marcas corresponden al archivo entregado. Se conserva para que también sean recuperables los matices de la explicación verbal.

**[00:00–00:11]** Hola Carlos Otec, soy tu asistente digital. No, es broma, es broma. Vale, empezamos con esta

**[00:11–00:16]** herramienta de postproducción. Lo primero de todo, tenemos un guión. Ya un guión que nos ha pasado

**[00:16–00:25]** cliente, le damos a esta primera fase que es la ingesta que hace esta primera fase. Pues adjuntamos

**[00:25–00:32]** el guión, lo analiza, hace una lectura, saca la sinopsis, saca un desglose de las secuencias,

**[00:32–00:38]** saca el desglose de las localizaciones y de los personajes y aquellos elementos importantes

**[00:38–00:46]** que tiene este guión y lo clasifica todo. En este caso en concreto tenemos un guión con unas

**[00:46–00:51]** imágenes ya incrustadas que son unas imágenes de referencia que nos pasa el realizador ya

**[00:51–00:57]** incrustadas en el guión, pero aparte nos pasan en una carpeta todas esas imágenes, vale, por separado

**[00:57–01:04]** con a buena calidad. ¿Qué hacemos nosotros en esta referencia del realizador? Lo que hacemos es

**[01:04–01:10]** cojear que cada una de las imágenes corresponde la del guión con la referencia que tenemos en esa

**[01:10–01:17]** carpeta y que todo está correcto. También lo que genera esta primera fase es lo que habíamos

**[01:17–01:23]** comentado antes, no, te hace una breve historia del guión. En este caso sería, por ejemplo,

**[01:23–01:28]** pues clasifica las víctimas, los culpables, las líneas de investigación. Entonces genera una

**[01:28–01:36]** serie de etiquetas que es la base de toda la herramienta. Entonces ya genera las etiquetas

**[01:36–01:43]** de los personajes, en este caso de las localizaciones, del atrecho, de los elementos

**[01:43–01:47]** importantes de los personajes. Por ejemplo, pues tenemos aquí el personaje principal que es Daniel

**[01:47–01:54]** Sancho y ya nos genera lo que es un etiquetado en cada una de las escenas que sale o que se

**[01:54–02:00]** nombra en el guión. Una vez tengamos la fase 1, pasamos a la fase 2, que es la fase 2 es el

**[02:00–02:13]** model sheet. El model sheet básicamente es una biblioteca donde nosotros introducimos todo el material

**[02:13–02:23]** real que tenemos, en este caso es de true crime, todo el material real para que la inteligencia

**[02:23–02:29]** artificial pueda aprender de cada uno, por ejemplo, de los personajes, de cada uno, bueno,

**[02:29–02:35]** de los del atrecho, de las localizaciones, de los elementos importantes que salen en el seguíon y

**[02:35–02:44]** lo que es es una gran biblioteca que ya tiene previamente en la fase 1 y ahora se ha etiquetado,

**[02:44–02:55]** entonces ya puede la inteligencia artificial navegar y saber cuando nosotros le hablamos de

**[02:55–03:06]** dicho personaje, por ejemplo, en este caso Daniel Sancho o de la hermana de la víctima. La fase 3

**[03:06–03:12]** aquí ya empezamos a lo que es a generar los prompts y a generar las imágenes. ¿Cómo trabaja

**[03:12–03:21]** esta fase 3? Esta fase 3 que nos ha hecho. Tenemos en este caso todas las secuencias que

**[03:21–03:29]** tenemos en este guión, ya detectado que tenemos todas estas secuencias. Entonces, ya lo que nos

**[03:29–03:35]** introduce aquí es, por ejemplo, en esta pestaña tenemos la imagen de referencia que nos ha puesto

**[03:35–03:40]** el realizador. Tenemos el model sheet, que es el model sheet. En la fase 2 ya le hemos puesto

**[03:40–03:46]** toda la biblioteca, toda la información, por ejemplo, en este caso serían los policías,

**[03:46–03:55]** como vestidos los policías, el uniforme, los escudos, el cinturón, etcétera. Entonces,

**[03:55–04:04]** a partir de aquí nosotros podemos generar los prompts, podemos darle pequeñas indicaciones

**[04:06–04:13]** y en este caso, porque ya está generado el prompt, pero le diríamos aplicar y ya

**[04:13–04:22]** automáticamente nos genera este prompt de imagen. ¿Cómo nos genera un prompt automáticamente?

**[04:22–04:33]** Este prompt viene de un skill que hemos entrenado, por ejemplo, en este caso sería en el formato

**[04:33–04:45]** cinematográfico, incluso documental, con ópticas específicas, por ejemplo, de Alex Harry y que nos lo haga

**[04:45–04:55]** en logarítmico, que es el color gris para luego, para verlo pasar a color y puede hacer un etalagana

**[04:55–05:02]** correcto para toda la pieza. O sea, este prompt viene generado a través de una skill que hemos

**[05:02–05:10]** entrenado específicamente para esta herramienta y para este proyecto en concreto. ¿Qué hacemos aquí?

**[05:10–05:18]** Una vez ya generamos este prompt, podemos ir a actualizar a lo que es la carpeta del Magnific,

**[05:18–05:35]** que en este caso sería, iríamos en este caso a la fase 2, perdón, fase 3, y me genera cada uno

**[05:35–05:44]** de los prompts con la imagen correspondiente, cada uno de los prompts con la imagen correspondiente.

**[05:44–05:49]** Aquí, bueno, tenemos un ojito para saber la imagen referencia y la imagen que hemos creado

**[05:49–06:01]** nosotros, con los uniformes reales, etcétera. Vale, esto lo podemos hacer de una de varias formas,

**[06:01–06:08]** podemos hacer uno a uno, todos estos prompts los podemos generar o bien los podemos generar en masa,

**[06:08–06:15]** podemos generar todos los prompts de una, dijéramos en total sería en 277, los podríamos hacer

**[06:16–06:25]** automáticamente o de forma individual. Todo esto también lo podemos hacer, podemos crear todos los

**[06:25–06:34]** proyectos de todas las secuencias, en este caso sería en el Magnific de forma automática, de todos los

**[06:34–06:43]** proyectos o bien lo podemos hacer de forma individual. Una vez tenemos esto, estas fotos

**[06:43–06:52]** generadas, lo que realizamos es la importación. Esta importación la guarda dentro de una carpeta

**[06:54–07:02]** con su nomenclatura, en este caso sería pues el plano número 13 de la secuencia 3. Aquí está y

**[07:02–07:11]** tenemos los looks, tenemos las etiquetas que nos ha generado. Vale, una vez importamos

**[07:11–07:19]** esta imagen, ya podemos pasar a la siguiente fase, que las siguientes fases son los prompts de vídeo.

**[07:20–07:29]** Vale, una vez tengamos todos los prompts generados de imagen, he puesto el ejemplo por ejemplo del plano

**[07:29–07:38]** 13, ya pasamos a lo que es la fase 4, la fase 4 ya es el vídeo, se trabaja muy similar a la fase

**[07:38–07:48]** 3, pero con vídeo. Cuando en la fase 3 hemos cogido y hemos descargado esa foto, lo que hace esa foto es

**[07:48–07:58]** vincularla para generar en la fase 4 para poder generar el vídeo. Para poder generar un vídeo

**[07:58–08:05]** realmente es exactamente lo mismo, podemos entrar aquí, podemos indicarle el prompt que queramos

**[08:05–08:11]** que por ejemplo aquí en dirigito estena, en este caso sería los policías avanzan por el

**[08:11–08:17]** verterio, la policía de la derecha se detiene y mira hacia su alrededor, entonces esto lo crea

**[08:17–08:22]** automáticamente, que hemos añadido también en estos prompts los movimientos de cámara,

**[08:22–08:28]** podemos tener aquí los movimientos de cámara que nosotros queramos y tenemos un claro

**[08:28–08:35]** ejemplo, un preview aquí, podemos poner el zoom más lento, más rápido, lo que queramos,

**[08:35–08:43]** la óptica, etcétera, una vez tengamos todo esto le damos a aplicar todo y ya nos genera el prompt

**[08:43–08:47]** automático. Una vez nos genera el prompt automático le damos a actualizar en magnific,

**[08:47–09:03]** entonces el magnific ya nos ha creado el prompt que sería este. Anteriormente en la fase 3 ya

**[09:03–09:08]** habíamos descargado la foto, con lo cual ya la revincula aquí también y ya tenemos el prompt,

**[09:09–09:22]** le damos a generar y ya nos genera el vídeo, que es este en concreto. Aquí tenemos un preview,

**[09:22–09:31]** este sería la foto de referencia y este es el vídeo. Podemos crear incluso planos alternativos,

**[09:31–09:40]** como este, en esta herramienta hemos generado planos alternativos a la misma secuencia.

**[09:41–09:48]** Podemos importar todos en masa o importar cada uno individual y aquí lo que tenemos es una

**[09:48–09:57]** biblioteca. Esta biblioteca es un mapa de nodos, el mapa de nodos al final lo que haces es como

**[09:57–10:06]** relacionarte cada cosa en cada una de las secuencias, pues por ejemplo aquí lo que podemos hacer,

**[10:06–10:16]** abrimos este y vemos que este es Daniel Sancho. Si le damos a Daniel Sancho ya nos dice en qué

**[10:16–10:25]** escenas sale, aparece y está relacionado. Claro, en este caso como él es el asesino está prácticamente

**[10:25–10:34]** en todas las escenas, pero así podríamos utilizarlo para cualquier cosa, incluso la tienda alquiler,

**[10:34–10:42]** en localizaciones, la moto alquiler, para cualquiera de las cosas. Incluso hace una línea

**[10:42–10:55]** temporal donde vemos quién es, aquí por ejemplo las villas, las secuencias en las que aparece la

**[10:55–11:01]** villa, la localización y en principio esto sería todo.

