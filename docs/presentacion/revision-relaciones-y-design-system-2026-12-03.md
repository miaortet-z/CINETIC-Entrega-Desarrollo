# Relaciones escena–asset y sistema de diseño

03/12/2026. Entrega por los encargos sucesivos del propietario: mejorar el tercer capítulo del HTML, facilitar la lectura de capturas/animaciones, actualizar CRIMS y cierre, y crear un sistema de diseño inspirado en Kitsu con toque retrofuturista y robots por especialidad.

## Materiales vigentes

- [HTML portable v4](../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v4.html) y [fuente](presentacion-web-v4/README.md).
- [PowerPoint v12](../../output/presentations/CINETIC-AI-Venta-Productoras-v12.pptx), siete slides, y [renders](renders-v12/).
- [Catálogo visual del sistema de diseño](../design-system/v1/index.html), [portable](../../output/presentations/CINETIC-AI-Design-System-v1.html), [kit descargable](../../output/design/CINETIC-AI-Design-System-v1.zip) y [guía](../design-system/v1/README.md).
- One pager v9 conservado de la revisión anterior. No se rehace en este encargo.

## Relación tangible de escenas y assets

La [nueva captura](../referencias/biblioteca-relaciones-2026-12-03/README.md) permite enseñar un vínculo real observado en la interfaz: el camión compartido por P_001/S01 y P_008/S02. El capítulo 3 cambia el esquema como contenido principal por una herramienta de demostración: mapa, desglose y ficha. El esquema multiagente sigue disponible y ahora utiliza los robots del sistema de diseño.

Recorrido de cuatro pasos de ocho segundos, con reproducción, pausa y paso manual. La herramienta se amplía en un visor; las capturas se pueden leer a su tamaño real de 3200 px. Todos los vídeos del HTML disponen de visor grande, controles nativos y velocidad 0,5×/0,75×/1×. Se conservan las leyendas de sistema actual, rediseño y nueva versión.

## Copys solicitados

El cierre del HTML y del deck dice «Hablemos de tu próxima producción.». En CRIMS se muestran seis películas de 25 minutos, «≈5 veces más rápido», «14 → 3 semanas de producción» y «¼ del coste». La aproximación se conserva porque 14/3 = 4,67. Las cifras siguen atribuidas a Zoopa y a este caso; no se convierten en garantía para otros proyectos.

## Sistema de diseño

Fundamentos y tokens, 38 componentes/patrones documentados, diez layouts, treinta iconos SVG y ocho robots propios con gorra. Referencia operativa de Kitsu; identidad propia mediante monoespaciada técnica, cobre, verde, ángulos rectos y herramientas de cine. El robot identifica al ayudante; la persona conserva directriz, aprobación y gasto. Los layouts son maquetas de definición, no la aplicación conectada.

El deck v12 conserva las slides 1/2/4/5/6/7 y todos los vídeos de v11 byte a byte; únicamente rehace la slide 3 con robots y diagrama nativo editable. V11 fue una revisión de autoría de textos sobre v10. El material entregable es v12.

## Verificación y límites

[Registro y hashes](verificacion-v12-web-v4-design-v1.json), [recibo del deck](validacion-deck-v12.json), [contraste de tokens](../design-system/v1/contraste.json) y [captura del layout de copilotos](../design-system/v1/screenshots/layout-copilotos.jpg).

El HTML fuente se revisa en navegador: selección del asset, dos conexiones compartidas, tabs, avance del recorrido, ampliación completa, lectura de imagen de 3200 px, reproducción/pausa del vídeo de 24 s y velocidad 0,5×. Sin desbordamiento de página en 390 y 1440 px. Se prueba el cierre con Escape y la devolución del contenido; el foco tras cerrar requiere revisar su comportamiento durante la validación de accesibilidad.

El catálogo permite seleccionar los diez layouts, ampliar copilotos y cargar todos los recursos. Sin desbordamiento en 390/1440 px. Los nueve pares de color declarados superan 4,5:1; no equivale a auditoría integral. Las pruebas de usuarios y aceptación funcional siguen pendientes. Los HTML portables se comprueban por estructura, identidad de lógica y recursos incrustados; no se afirma apertura file:// en el navegador de revisión. No se repite una comprobación nativa de reproducción en PowerPoint; los vídeos se conservan intactos.

No se inicia desarrollo ni se publica una web externa. El diseño no decide el stack, amplía por sí solo V1 o aprueba nuevas autoridades de gasto.
