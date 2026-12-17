# Revisión independiente 3: diseño y herramientas de venta B2B

Fecha: 01/12/2026. Audiencia: productoras y medios. Diagnóstico y propuesta, sin modificar originales ni crear otro deck.

## Conclusión

La marca y la promesa tienen capacidad de atraer: la imagen de Barcelona aporta ambición cinematográfica, el verde conecta ambas piezas y el equipo humano conserva autoridad. El salto comercial consiste en mostrar **una decisión de producción mejorada por el software** y facilitar una conversación sobre una secuencia concreta.

Las prioridades visuales son: reducir la densidad del onepager, hacer comprensible la captura auténtica, convertir los copilotos en un ejemplo de utilidad y dar al CTA una vía de contacto. También hay dos problemas de jerarquía que corregir antes de circulación autónoma: imágenes ilustrativas sin identificar en la diapositiva 3 y montaje Premiere presentado como prestación presente en la 6.

El onepager debe abrir una conversación por email y sostenerse al reenviarlo. El deck debe hacer avanzar una reunión. Un mismo deck corregido puede servir para reunión y envío posterior, sin exigir dos presentaciones completas.

## Inspección y límites

Inspección visual con `view_image`:

- `output/pdf/CINETIC-AI-Zoopa-One-Pager-v3-preview.png`, página completa de 990 × 1400 px.
- `renders/slide-1.png`, `slide-2.png`, `slide-3.png`, `slide-4.png`, `slide-5.png`, `slide-6.png` y `slide-7.png` (copias de los renders finales de .deck-build/venta), todas a 1920 × 1080 px.
- `docs/presentacion/assets/barcelona-puerto-lluvia-original.png`, original de 2172 × 724 px.

Se leyeron el HTML `docs/presentacion/cinetic-ai-one-pager-v3.html`, el texto del PDF `output/pdf/CINETIC-AI-Zoopa-One-Pager-v3.pdf` y los textos, notas, tamaños y relaciones del PPTX `output/presentations/CINETIC-AI-Venta-Productoras-v3-final.pptx`. El PPTX tiene siete diapositivas y cero enlaces de clic. El HTML no ofrece enlace de contacto y la extracción del PDF no identifica enlaces. Su botón HTML sirve para imprimir.

Contexto: `AGENTS.md`, `docs/decisiones-y-trabajo-vigente.md`, `docs/respuestas-charly-2026-11-30.md` y `docs/presentacion/README.md`. La experiencia de uso en true crime pertenece al sistema de origen, según confirmación del propietario. El prototipo no crea automáticamente el proyecto ni el montaje de Premiere. Los copilotos por especialidad son un enfoque aprobado, con diseño y eficacia aún por validar.

No se abrió PowerPoint, no se proyectó ni se probó en un móvil físico o navegador. Las conclusiones visuales corresponden a los renders facilitados. Los riesgos móviles proceden del HTML. Kitsu se interpreta según la referencia pedida: claridad, fondo claro, blanco, verde y estados legibles. No implica copiar su dashboard.

**Gravedad:** P0, corregir antes de difusión autónoma por posible lectura materialmente errónea. P1, frena comprensión, lectura, credibilidad o contacto. P2, mejora de consistencia o acabado. Las preferencias editoriales se identifican como tales.

## Onepager: hallazgos y reparaciones

