# CINETIC.AI · Prototipo visual v1

01–02/12/2026. Encargo de Carlos Ortet: nuevas capturas de la futura herramienta con el estilo acordado y una película breve que muestre su uso. **Prototipo de presentación y exploración UX; no es implementación de la aplicación ni aprobación del diseño final.** La investigación y las puertas de desarrollo siguen vigentes.

## Abrir y presentar

- [Galería con movie y diez capturas](galeria.html).
- [Prototipo navegable](index.html). Abrir en un navegador de escritorio y pulsar «Ver demo» para recorrerlo automáticamente; también permite navegar y probar decisiones de ejemplo.
- [Movie de 56 segundos, Full HD, 25 fps, sin audio](../../../output/video/CINETIC-AI-Demo-Producto-v1-56s.mp4).
- [Paquete portable con demo, movie y capturas](../../../output/demos/CINETIC-AI-Demo-Visual-v1.zip). Descomprimir y abrir `galeria.html` o `index.html`; no requiere instalar nada.
- [Capturas PNG de 3840 × 2160 píxeles](screenshots/). El texto se dibuja desde la maqueta; no está generado dentro de una imagen IA.

La película muestra cursor, cambios de aprobación, solicitud de ajuste a fotografía, reproducción de un fragmento real de la muestra y desplazamiento del cabezal del montaje. Los tiempos de preparación son ilustrativos y no indican rendimiento de producción. El recorrido comprime varias etapas; no acredita que una persona pueda saltarse aprobaciones en la futura aplicación.

## Pantallas y función

| Captura | Qué hace tangible |
|---|---|
| 01 · Resumen | Presupuesto, esfuerzo humano, plazo, decisiones pendientes y cinco controles |
| 02 · Guion y desglose | Texto recibido frente a propuesta, necesidades por plano y referencia pendiente |
| 03 · Plan de realización | Comparación de alternativas, reutilizar/transformar/generar/grabar, partidas y aprobación A1 |
| 04 · Biblioteca | Materiales por proyecto, permisos, rasgos fijos, looks y voces |
| 05 · Copilotos | Dirección, fotografía, vestuario y maquillaje; criterio, aviso y decisión del profesional |
| 06 · Revisión | Versiones, contexto de cada plano, notas y aprobación A3 para montaje |
| 07 · Montaje | Primer corte, pistas, plano/versiones y preparación del proyecto nativo Premiere |
| 08 · Entrega | Película final, `.prproj`, medios enlazados, audio, QC y aprobaciones de la revisión |
| 09 · Configuración | Formato, materiales permitidos, estilo y coste objetivo propios |
| 10 · Referencias | Propuesta ante referencia ausente y validación antes de generar |

## Qué se ha conservado del código de origen

Lectura estática acotada del repositorio privado [Postpo](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/e40bc0612bc7147f3f9c380f12efde336fc9f9fa/true-crime-ai-workflow), revisión del 30/11/2026. Archivos consultados: `web/index.html`, `web/fichas.js` y `web/fase3.js`. No se ha ejecutado su servidor ni se presenta esta lectura como auditoría completa.

Se conservan el plano dentro de la secuencia, fichas por tipo con rasgos y looks, aplicación de los looks a secuencias/planos, avisos por materiales ausentes o contradictorios, directrices de realización, revisión de versiones y trabajo por lote con revisión individual. El diseño visual de la nueva maqueta cambia; los conceptos de trabajo reconocibles permanecen.

## Funciones futuras representadas

Planificación integral de coste/horas/plazo, uso de assets con permisos, aprobación versionada, copilotos por especialidad, generación independiente de proveedor, primer montaje y creación del proyecto Premiere, entrega/QC y biblioteca de voces por proyecto. **No se atribuyen al prototipo actual.** El montaje operativo actual sigue siendo manual. La compatibilidad real del futuro `.prproj` exige su propia prueba.

Fuentes funcionales: [planificador](../../definicion-producto/07-planificador-de-realizacion.md), [viabilidad y aprobaciones](../../definicion-producto/08-viabilidad-y-aprobaciones.md), [UX](../../definicion-producto/09-ux-y-sistema-de-diseno.md), [formatos](../../definicion-producto/10-formatos-y-plantillas.md), [copilotos](../../definicion-producto/11-copilotos-creativos.md) y [workflow de entrega](../../presentacion/workflow-guion-entrega.md).

## Dirección visual

Composición original inspirada en los patrones acordados de Kitsu: fondo claro, superficies blancas, verde para acción/aprobado, morado para revisión, ámbar para decisiones pendientes, tablas por plano, miniaturas y panel inspector. Se conserva la identidad CINETIC.AI/Zoopa de los materiales comerciales. No se ha copiado código ni una pantalla de Kitsu.

La maqueta utiliza un lienzo de escritorio de 1920 × 1080 que se adapta proporcionalmente a la ventana. Las capturas 4K se renderizan al doble para uso en presentaciones. Los fotogramas de origen son Full HD; su presencia en una captura 4K no aumenta su resolución nativa. No constituye todavía un frontend adaptable a móvil ni una validación de accesibilidad con usuarios.

Iconos: Lucide, licencia ISC conservada en [LICENSE-lucide](LICENSE-lucide). Sin dependencias de red para abrir la maqueta. Los archivos de imagen y vídeo se consultan mediante rutas relativas dentro del proyecto.

## Datos de demostración y procedencia

- Nombre Ganaderos e imágenes: [material compartido por el propietario](../../referencias/ganaderos-frameio-2026-12-01/README.md). Fotogramas sin modificación creativa, encuadrados dentro de los visores; originales conservados.
- Guion de ejemplo, secuencias, 96 planos, estados, versiones, comentarios y permisos: **simulados**. No son un inventario, aprobación ni presupuesto real de CRIMS.
- 10.800 €, 96 h, 15 días y la alternativa de 13.400 €: **ejemplos de interfaz**, no estimación comercial ni métricas históricas. Las partidas del plan suman 10.800 €; los tipos de plano suman 96. Se separan equipo, APIs, licencias, rodaje y reserva.
- Las referencias propuestas, alertas, comentarios de fotografía y comparaciones no proceden de una evaluación real de un modelo. El comparador usa un solo fotograma para ilustrar el patrón, señalado en su diálogo.
- Reproducción del vídeo dentro de la movie: fragmento de la muestra de Ganaderos, no una generación ejecutada en la interfaz.
- Formas de onda, proyecto Premiere y estados de QC son ilustrativos. No hay exportación, llamadas a proveedores, clonación de voz ni carga de archivos.
- [Cuatro declaraciones ficticias](../../presentacion/declaraciones-ficticias-maqueta.md): material adicional solicitado por el propietario. No son entrevistas ni avales reales; mantener esa identificación si se maquetan.

## Revisión realizada

Diez capturas revisadas a tamaño de presentación; comprobación de medios disponibles y ausencia de errores de ejecución en el render. Corregido el corte inferior de la pantalla de presupuesto. Navegación, aprobación de plan, aprobación de plano y paso de montaje a entrega comprobados en navegador. Reproducción de la movie confirmada en navegador: 56 segundos, 1920 × 1080 y tiempo avanzando. La validación UX con Mia Ortet y los responsables de producción sigue pendiente; esta revisión técnica/visual no sustituye G2-UX.

[Procedencia y ficha de exportación](procedencia.json). El diseño no elige framework, stack, modelo ni mecanismo definitivo de creación del proyecto Premiere.
