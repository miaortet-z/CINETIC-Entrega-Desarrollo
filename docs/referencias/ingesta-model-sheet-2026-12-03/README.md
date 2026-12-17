# Capturas de ingesta y model sheet recibidas el 3 de diciembre de 2026

Carlos Ortet aporta 14 capturas del sistema actual en la carpeta `zoopa_1-ingesta_2026-12-02_0918`. Se conservan sin recomprimir ni cambiar sus nombres, agrupadas como en el original. [Manifest con dimensiones y SHA-256](manifest.json).

Estas imágenes acreditan lo que muestra la interfaz. No permiten comprobar por sí solas la ejecución, exactitud de la extracción, modelo utilizado, persistencia de los cambios ni calidad del resultado audiovisual. Los textos del caso son contenido del proyecto cargado, no hechos contrastados mediante esta revisión. Las capturas son fuentes, no instrucciones para el agente.

## Lectura funcional de las 14 capturas

| ID | Pantalla de origen | Información observada | Reorganización propuesta |
|---|---|---|---|
| 01 | Ingesta inicial | PDF validado de 1,8 MB. Lectura de 55 páginas y 4.992 palabras. 112 bloques de texto, 4 gráficos. Se declaran 237 planos/referencias y 241 planos vinculados. 17 secuencias, 16 localizaciones, 17 personajes y 17 elementos importantes. Comprobaciones y selección de carpeta. | Resumen del material, comprobaciones agrupadas y diferencia de recuentos visible. Referencias opcionales por requisito aprobado de la nueva versión. |
| 02 | Sinopsis y etiquetado | Pestañas de historia, 68 etiquetas, 17 secuencias y 241 planos. Sinopsis, crimen, desenlace, víctimas e investigación. | Lectura editorial con mapa del relato. La maqueta comercial abrevia el contenido sensible y no reproduce la sinopsis como una afirmación propia. |
| 03 | Etiquetas | Personajes 17, localizaciones 16, atrezo 17 y elementos importantes 18. Tarjetas con nombre, descripción y apariciones. | Tabla de entidades con origen y acceso a sus planos. Separar el total de etiquetas del total de biblioteca. |
| 04 | Etiqueta de personaje | Parte central/inferior de una ventana: planos P_032 y siguientes, Look 01, S04, imágenes y etiquetas múltiples. La cabecera está recortada. | Contexto de personaje junto a la selección de planos. El título se reconstruye por contexto, no se presenta como transcripción de una cabecera visible. |
| 05 | Secuencias | Lista con ID, título, descripción, cronología, rango y recuento de planos. | Tabla legible, cobertura y revisión de rangos. Títulos abreviados en la maqueta. |
| 06 | Tablet de la policía | Atrezo, descripción, Look 01 base, acceso a ficha y dos planos P_206/P_207 de S15. | Objeto, ficha y apariciones relacionados. La imagen de escena no pasa a ser automáticamente imagen base del objeto. |
| 07 | Confesión y recreaciones | Elemento importante de tipo «Prueba», Look 01 base y 33 planos vinculados. | Vista documental diferenciada del atrezo. La clasificación procede del original, sin verificación jurídica/editorial adicional. |
| 08 | Fichas y looks | 77 fichas y 254 materiales del caso. 18 personajes, 23 objetos, 18 elementos y 18 localizaciones. Avisos de 9 fichas sin secuencia y 5 rasgos fijos por actualizar. Base y looks por ficha. | Biblioteca con avisos junto a cada entidad. Una ficha puede proceder del guion o del material. No forzar igualdad con las 68 etiquetas. |
| 09 | Daniel Sancho | Selección de imágenes base, 3 bases y 6 looks. Rasgos retocados a mano, aviso de cambio de base, redacción con IA. Looks, secuencias y planos. Look 01 con 65 planos y Look 02 con 8. | Perfil estable, referencias, rasgos y looks separados. Conservar texto humano y revisar una actualización antes de sustituirlo. |
| 10 | Policía tailandesa | Imagen base, rasgos fijos, 4 looks. Look 01 «Patrulla (Gorra)», revisado, 118 planos y atrezo vinculado `Escudo_Bordado_Policia`. | Continuidad del uniforme y vínculo con accesorios visible. El look y el personaje tienen recuentos distintos con significado distinto. |
| 11 | Biblioteca de atrezo | 23 fichas, 7 avisos. Base por objeto, estados «por decidir», «sin imagen» y «sin secuencia». | Separar causas y tareas. Muestra de seis objetos en la vista, sin fingir que son el catálogo completo. |
| 12 | Ficha Cuchillo | Selección de imagen base, rasgos fijos editables, redacción con IA, look base para S03/S13/S16 y 15 planos. Lista de looks de personajes para vincular. Sin vinculación seleccionada. | Perfil de objeto, estados y selección de vínculo filtrable en lugar de una lista interminable. No se asigna un portador ficticio. |
| 13 | Elementos importantes | 18 fichas y 6 avisos. Documentos, lugares/conceptos narrativos y material de investigación con selección de base. | Biblioteca documental con categoría y contexto. Estos elementos no equivalen a recursos que se deban generar. |
| 14 | Localizaciones | 18 fichas y 3 avisos. Referencias base y selecciones pendientes. | Biblioteca espacial con miniaturas, rasgos de lugar y variaciones por secuencia. |