| Prioridad / sección | Evidencia observable | Reparación concreta |
|---|---|---|
| **P0 · Flujo inferior** | «Primer montaje editable / Proyecto Premiere creado» se lee como prestación presente. La aclaración de evolución está al pie, pequeña y alejada. | Último paso: **«Objetivo: primer montaje en Premiere»**. Apoyo: **«Proyecto editable para que tu montador depure el corte»**. Junto al flujo, en cuerpo normal: **«Nueva versión en desarrollo. Funciones y alcance de la prueba a acordar.»** |
| **P1 · CTA** | «Descubre con Zoopa…» carece de destinatario, enlace, URL o contacto operativo. | Titular **«Hablemos de una secuencia de tu próximo proyecto»**. Acción **«Valorar mi secuencia con Zoopa»**, enlazada al contacto comercial real. Añadir la dirección legible para impresión. No deducir un dominio o correo de CINETIC.AI. |
| **P1 · Densidad y tamaños** | PDF A4 de una página. Cuerpo de tarjetas de unos **7,3 pt**, especialidades/varios textos del flujo **6,7 pt**, nota de estado **5,3 pt** y crédito IA **4,7 pt**. Aproximaciones obtenidas de Poppler XML a su escala predeterminada de 1,5. | Recortar cada beneficio a una frase. Sustituir la lista de cuatro departamentos por un ejemplo breve de utilidad. Objetivo de maqueta: cuerpo **10–11 pt**, notas secundarias **8 pt** o más. Recuperar espacio mediante recorte editorial antes de reducir fuentes. |
| **P1 · Credibilidad** | «Creado… y probado en producciones…» puede atribuir a la nueva versión todo lo probado. La distinción está lejos. | **«CINETIC.AI nace del flujo de trabajo de Zoopa utilizado en producciones de true crime, incluidas series de Carles Porta. Esa experiencia guía el desarrollo de la nueva versión.»** Conservar la atribución y no añadir aval personal. |
| **P1 · Imagen** | El original es **3:1**. El contenedor ronda **3,54:1** y usa `cover` alineado arriba, recortando parte inferior. El archivo fuente sigue intacto. | Mostrar la imagen completa en caja **3:1**, sin estirarla ni recomprimirla. Llevar al margen **«Imagen IA ilustrativa. No es un resultado demostrado de Cinetic.»** con tamaño legible. Retirar el segundo eslogan superpuesto si hace falta espacio. |
| **P1 · Copilotos** | Definición y disciplinas explican quién interviene, pero no una decisión que mejora. | Copy compacto: **«Fotografía fija la luz y el lenguaje de cámara. Su copiloto los aplica a las propuestas y señala cambios de continuidad. El responsable revisa y decide.»** Rótulo **«Funcionamiento previsto»**. |
| **P1 · Móvil, riesgo sin prueba visual** | Por debajo de 650 px la imagen pasa a 250 px de altura con `cover`: una panorámica 3:1 queda dentro de una caja casi cuadrada. El flujo permite saltos con flechas independientes. | Mantener 3:1 en móvil y poner la frase fuera. Convertir el flujo en cuatro filas numeradas y retirar las flechas sueltas. Probar a 375 y 430 px: rostro/puerto, orden, scroll horizontal y CTA. |
| **P2 · Contraste secundario** | Pie `#8b9584` sobre `#f6f8f3`: aprox. **2,92:1**. Especialidades `#7d8976`: **3,44:1**. Las tarjetas principales tienen mejor contraste. | Usar gris oscuro de cuerpo para información necesaria. Reservar grises pálidos para decoración. Es un cálculo orientativo, no certificación de accesibilidad. |
| **P2 · Repetición, preferencia editorial** | «Haz posible…», «escena imposible…», «más película…» y «puede ir más lejos…» repiten ambición. «Película» domina una pieza también para medios. | Conservar el titular fuerte y concretar debajo: **«Software audiovisual de Zoopa para planificar y producir recursos con IA, archivo y rodaje, bajo el criterio de tu equipo.»** Una línea de formatos basta. |

### Composición propuesta del onepager

A4, misma identidad, con este orden:

1. Marca, titular actual con menos altura y una frase de definición del software.
2. Imagen original completa 3:1 y crédito fuera de la fotografía.
3. Un párrafo de experiencia de origen, separado de las capacidades previstas.
4. Tres beneficios compactos: **«Más opciones para escenas difíciles»**, **«Revisiones antes de producir en volumen»**, **«El criterio de tu equipo, plano a plano»**. Una frase por beneficio.
5. Un ejemplo de copiloto de tres líneas. La lista detallada de especialidades pasa al deck.
6. Cuatro pasos de trabajo, con entrega Premiere identificada como objetivo.
7. CTA concreto, contacto verificable y una línea de estado.

