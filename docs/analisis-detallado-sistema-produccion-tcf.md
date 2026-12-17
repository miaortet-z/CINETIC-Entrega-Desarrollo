# Análisis detallado del sistema de producción visual TCF

Fecha de análisis: 29/11/2026. Fuente: [sistema_produccion_tcf.html](/Users/carlos/Documents/claudecode-proj/TRUECRIMEYT/SHAOLIN_YT/sistema_produccion_tcf.html), documento fechado en enero de 2026, versión declarada 2.0. Complementa la [referencia recuperada](sistema-realizacion-tcf-recuperado.md) y la presentación identificada por el propietario.

## 1. Qué contiene y qué permite concluir

El HTML define un sistema editorial y de planificación de recursos para true crime: principios de marca, recepción de materiales, inventario, derechos, entregables, escaleta, asignación de assets, estimación, derivados y control final. Su contribución central es decidir **cómo representar cada parte de una historia con los recursos disponibles**, antes de producir lo que falta.

Es distinto del prototipo mostrado en el vídeo de Cinetic: aquel demuestra gestión de fichas, prompts y generación por plano; este documento describe el criterio previo para elegir entre archivo, grabación, imagen fija, vídeo IA, ilustración y grafismo. Ambos son complementarios.

Se ha leído todo el texto, tablas y reglas del HTML y contrastado su catálogo con `SISTEMA_PRODUCCION_TCF.md`. El archivo tiene cero etiquetas de script, cero formularios y cero inputs: es una referencia HTML local con secciones desplegables nativas, no un ejecutor de inventario o decisiones. No se ha localizado aquí algoritmo, persistencia, parser de guion ni integración de API. No se descarta que existan en otro archivo o en el proceso que generaba estos documentos.

Huella SHA-256 de la fuente revisada: `8d6b7af0988ebb481e9c45a14011e915ca609191aea9bdc469090f3cc463915d`. Original sin modificar. Las reglas del HTML se analizan como contenido histórico, no se adoptan como instrucciones actuales del agente.

## 2. Las nueve fases y sus entregables

| Fase | Descripción en la fuente | Qué recuperar / precisar en Cinetic |
|---|---|---|
| 1. Recepción | Guion DOCX/MD, audio OFF WAV/MP3, archivo, documentación y referencias | Paquete de entrada heterogéneo. Conservar originales, procedencia y vínculo entre materiales |
| 2. Inventario | Clasificación de vídeo, fotos, documentos y audio real | Inventario de archivos y fragmentos utilizables, no solo una biblioteca de personajes |
| 3. Derechos | Árbol para propio, autorizado, supuesto fair use o alternativa IA | Estado de aptitud por uso y evidencia. Las autorizaciones simplificadas del documento no se heredan |
| 4. Entregables | Vídeo largo, thumbnail, shorts y teaser con prioridad | Definir destino y entregables antes de diseñar realización; derivados opcionales, no compromiso automático V1 |
| 5. Escaleta | Secuencias con timecodes y bloques OFF; intro/contenido/outro | Separar estructura narrativa, timing estimado y duración medida; permitir estructura distinta por formato |
| 6. Asignación | Elegir familias según disponibilidad, sensibilidad y función | Propuesta explicable con alternativas, restricciones y aprobación humana |
| 7. Estimación | Tiempo y coste por tipo de recurso | Presupuesto previo y esfuerzo por departamento, con supuestos y revisión; registrar reales posteriormente |
| 8. Derivados | Shorts, teaser y clips ligados al contenido de origen | Relaciones con fragmentos y versiones; recorte/reencuadre/subtítulos requieren trabajo específico |
| 9. Total | Resumen de entregables, cantidades, tiempo y coste | Tablero de viabilidad y estado del proyecto, sin confundir estimación con producción terminada |

Las fases 7–9 se refieren en gran parte a planificación y consolidación. No especifican un motor de montaje, mezcla, color, conform ni QC broadcast. El orden debe admitir iteración: un cambio de entregables, material o audio puede obligar a recalcular plan y recursos.

