# Presentación HTML v7 — idiomas y comparativa

04/12/2026. Revisión comercial de presentación, sin cambio del nombre de producto CINETIC 5.0 ni autorización de desarrollo de la aplicación.

[HTML portable](../../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v7.html) · [Deck v15](../../../output/presentations/CINETIC-AI-Venta-Productoras-v15.pptx) · [Estudio técnico y fórmulas](../../prototipo-visual/estudio-v6/README.md).

## Idiomas

Selector visible en la cabecera desde la portada: Español, English y Català. La elección actualiza los siete capítulos, navegación, beneficios, comparación, títulos de visor, etiquetas accesibles, avisos, formularios, calculadora y borradores de correo. Los números y euros siguen la configuración regional del idioma.

La preferencia se conserva en `localStorage` cuando el navegador lo permite. `?lang=es`, `?lang=en` o `?lang=ca` tiene prioridad para compartir un idioma concreto, manteniendo las anclas de capítulo. Sin JavaScript se conserva la página en español. Cambiar de idioma mantiene las jornadas introducidas y las selecciones de la demostración.

Capturas, vídeos, mockups de la biblioteca, Fotografía, Color y PPM conservan su idioma original, como pide el propietario. Los controles exteriores de la presentación sí se traducen. No se envían textos ni archivos a un traductor externo: el catálogo de 428 textos y diez mensajes con variables está incluido en `translations.json` y en el HTML.

`i18n.js` traduce nodos de texto y atributos conocidos, conservando el marcado y escuchando actualizaciones de la navegación. No inserta HTML traducido. Los mockups tienen `data-no-translate` y `lang="es"`. La calculadora utiliza mensajes y formatos regionales explícitos; el idioma cambia también el correo, sin enviarlo.

## Comparación funcional

Tabla de siete dimensiones frente a Magnific (antes Freepik), LTX Studio, Higgsfield, Katalist y Kitsu. Se puede consultar el conjunto o dejar visibles CINETIC y una alternativa. Continúan los siete capítulos; la comparación se añade después de aplicaciones y antes del cierre.

Cada celda de CINETIC distingue el origen probado y lo previsto para 5.0. ND significa no documentado en las fuentes consultadas, no ausencia de una función. Los competidores se evalúan por documentación oficial del 04/12/2026, sin ensayo de cuentas, certificación o comparación de rendimiento. Kitsu se incluye como referencia de gestión y posible complemento.

La documentación de Magnific confirma un alcance mayor al del upscaler original: agentes propios, subagentes, memoria de proyecto, Spaces, metadatos/Lineage, timeline y plugin Premiere. LTX y Katalist sí documentan XML y medios para continuar el montaje. No se atribuye a CINETIC exclusividad sobre agentes, continuidad o Premiere.

[Fuentes y criterio](comparison-sources.json). La documentación comercial previa es un antecedente, no una evaluación actual exhaustiva. La tabla no convierte requisitos 5.0 en capacidades entregadas ni cierra el benchmark de arquitectura.

## Publicación

Destino autorizado por el propietario: `498AS/customer-docs`, `zoopa/cinetic-ai/`, público. Se utiliza la página completa, sin añadir un marco de documento. Los recursos incrustados del portable se extraen a archivos relativos con nombre por hash para la entrega web; el portable original se conserva. Ningún archivo de esa entrega supera 25 MiB.

El dominio y el estado del despliegue verificados se registran en [publicación](../publicacion-customer-docs-2026-12-04.md). La edición del sitio se limita a la presentación. No hay backend de planes, envío de correo, conexión con generadores ni control de cámaras. El parallax, las películas y las cuatro vistas se conservan; el formulario prepara un correo cuyo archivo adjunta el usuario.

## Comprobaciones

Cobertura de textos/atributos fuera de las maquetas; cambio EN→CA→ES; título, navegación y correo; conservación de jornadas; control de aprobación dinámico; decimales locales; mockups en español; ancho móvil de 390 px sin desbordamiento de página; filtro Magnific; recursos web relativos y ausencia de imágenes rotas con `src`. Las fuentes y los medios conservan sus originales.

## Revisión de posicionamiento del 06/12/2026

La portada expresa «Nacido de producciones reales. Diseñado para el control creativo, la continuidad y la entrega que exige una producción profesional». El cierre de la tabla reconoce las funciones compartidas con otras herramientas y centra la oportunidad en coordinar planificación, criterio creativo, aprobaciones y entrega. Se puede trabajar profesionalmente con tecnología accesible a cualquier creador.

Se propone un ensayo de CINETIC frente a dos alternativas acordadas usando el mismo encargo: coste por plano aceptado, horas del equipo, rondas de revisión, errores de continuidad y apertura real del paquete editable en Premiere. Se identifica como plan pendiente, sin resultados inventados. Las adiciones están traducidas a ES/EN/CA; las capturas y vídeos se conservan. [Publicación y verificación](../publicacion-customer-docs-2026-12-06.md).