Pauta editorial: unas **260–320 palabras**, pendiente de probar maquetación. El PDF seguirá necesitando ampliación en un teléfono; el HTML adaptable puede acompañarlo cuando tenga una URL de entrega real. No se propone cambiar el documento a un dashboard.

## Deck actual: revisión por diapositiva

| Página | Hallazgo y gravedad | Reparación accionable |
|---|---|---|
| **1 · Haz posible la película que imaginas** | La apertura funciona y respeta la proporción 3:1 del original. **P1:** el estado de desarrollo se explica en notas. **P2:** crédito IA a 9,75 pt. | Mantener imagen y titular. Añadir una línea **«Nueva versión en desarrollo a partir del sistema de producción de Zoopa»**, aquí o muy visible en la siguiente. Crédito a **12–14 pt**, sobre un margen uniforme. Una portada clara acercaría más a Kitsu, pero mantenerla oscura es una preferencia válida de dirección de arte. |
| **2 · Nacido en la postproducción real** | **P1:** captura con reproductor, navegador, escritorio y Dock. Ocupa mucho, pero la aplicación resulta pequeña y no explica qué acredita. **P2:** título, subtítulo y «Experiencia de producción» reiteran origen profesional. | Recortar de forma no destructiva el marco ajeno a la aplicación. Ampliar una operación y añadir como máximo dos anotaciones: **«Material del caso inventariado»** y **«Fichas y looks para preparar los planos»**, solo donde la captura lo permita. Etiqueta cercana **«Sistema de origen»** a 14–16 pt. Conservar la captura completa como respaldo. Eliminar un bloque redundante de texto. |
| **3 · Más historias que pueden ver la luz** | **P0:** el render no identifica las dos imágenes como ilustrativas, aunque las notas sí. Tras la prueba real de la 2, pueden parecer resultados del sistema. **P1:** los mundos fantásticos no explican su integración en una producción. | Texto visible **«Imágenes IA ilustrativas de posibilidades creativas. No son resultados demostrados de Cinetic.»** Usar una ilustración existente y al lado un caso hipotético: recurso necesario, materiales disponibles y decisión a validar. No construir un antes/después ficticio. |
| **4 · Más película con los recursos disponibles** | Texto claro y cuerpo de 18,75 pt razonable en archivo. **P1:** tres principios en lista no muestran la elección que los conecta. **P2:** «El ahorro empieza…» parece conclusión medida. | Ejemplo central **«Escena nocturna en una localización difícil de rodar»**. Dos decisiones: **«Qué material podemos reutilizar»**, **«Qué recurso necesitamos producir»**. Cierre **«El equipo valida la cobertura y las imágenes clave antes de producir en volumen»**. Subtítulo **«La planificación define dónde dedicar el presupuesto»**. Rotular como ejemplo propuesto. |
| **5 · Copilotos creados con tu criterio** | **P1:** la matriz muestra amplitud, pero se puede confundir con asistentes genéricos. No muestra directriz/propuesta/revisión. El pie humano sí funciona. **P2:** vestuario morado sin diferencia semántica explicada. | Un ejemplo de fotografía ocupa 60–65 % del contenido y otras especialidades quedan en una línea. Mantener **«El profesional decide»**. Color por función acompañada de texto o mismo tono para todas las disciplinas. La sustitución de la matriz es recomendación editorial; no hay solapamientos visibles. |
| **6 · Una nueva capacidad para tu equipo** | **P0:** «Proyecto Premiere creado con un primer montaje editable» tiene gran tamaño y ninguna calificación local. **P1:** la entrada inicial está relegada a 13,5 pt en el pie. **P1:** dos columnas saltan de materiales a montaje sin mostrar la coordinación. | Cabecera **«Entrega prevista en Premiere»**. Apoyo **«Objetivo de la nueva versión: crear el proyecto y un primer montaje editable para que tu montador depure el corte»**. Cerca **«Función pendiente de validación técnica»**. Subir «Guion técnico con referencias opcionales» al inicio. Entre entrada y entrega, mostrar **«Plan de realización»** y **«Revisión del equipo»** como proceso editorial. |
| **7 · La siguiente prueba** | Elegir una secuencia propia es el mejor siguiente paso. **P1:** no hay contacto. **P1:** describe actividades sin concretar el resultado del primer contacto. **P2:** titular largo y columnas dejan poco espacio al cierre. | Título **«Una secuencia de tu proyecto»**. Frase **«Primera conversación: revisar la secuencia y acordar qué merece la pena probar»**. Comprimir pasos y dedicar la zona inferior al CTA exacto indicado abajo. No prometer entrega, fecha o precio aún no acordados. |