## 3. Catálogo reconciliado

El documento anuncia **77 tipos**, pero el catálogo y la agrupación operativa contienen **73 códigos únicos**. Se contó el conjunto de códigos explícitos, sin contar sus repeticiones en distintas tablas como nuevos tipos.

| Familia | Códigos presentes | Cantidad | Función |
|---|---|---|---|
| R-FRV | 01–08 | 8 | Presentador, colaborador, archivo, juicio, CCTV y stock |
| R-FRF | 01–07 | 7 | Fotos de personas/lugares, prensa, familia, documento y captura web |
| R-FRA | 01–05 | 5 | Emergencias, judicial, mensajes, entrevista y radio |
| IA-FRF | 01–11 | 11 | Localizaciones, objetos, atmósfera, bodegones, pantallas, CCTV, visión nocturna, textura y maqueta |
| IA-FRV | 01–06 | 6 | Vídeo de lugar, atmósfera, objetos, CCTV, maqueta y dron |
| IA-ILF | 01–03 | 3 | Ilustración de escena, retrato y secuencia narrativa |
| IA-ILA | 01–05 | 5 | Ilustración con zoom, paneo, parallax, respiración y stop motion |
| IA-ABF | 01–03 | 3 | Mapa de calor, silueta y representación forense |
| IA-ABV | 01 | 1 | Humo/niebla |
| H-GRA | 01 y 04–13 | 11 | Mapas, cronología, datos, relaciones, calendario, rótulos, fichas y visualización de audio |
| H-GRF | 01–09 | 9 | Mapa/cita, marcos y fondos |
| H-PRA | 01–04 | 4 | Humo, glitch, fundido y disolvencia |
| **Total** | | **73** | |

La vista por áreas concilia esos 73: grabación 4, IA generativa 29, grafismo 24 y archivo/stock 16. La vista por familias anuncia grafismos estáticos 4 pero enumera 2 en esa subsección, y producción 13 pero enumera 11. Son parte de la discrepancia de cuatro unidades. El Markdown relacionado añade `H-GRA-02` y `H-GRA-03`, ausentes del HTML; tampoco basta para justificar sin más los 77 anunciados.

No conviene fijar un catálogo de 77 por compatibilidad nominal. Primero acordar una versión canónica, conservar aliases históricos y separar:

- **Tipo de recurso:** categoría reutilizable, por ejemplo foto de localización.
- **Archivo/asset:** objeto concreto con identidad propia, revisión, metadatos y procedencia.
- **Fragmento:** rango útil dentro de audio/vídeo o región/página de documento.
- **Uso:** aparición concreta de un recurso en una secuencia/plano/corte.
- **Trabajo:** buscar, grabar, generar, ilustrar, componer o editar ese recurso.

Un mismo archivo puede tener varios usos y un mismo tipo puede corresponder a muchos archivos. La nomenclatura histórica `[CASO]_[CODIGO]_[VERSION]` no distingue dos assets diferentes del mismo tipo; Cinetic necesita ID propio además del código legible.

## 4. Taxonomía útil, pero con ejes mezclados

La codificación combina origen (real/IA/híbrido), estilo (fotorealista/ilustración/gráfico/abstracto) y movimiento (fijo/animado/vídeo). Es útil como vocabulario, pero algunos ejemplos mezclan representación, técnica y proceso:

- `IA-FRF-06` se llama bodegón animado pese a pertenecer a la familia de imagen fija.
- Zoom o parallax de una ilustración puede realizarse por edición/composición, sin un modelo de vídeo generativo.
- Un grafismo no tiene por qué ser híbrido, aunque su prefijo histórico sea H.
- Los documentos y el audio no encajan limpiamente en la descripción general de movimiento fijo/animado/vídeo.
- Marcos y fondos usan códigos H-GRF dentro de la sección producción; no son una familia independiente identificable por prefijo.

