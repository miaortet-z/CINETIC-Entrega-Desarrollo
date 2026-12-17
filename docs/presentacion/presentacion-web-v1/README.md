# CINETIC.AI · Presentación HTML v1

Adaptación enriquecida del deck comercial v7, preparada el 02/12/2026. Artefacto local de presentación, no aplicación ni landing publicada.

## Abrir

Abrir `index.html` en un navegador moderno. No necesita instalación ni servidor: HTML, CSS y JavaScript son locales y el contenido no depende de `fetch`, CDN, analítica o servicios externos. La carpeta debe mantenerse dentro del proyecto para conservar los enlaces relativos a imágenes, vídeos, PDF y PPTX.

La navegación recorre siete capítulos: propuesta y público, CRIMS, tres tareas del producto, beneficios, aplicaciones, workflow con aprobaciones y evaluación de una secuencia. El botón «Presentar» ofrece pantalla completa cuando el navegador la permite y activa navegación por flechas izquierda/derecha, Page Up/Down, inicio/fin y espacio. Los controles fijos también permiten avanzar sin teclado. Escape sale del modo presentación.

## Movimiento e interacción

Revelado sobrio al entrar, tres tareas seleccionables con teclado, ampliación de cada mockup en un diálogo con controles nativos, fases del workflow explorables y boilerplates corto/largo desplegables. Los mockups resaltan sobre un escenario profundo de contraste. Todo tiene ángulos rectos.

El botón «Pausar» detiene vídeos y animaciones. Se respeta `prefers-reduced-motion`, se conservan carteles estáticos y no se inicia audio automáticamente. Los vídeos de interfaz se cargan al entrar en pantalla o al activarlos, y se pausan al salir o cambiar de tarea. La muestra CRIMS se reproduce a petición del usuario. Si el navegador bloquea reproducción automática, se mantiene el control de reproducción y el cartel.

La selección de pestañas y fases solo cambia la explicación de esta presentación. No ejecuta generación, aprobaciones, exportaciones ni contactos. El CTA abre un correo real a Carlos Ortet, sin simular que se ha enviado.

## Recursos y procedencia

- Marca Zoopa: originales SVG cortos conservados en `../assets/brand/`, con enlace `https://zoopa.es` en todos los capítulos.
- Hero: `../assets/scifi.png`, imagen ilustrativa de alta resolución del mismo mundo cinematográfico adjunto por el propietario. El original adjunto permanece en `../assets/aportados-2026-12-02/`.
- CRIMS: muestra de Ganaderos de 32 segundos y cartel en `../assets/ganaderos/`. Datos y límites en `../caso-crims-confirmacion-2026-12-01.md`.
- Prototipo: tres imágenes de `../assets/mockups-v2/` y vídeos `output/video/CINETIC-UI-{Planificacion,Copiloto,Montaje}-v2.mp4`. Datos y acciones simulados, futuros módulos identificados.
- Aplicaciones: vídeo de 9,34 segundos aportado por el propietario, conservado en `../assets/aportados-2026-12-02/`. Se identifica como ilustrativo y no se atribuye a CINETIC o CRIMS.
- Textos de marca: `docs/landing/mensajes.json` y `02-mensajes-y-copys.md`; descriptor y boilerplates son propuesta de revisión, no decisión definitiva de marca.

## Límites

El caso CRIMS corresponde al sistema de origen y sus cifras fueron comunicadas por Zoopa. Copilotos por especialidad, generación independiente de proveedor, película final de 10 segundos a 90 minutos y creación automática del proyecto Premiere con primer corte editable son objetivos de la nueva versión, todavía en definición. El montaje actual es manual. Los cinco controles del workflow propuesto no se confunden con los tres controles comunicados para CRIMS.

Esta adaptación no valida casos de uso ni inicia el desarrollo de la aplicación. La primera entrada aprobada sigue siendo guion técnico con referencias opcionales. La investigación y la definición de la landing se conservan por separado en `docs/landing/`.

## Copia portable

`output/presentations/CINETIC-AI-Presentacion-Interactiva-v1.html` integra los trece recursos de imágenes y vídeo, estilos y JavaScript en un archivo de unos 49 MB. No necesita servidor ni los assets contiguos. El PDF, el PPTX y la definición de landing se entregan por separado; los enlaces internos de descarga de la fuente se omiten en la copia portable. Se verificó su render local a 1440 y 390 px sin errores JavaScript ni desbordamiento. Texto de lectura de 16 px, controles principales de 14 px y metadatos de al menos 12 px.