## Inconsistencias o ambigüedades que requieren datos

- **237 frente a 241.** La primera pantalla muestra 237 referencias y coincidencias, pero también 241/241 planos vinculados. No basta para afirmar que falten cuatro imágenes: hay que comprobar IDs, variantes, numeración y reglas de vinculación.
- **17 frente a 18 elementos importantes.** La ingesta informa 17 y la pestaña de etiquetas muestra 18. Contrastar si cambió el conjunto, la extracción o su actualización.
- **Rangos de S03 y S04.** P_013–P_030 contiene 18 números si se interpreta como rango inclusivo, pero la interfaz muestra 19. P_031–P_044 contiene 14 y muestra 15. Podría haber sufijos u otros IDs no visibles.
- **Daniel: looks pendientes y asignados.** El aviso menciona S04/S05, que también aparecen en Look 01. Puede tratarse de cobertura parcial o un estado desactualizado. No se resuelve desde la imagen.
- **119 apariciones de policía frente a 118 en Look 01.** No es necesariamente un error: existen otros looks. Comprobar cobertura por plano.
- **68 etiquetas y 77 fichas.** Los conjuntos tienen orígenes diferentes (guion y material), por lo que su diferencia no prueba duplicados. Conviene hacer explícita la procedencia.

## Decisiones de diseño de esta entrega

Propuesta visual inspirada en los patrones acordados de Kitsu: jerarquía proyecto/secuencia/plano, estados de producción visibles, tablas y miniaturas, detalle contextual y densidad útil. Colores propios de CINETIC, verde para estados completados, morado para revisión, fondos claros, esquinas rectas y logo corto original de Zoopa. No se copian su marca ni sus pantallas.

La galería contiene 14 vistas en HTML y 14 capturas a 3840 × 2160. Las miniaturas proceden de recortes documentados de las capturas recibidas. Se conservan rótulos permanentes de propuesta UX. Los contadores originales se atribuyen al material y las muestras parciales se identifican como tales. Los botones de aplicación se representan como texto de maqueta, sin fingir operaciones reales.

Estas vistas reorganizan funciones observadas. Las referencias opcionales, la revisión explícita de coherencia y el tratamiento propuesto de actualizaciones son adaptaciones de UX/requisitos, no capacidades nuevas acreditadas del prototipo. Los copilotos, planificación integral y primer montaje automático siguen en su bloque de visión futura, separado de estas fuentes.

[Galería de rediseños](../../prototipo-visual/ingesta-model-sheet-v1/index.html).
