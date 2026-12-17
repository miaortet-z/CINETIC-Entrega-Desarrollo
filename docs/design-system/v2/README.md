# CINETIC.AI — Sistema de diseño v2

03/12/2026. Base visual inspirada en los patrones de producción de Kitsu, con composición, iconos y robots propios; toque retrofuturista y textura de celuloide. Propuesta de diseño para validar, no implementación de CINETIC ni cierre de G2-UX.

[Abrir catálogo](index.html) · [HTML portable](../../../output/presentations/CINETIC-AI-Design-System-v2.html) · [Kit ZIP](../../../output/design/CINETIC-AI-Design-System-v2.zip) · [PPM navegable](ppm/index.html) · [Tokens](tokens.json) · [Variables](tokens.css) · [Componentes](components.css) · [Inventario](componentes-y-patrones.md).

## Contenido

- Fundamentos, estados, densidades, geometría de ángulos rectos y controles de producción. Verde/offwhite, tinta oscura, acentos semánticos y metadatos monoespaciados.
- 30 iconos SVG y ocho robots SVG con gorra/herramienta del oficio: coordinación, realización, fotografía, producción, vestuario, maquillaje, postproducción y audio. El avatar no expresa aprobación.
- Once entradas de layout: proyectos, cronograma, planos, biblioteca, relaciones, revisión, fotografía/color, copilotos, montaje, operación y PPM. Las diez primeras proceden de v1; PPM incorpora una maqueta navegable y un enlace desde el selector.
- Diez imágenes de celuloide aportadas por el propietario, originales íntegros, derivadas WebP y ejemplos de banner, separador y cuadro de imagen. [Manifiesto y SHA-256](assets/celuloide/manifest.json), [hoja de contacto](assets/celuloide/contacto.jpg).
- PPM con trece capítulos, bots, alternativas, preguntas, aprobación humana simulada y preparación/exportación de libro y acta. Matriz de autoridad y aceptación por validar.

## Recurso de celuloide

El propósito es editorial/de marca, no simular assets de una producción. No afirmar procedencia física de película, técnica de captura, autoría o licencias que no consten. Los originales se conservan sin modificación; WebP solo reduce peso y dimensiones para visualización. Los recortes se realizan en el contenedor, sin alterar los originales.

Banner: 4:1/21:9, reserva oscura y velo cuando exista texto. Separador: 48–80 px, entre bloques. Cuadro: 16:9/4:3 según la composición. Nunca detrás de tablas, formularios, estado de una tarea o aprobación. Las texturas no reemplazan colores semánticos.

El parallax es solo decorativo: desplazamiento limitado a ±40 px en el catálogo, ±36 px en la presentación y ±30 px en la PPM. Sin animación automática en bucle ni destellos. Pausa explícita en catálogo y presentación, reducción de movimiento respetada; textos y controles estables. El parallax del banner PPM solo responde al desplazamiento y a la preferencia del dispositivo.

## Entrega y uso

El catálogo, los layouts y la PPM funcionan sin dependencias externas. El catálogo fuente abre la PPM dentro del kit. Para usar el catálogo portable con ese enlace, mantener al lado `CINETIC-AI-PPM-Mockup-v1.html`; la presentación HTML v5 sí incorpora el mockup completo en un único archivo. El ZIP contiene el conjunto y los originales. Las descargas de tokens/CSS y robots están incrustadas en el catálogo portable.

Leer [inventario y contrato](componentes-y-patrones.md) antes de implementar. Los controles del catálogo son muestras; solo se ha programado el comportamiento necesario para explorar UX. Deben completarse validación con Mia/equipo, contratos, accesibilidad, pruebas de permisos/concurrencia y conexión a los servicios antes de desarrollo autorizado.

## Extensión técnica de estudio (04/12/2026)

[Maquetas de Fotografía y Color](../../prototipo-visual/estudio-v6/README.md) con dos superficies diferenciadas, catálogo físico, primarias, scopes de preview y referencias. El [HTML v6](../../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v6.html) añade beneficios y estimación comercial con supuestos editables, más parallax de portada. Exploran componentes posteriores al kit v2 original; no son contratos de backend ni aceptación de UX.