## Versión mejorada propuesta: siete diapositivas máximo

Pauta para una revisión futura, no un deck creado. Mantiene el original y las ilustraciones existentes, con una función distinta por recurso.

| N.º / propósito | Composición | Contenido principal |
|---|---|---|
| **1 · Ambición y categoría** | Barcelona completa 3:1, una sola vez. Marca/titular arriba. Crédito en margen. | **«Haz posible la película que imaginas»**. **«Software audiovisual de Zoopa para ampliar las opciones de producción con el criterio de tu equipo.»** Estado visible de desarrollo. |
| **2 · Decisión de producción** | Ilustración de ciencia ficción a la izquierda; caso hipotético a la derecha. | **«La decisión de producción, escena a escena»**. **«El guion pide una localización difícil de rodar. El equipo valora qué reutilizar, qué grabar y qué generar.»** Cierre: **«La propuesta se revisa antes de producir en volumen.»** Etiqueta ilustrativa visible. |
| **3 · Coordinación** | Cuatro etapas horizontales en fondo claro. Cada etapa expresa un entregable o revisión. | **«Un proceso que conserva tus decisiones»**. Etapas: **«Guion técnico y materiales»**, **«Plan de realización»**, **«Planos para revisión»**, **«Entrega prevista en Premiere»**. Pie **«Flujo objetivo de la nueva versión. Alcance del piloto a acordar.»** |
| **4 · Copiloto en una decisión** | Ilustración de animación distinta de las anteriores en media página. Al lado, una directriz y dos intervenciones previstas. Sin falsa aprobación. | **«Tu criterio aplicado a la cobertura»**. Directriz: **«Luz cálida de atardecer y cámara a la altura de los ojos.»** Propuesta: **«Mantener esa luz y ese punto de vista al plantear los siguientes planos.»** Revisión: **«Si una alternativa cambia el lenguaje visual, señalar la desviación para que fotografía decida.»** Pie **«Ejemplo explicativo de funcionamiento previsto»**. Otras especialidades en una línea. |
| **5 · Evidencia de origen** | Captura real ampliada, sin marco de reproducción, dos anotaciones como máximo y párrafo lateral. | **«La experiencia de producción de Zoopa»**. **«El sistema de origen se utiliza en producciones de true crime, incluidas series de Carles Porta, según confirma Zoopa.»** Etiqueta **«Sistema de origen»**. No usarlo para acreditar todas las funciones futuras. |
| **6 · Encaje profesional** | Entrada y entrega conectadas por el trabajo revisado. Dos bloques amplios, sin apariencia de pantalla de software. | **«El montaje sigue en manos de tu equipo»**. Entrada **«Guion técnico, referencias opcionales y material utilizable»**. Entrega **«Objetivo: proyecto Premiere con primer montaje editable»**. Rol **«Tu montador depura el corte. El equipo realiza acabado y QC.»** Estado técnico visible. |
| **7 · Acción** | Un CTA dominante. Tres pasos pequeños como apoyo y contacto real, legible y clicable. Puede conservar fondo verde oscuro. | **«Una secuencia de tu proyecto»**. **«Revisamos contigo el objetivo visual y los materiales disponibles. Acordamos alcance, horas y coste antes de iniciar la prueba.»** Acción **«Valorar mi secuencia con Zoopa»**. Pasos **«Compartir el guion»**, **«Acordar qué probar»**, **«Revisar el resultado»**. |