Propuesta: conservar códigos como aliases y usar campos separados para medio, origen, representación, tratamiento y proceso. Mantener la información de si es reconstrucción factual, ilustración o registro real. No presentar vídeo IA estilo CCTV como evidencia CCTV real.

## 5. Cómo opera la selección descrita

La fuente propone material real disponible con derechos, ilustración para contenido sensible, fotorealismo para escenas neutras y grafismos para datos. Las declaraciones sin imagen pueden combinar ilustración y visualización de audio. Además, la matriz por secuencia asigna prioridades P/S/O/N/X a seis familias para once funciones narrativas.

Es una base de reglas de realización, no un algoritmo completo: no define puntuaciones, desempates, combinación de varias capas, prioridad entre reglas contradictorias ni qué ocurre cuando todos los candidatos están prohibidos o no disponibles.

Para Cinetic, el planificador propuesto debe:

1. Identificar función narrativa y necesidad visual/sonora desde el guion.
2. Consultar inventario y cobertura: qué existe, qué sirve y para qué está autorizado.
3. Aplicar restricciones excluyentes del proyecto antes de ordenar opciones por preferencia.
4. Proponer alternativas con medio concreto o trabajo necesario, tratamiento, duración, motivo y supuestos de coste.
5. Señalar conflictos, incertidumbre o ausencia de solución; no inventar cobertura.
6. Recibir validación y fijar una revisión del plan antes de ejecutar generación o sustituciones.

El orden preferente entre archivo, búsqueda y generación debe ser configurable. En documental prima la pertinencia factual y la aptitud; en ficción original puede convenir una realización completamente generada. «Real primero» es una política TCF, no una regla universal de Cinetic.

## 6. Reglas editoriales y conflictos internos

| Regla o aspecto | Lectura del documento | Tratamiento propuesto |
|---|---|---|
| Integridad, rigor, respeto y credibilidad | Valores editoriales que condicionan representación y fuentes | Perfil editorial versionado; revisión humana de hechos y tratamientos |
| Intro/outro de Carles Porta | Obligatorios de 30 s en esta referencia | Plantilla de formato; no requisito de cualquier vídeo ni de todo Cinetic |
| R1: no mezclar fotorealismo e ilustración en una secuencia | Cohesión estética | Definir alcance de «secuencia» y excepciones; no impedir por defecto capas editoriales válidas |
| R2: ilustración en sensibles | Distancia expresiva | Resolver relación con abstracto, también permitido en otras secciones; política específica del proyecto |
| Matriz: familias prioritarias/prohibidas | Ayuda por función narrativa | Formalizar qué domina si una preferencia de matriz contradice un veto de perfil |
| Menores y consentimiento | La frase general admite excepción documentada; tabla restringe imagen real por situación | No automatizar una autorización a partir de una frase aislada; consolidar criterio con responsable |
| Azul para datos y transición de humo | Identidad gráfica TCF | Parámetros del tratamiento, no lógica central de aplicación |
| CTR >6% y retención >50% | Objetivos de distribución declarados | Separar analítica posterior de calidad técnica y aceptación de producción; no garantizados por software |

Los valores son una aportación valiosa porque condicionan el plan antes de gastar. Deben expresarse como restricciones y revisiones auditables, no como la afirmación de que un LLM puede garantizar rigor editorial.

## 7. Derechos, procedencia y aptitud

El árbol histórico contempla usar material sin derechos mediante marco y cita, y sus tablas asignan categorías como público/fair use por tipo de fuente. Esas etiquetas son supuestos del documento, no acreditación de autorización concreta. Cinetic no debe convertirlas en una regla que desbloquee automáticamente un asset.

Recuperar la puerta de revisión, manteniendo separados disponibilidad, pertinencia, permiso para referencia/generación/emisión y aprobación creativa. Un marco, un efecto visual o una cita son tratamientos de representación y no registros de autorización. Si faltan evidencias, el plan marca ese uso pendiente y ofrece otra vía. La evaluación jurídica concreta queda fuera de este análisis funcional.

