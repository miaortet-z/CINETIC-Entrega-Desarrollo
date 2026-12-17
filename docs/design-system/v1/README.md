# CINETIC.AI — Sistema de diseño v1

03/12/2026. **Diseño y maquetas para validación; no implementación de la aplicación.** Encargo del propietario: lenguaje inspirado en Kitsu, con un toque retrofuturista, iconos y pequeños robots con gorra de director para representar a los copilotos.

[Abrir catálogo visual](index.html) · [Catálogo portable](../../../output/presentations/CINETIC-AI-Design-System-v1.html) · [Tokens JSON](tokens.json) · [Variables CSS](tokens.css) · [Componentes CSS](components.css) · [Inventario y contrato](componentes-y-patrones.md).

## Dirección visual

La referencia de Kitsu aporta la estructura de trabajo: proyecto/episodio/secuencia/plano, tabla con tareas y estados, detalle contextual, biblioteca, cronograma y revisiones. La adaptación de CINETIC introduce instrumentación: rótulos técnicos monoespaciados, marcas discretas, cobre y verde oscuro, ángulos rectos y herramientas del oficio. Las imágenes de producción conservan el protagonismo; no se añade brillo, ruido o animación decorativa que dificulte revisarlas.

La interfaz es común. El estilo audiovisual, género, materiales permitidos, voces y coste objetivo pertenecen a cada proyecto. No se convierte el tratamiento cinematográfico de una película en un tema visual distinto de la aplicación.

Fuentes consultadas el 03/12/2026: [Kitsu — Schedules](https://kitsu.cg-wire.com/guides/scheduling/schedules/), [Kitsu — Managing Shots](https://kitsu.cg-wire.com/guides/production-structure/manage-shots/) y [W3C — Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Son referencias de patrones y criterios, no una copia del código ni de la identidad de Kitsu.

## Entregables

- Fundamentos de color, tipografía, espaciado, densidad, geometría, foco y movimiento; tokens exportables en JSON y CSS.
- Catálogo de botones, navegación, formularios, selección, filtros, estados, tablas, miniaturas, tarjetas, inspector, alertas, vacío, carga, confirmación, progreso y patrones de aprobación.
- **30 iconos SVG propios**, retícula de 24 px, trazo de 1,7 px y extremos rectos. Acompañarlos con texto visible o nombre accesible.
- **8 robots SVG** de coordinación, realización, fotografía, producción, vestuario, maquillaje, postproducción y audio. Gorra común y herramientas distintas: megáfono, claqueta, fotómetro, libreta, percha, brocha/espejo, bobina y auriculares. [Vista de la familia](robots-familia.png).
- **10 layouts**: [proyectos](layouts/proyectos.html), [cronograma](layouts/cronograma.html), [planos](layouts/planos.html), [biblioteca](layouts/biblioteca.html), [relaciones](layouts/relaciones.html), [revisión](layouts/revision.html), [fotografía/color](layouts/fotografia.html), [copilotos](layouts/copilotos.html), [montaje](layouts/montaje.html) y [operación](layouts/operacion.html). Seleccionables y ampliables en el catálogo, con sus fuentes HTML conservadas.

## Uso de los robots

Los robots identifican al ayudante, no al responsable de la producción. Mostrar siempre la especialidad, su función, la directriz relevante y la persona que decide. No representar una aprobación o permiso de gasto mediante una expresión del robot.

Tamaños: 40 px en filas, 56 px en tarjetas, 80 px en esquema y hasta 128 px en presentación. Por debajo de 40 px usar un icono sencillo del oficio. No recolorear el robot para indicar éxito/error: estado y avatar son conceptos distintos. Evitar animación continua, discursos en bocadillos o rasgos que compitan con el material visual.

## Implementación futura y validación

Estos archivos son una especificación visual y material de exploración. El CSS demuestra el lenguaje, pero no selecciona framework, stack, permisos o arquitectura. Los botones de las maquetas no generan ni exportan producción. Datos de planes, costes, estados y versiones son ejemplos.

Mantener IDs de componente y tokens al convertirlos a la tecnología que se acuerde. No añadir funciones o cerrar ambigüedades de producto desde el frontend. Validar con producto, realización, producción y montaje los recorridos y densidad antes de implementar. G2-UX y D07 continúan abiertos.

Contraste: [pares calculados](contraste.json), todos los pares declarados superan 4,5:1 para texto normal. La comprobación no equivale a una auditoría de todas las composiciones, imágenes y estados. Requisitos de teclado, foco, avisos y reducción de movimiento en [inventario](componentes-y-patrones.md).

Las imágenes de muestra proceden de los recursos autorizados del proyecto; en el catálogo se utilizan derivados WebP para lectura de interfaz. Los originales se conservan en su ubicación de referencia. El mapa de relaciones se basa en la [captura aportada por el propietario](../../referencias/biblioteca-relaciones-2026-12-03/manifest.json); no se inventan los vínculos de los planos que no estaban desplegados.