### Composición exacta del CTA

**Deck, diapositiva 7:** titular en el tercio superior, alrededor de 40 pt. Debajo, el párrafo de invitación, a 20–24 pt. Tres pasos de apoyo en la franja central, sin repetir todo el proceso. Reservar el tercio inferior a **«Valorar mi secuencia con Zoopa»**, a unos 24 pt, y el contacto real a 18 pt. Convertir ambos en enlace funcional. La nota **«Sistema en evolución. Alcance y disponibilidad a acordar»** queda al pie, a 14–16 pt. Especificaciones de diseño recomendadas, pendientes de maquetación.

**Onepager:** último bloque de ancho completo y buen contraste. Titular **«Hablemos de una secuencia de tu próximo proyecto»** a 14–16 pt reales de PDF. Una línea **«Comparte el guion técnico y los materiales disponibles. Acordamos qué merece la pena probar.»** a 10–11 pt. Acción y contacto verificable debajo. Evitar que el logo de Zoopa compita en tamaño con la acción. No debe depender de escanear un QR para contactar.

## Consistencia, lectura y preferencia de diseño

Los títulos del deck rondan **35–40,5 pt** y buena parte del cuerpo **18–22 pt**. Se leen en los renders. El problema no consiste en agrandarlo todo: estado, evidencia y siguiente paso necesitan más jerarquía. Como pauta, cuerpo de reunión de 20–24 pt donde sea posible y etiquetas materiales de 14–16 pt. Recortar antes de reducir fuente.

Los fondos oscuros de las actuales 1, 4 y 7 no presentan un defecto general de contraste. Suponen una adhesión parcial al predominio claro pedido. Reservarlos a portada/cierre es una **preferencia de dirección de arte**.

Adoptar de Kitsu claridad y semántica: **«Sistema de origen»**, **«Funcionamiento previsto»** y **«Pendiente de validación técnica»** deben usar posiciones y tratamientos consistentes. El texto comunica el estado, el color lo acompaña. No hacen falta navegación, botones falsos ni aprobaciones simuladas.

No se ven desbordamientos evidentes en los renders. Esto no acredita lectura en proyector o teléfono. Antes de difusión, comprobar PDF a escala A4, HTML a 375/430 px y deck con el equipo de presentación previsto. Las notas guardan fuentes y detalle operativo; las aclaraciones esenciales deben permanecer en el lienzo.

## Cinco recomendaciones prioritarias

1. **Dar al estado la misma claridad que al beneficio:** rótulo ilustrativo en la 3 y entrega Premiere prevista en la 6 y el onepager.
2. **Completar el cierre comercial:** mismo CTA, contacto real verificado y una primera conversación sobre una secuencia propia.
3. **Mostrar un copiloto ayudando a decidir:** directriz, propuesta y revisión de continuidad en un ejemplo previsto y rotulado.
4. **Hacer legible la prueba real:** captura recortada al área de aplicación, una operación ampliada y dos anotaciones como máximo.
5. **Recortar texto para recuperar tamaño y preservar la imagen:** cuerpo de onepager de 10–11 pt como objetivo, imagen completa 3:1 y crédito legible. Variar el ritmo del deck con decisiones y entregables.

Solo se ha creado este informe. No se han modificado HTML, PDF, PPTX, renders ni imágenes originales.