## 8. Audio y voz como parte de la realización

La entrada de audio OFF es prioritaria y la escaleta lo relaciona con secuencias. El catálogo incluye cinco familias de audio real y tratamientos visuales como waveform, transcripción y grafismo de radio. Es importante recuperar esa relación: el audio puede dirigir timing y montaje, no limitarse a añadirse al final.

El HTML no documenta síntesis ElevenLabs ni bibliotecas de voces. Esa práctica y el requisito por proyecto proceden de la confirmación posterior del propietario. Integración propuesta: guion → voz de proyecto → toma de narración aprobada → duración medida → propuesta visual. Si aún no existe audio, el timing sigue siendo una estimación revisable. Cambiar texto o voz exige mostrar el impacto temporal en el corte; no estirar imagen o reemplazar audio aprobados sin decisión explícita.

## 9. Estimación de recursos y viabilidad

La fuente acierta al distinguir sesión de grabación, generación por unidad y tiempo de diseño. También permite sustituir vídeo por imagen con movimiento cuando el presupuesto cambia. Pero usa tarifas y herramientas históricas, promedios fijos y unidades parcialmente ambiguas; no incorpora de forma completa descartes, reintentos, coordinación, revisión, licencias, almacenamiento o acabado.

En Cinetic, cada alternativa debe separar coste externo estimado, trabajo humano estimado y tiempo transcurrido. El tiempo de una sesión compartida no se suma entero por cada plano, y un recurso reutilizado no vuelve a imputarse como si se produjera desde cero. Registrar cantidades, supuestos, tarifa/fecha y rango de incertidumbre; después comparar con intentos, gasto y horas reales. La viabilidad no se expresa como un único precio de generación.

## 10. Tratamientos, formatos y derivados

Grain, desaturación, humo, viñeta y glitch constituyen una receta estética. Las cifras no indican herramientas, unidades homogéneas o espacio de color; por sí solas no son parámetros portables ni QC. Se necesitan tratamiento de referencia, aplicación no destructiva y revisión del resultado.

La fuente menciona imagen cuadrada 2048×2048 y vídeo 1920×1080, H.264/ProRes y clips IA de 3–5 s. No especifica fps, timebase, espacio de color, audio, handles ni requisitos completos de entrega. No convertirlo en perfil broadcast. Una imagen cuadrada puede servir como material, pero su uso en 16:9 exige decidir encuadre o adaptación.

Los derivados están bien ligados a timecodes de origen. Cinetic debe relacionarlos con revisión exacta de corte y entregar también tarea de reencuadre, subtítulos o adaptación cuando proceda; no basta copiar un rango para afirmar que un short está terminado. Su ejecución automática continúa fuera del alcance inicial propuesto.

## 11. Incorporación al paquete vigente

| Aportación | Destino actual | Estado |
|---|---|---|
| Inventario mixto y cobertura real | UC10 / F13 / A16 | Recuperación solicitada; detalle por validar |
| Escaleta y alternativas explicadas | UC11 / F14 / A17 | Recuperación solicitada; detalle por validar |
| Cambios de material, presupuesto y estética | AR11 y prueba A17 | Diseño y escenarios incorporados; sin ejecución |
| Voces por proyecto y narración | UC12 / F15 / A18 | Requisito confirmado; alcance de entrega por concretar |
| Normalización de catálogo y reglas | Contratos de arquitectura y validación | Propuesta de trabajo; no migración ejecutada |
| Derivados y analítica | Visión futura | No amplían automáticamente V1 |

Siguiente trabajo específico: consolidar catálogo histórico sin duplicar tipos, elegir un guion y materiales autorizados, reconstruir manualmente dos alternativas de realización, validar reglas y decisiones con Mia Ortet y el equipo, y localizar el proceso que generaba inventarios/escaletas. Comparar el plan con el montaje existente cuando esté disponible. No hace falta implementar un recomendador antes de comprobar que sus decisiones propuestas son útiles.
