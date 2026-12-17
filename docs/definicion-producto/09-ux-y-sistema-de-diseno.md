# UX y sistema de diseño del frontend

29/11/2026. **Trabajo incorporado a la preparación del desarrollo** a petición del propietario. Este documento define alcance, entregables y validación; todavía no constituye un sistema visual diseñado ni una biblioteca de componentes implementada. Mia Ortet dirige producto; responsable de diseño UX/UI por asignar y validación con Charly Fernandez, Carlos Ortet y Mer Canet según sus responsabilidades.

## 1. Tres entregables relacionados

| Entregable | Qué resuelve | Resultado revisable |
|---|---|---|
| Diseño UX | Qué necesita hacer cada usuario, cómo navega y cómo decide | Arquitectura de información, recorridos, jerarquía de acciones, bocetos y prototipo de tareas |
| Sistema de diseño | Cómo se representan y se comportan de forma consistente controles, estados y pantallas | Fundamentos visuales, componentes, patrones de interacción, contenido y criterios de accesibilidad |
| Implementación frontend | Cómo se convierte el diseño aprobado en aplicación conectada | Componentes reutilizables, contratos de datos, pruebas y catálogo ejecutable; posterior al cierre de investigación |

El estilo audiovisual de cada proyecto es distinto del diseño de la aplicación. Un proyecto ilustrado y otro fotorealista pueden usar la misma interfaz, con sus propias reglas de realización, assets y presupuesto. Cambiar un tratamiento no cambia automáticamente navegación, colores de estados o comportamiento de controles.

## 2. Secuencia de trabajo

1. Partir de casos de uso y tareas reales; revisar capturas del prototipo e identificar controles que el equipo reconoce y problemas de interacción.
2. Definir navegación y recorridos esenciales, con permisos, decisiones, estados y recuperación de errores. Resolver estructura antes de pulir apariencia.
3. Diseñar alternativas de organización y validar bocetos con datos representativos. Elegir dirección visual por legibilidad, eficiencia y carácter propio de Cinetic.
4. Construir un sistema mínimo de fundamentos y componentes suficiente para los recorridos V1; desarrollar el prototipo navegable sin implementar aplicación antes de la autorización correspondiente.
5. Probar tareas con los validadores, corregir problemas y aprobar una versión de diseño para la primera entrega.
6. Al iniciar desarrollo, implementar componentes y patrones aprobados, probarlos en la aplicación y ampliar el sistema según necesidades verificadas.

No hace falta cerrar todas las pantallas futuras ni diseñar una biblioteca exhaustiva antes de desarrollar. Sí debe existir un núcleo coherente y probado para que cada agente no invente una interfaz distinta.

## 3. Núcleo mínimo del sistema

| Área | Definiciones necesarias |
|---|---|
| Fundamentos | Tipografía, espaciado, tamaños, jerarquía, colores semánticos, superficies, iconos, densidad y comportamiento adaptable. Modo claro/oscuro por decidir; no presuponer estética noir por origen TCF |
| Controles | Botones y acciones principales/secundarias, formularios y validación, búsqueda/filtros, selección individual/masiva, menús, pestañas, diálogos y panel inspector |
| Datos y medios | Tabla de inventario, tarjetas de assets, visor imagen/vídeo/documento, reproducción de voz, comparador de versiones y vínculo con escena/plano |
| Patrones de producción | Configuración de proyecto, matriz de cobertura, escaleta, alternativas usar/transformar/generar, presupuesto por partidas, progreso/cola y asignación de tareas |
| Revisión y aprobación | Paquete de aprobación, revisión exacta, notas, decisión parcial, cambios solicitados, historial y efectos sobre tareas posteriores |
| Estados | Vacío, carga, progreso, sin permiso, error recuperable, resultado desconocido, conflicto concurrente, obsoleto, bloqueado y completado. Seleccionado, aprobado y generado no son sinónimos |
| Accesibilidad | Teclado y foco visibles, etiquetas/nombres de controles, contraste verificable, estado acompañado de texto, alternativas a arrastre/color y controles de reproducción utilizables |
| Lenguaje | Glosario coherente de proyecto, escena/secuencia/plano, asset/referencia, estimado/real y aprobación. Explicar acciones y consecuencias; evitar mensajes técnicos innecesarios |

Cada componente debe describir propósito, variantes, estados, interacción, accesibilidad, ejemplos y uso incorrecto. Los valores visuales compartidos se definirán como tokens de diseño —distintos de los tokens facturados por modelos IA—. Herramienta de diseño, biblioteca UI y framework se seleccionarán después de revisar recursos, stack y alternativas; no se contratan por este documento.

## 4. Recorridos que debe probar el prototipo

- Configurar tipos de assets, estilo, coste objetivo y límites autorizados de un proyecto.
- Incorporar guion/materiales/permisos, resolver un vínculo ambiguo y detectar cobertura ausente.
- Comparar dos planes de realización y entender horas, consumos, grabación y plazo.
- Revisar imágenes clave o voz, aprobar solo parte y reconocer qué puede avanzar.
- Corregir un look durante un lote, detectar conflicto entre dos usuarios y recuperar un fallo.
- Seleccionar una toma y preparar paquete editable Premiere sin confundirlo con aprobación del máster.

Usar datos realistas de una secuencia y después un episodio: las pantallas no pueden depender de que existan solo tres assets. Registrar tareas completadas, errores, ayuda, tiempo y comprensión de estados; objetivos de éxito y participantes por acordar antes de las sesiones.

## 5. Entregables y puerta de desarrollo

- **UX01:** mapa de navegación y recorridos V1 con referencias a casos y decisiones.
- **UX02:** sistema de diseño mínimo documentado, con componentes y estados necesarios.
- **UX03:** prototipo navegable y registro de pruebas con usuarios; versión revisada aceptada por producto y responsables del flujo.
- **UX04:** contrato de implementación: componentes/versiones aprobados, comportamiento, datos, estados y criterios verificables. Catálogo ejecutable y pruebas visuales/interactivas se crean durante desarrollo.

Estos entregables se revisan en **G2-UX**, antes de implementar las pantallas de la primera entrega. Pueden evolucionar por incrementos aprobados; no bloquean investigación, entrevistas ni auditoría de código. La puerta de UX no sustituye G3, que sigue exigiendo cierre de investigación e inicio de implementación autorizado.

Los agentes de frontend reciben el recorrido y componentes de su tarea, respetan el sistema acordado y proponen extensiones cuando falta un patrón. Una captura visual atractiva no acredita que el flujo funcione ni que sea accesible; verificar tanto apariencia como interacción y datos reales.

## Aprendizajes UX confirmados por Postpo el 30/11/2026

Charly confirma bloqueo/color de casilla mientras se genera prompt y pide identificar registros actualizados recientemente. Diseñar estado textual además de color, quién/cuándo actualizó y qué cambió, con alcance claro del bloqueo. Verificado es control interno redundante para el equipo, no aprobación creativa; reservar estados de aprobación para decisiones reconocibles con revisión/autoridad. Distinguir esperando acción humana en Magnific de generación en marcha. La biblioteca/mapa actual es del capítulo, no un catálogo global. Contrastar estos patrones con usuarios antes de implementar.

## Primer montaje y depuración en Premiere

Requisito confirmado el 30/11/2026: ofrecer crear proyecto y primer montaje, mostrar progreso/faltantes y permitir abrir el resultado en Premiere para depurarlo. Distinguir propuesta generada, revisión humana y corte aceptado. Pedir otra propuesta debe conservar el trabajo del montador; la interfaz indica dónde queda cada versión y cuál abrir. El operador no debe crear/importar/ensamblar manualmente el proyecto inicial.

## Selección y creación de formatos

Incluir selector de formato con explicación/estructura y acciones para crear, duplicar y adaptar. Mostrar por separado formato editorial, estilo de realización y perfil técnico. Si cambia con el proyecto iniciado, comparar impacto antes de aplicar. El catálogo no modifica coste objetivo, permisos ni aprobados por defecto. Detalle en [10 — Formatos](10-formatos-y-plantillas.md).

## Equipo de copilotos creativos

Mostrar especialidad, responsable y versión de directrices, con referencias autorizadas, prueba sobre un plano, comparación de propuestas y revisión de alertas. Hacer visible qué criterio aplica, quién decide y qué cambia con una nueva directriz. Contradicciones entre especialidades requieren resolución humana, no competición de chats. Ver [11 — Copilotos](11-copilotos-creativos.md).


## Prototipo visual para presentación · 01/12/2026

[Prototipo v1 y procedencia](../prototipo-visual/v1/README.md): diez capturas 4K, ocho pantallas conectadas y demo animada de 56 segundos. Cubre resumen, guion/desglose, plan comparado, biblioteca, copilotos, revisión, montaje, entrega y diálogos de configuración/referencias. El propietario solicita el estilo ya acordado de Kitsu. Se conserva vocabulario y estructuras reconocibles del código vigente y de la demo de origen.

Los datos y las interacciones son simulados. Es material para explicar la futura herramienta y preparar revisión, todavía sin sesiones de usuario ni aceptación de diseño. No completa UX03, G2-UX o G3 ni selecciona una tecnología de frontend.

## Base visual preparada el 03/12/2026

[Sistema de diseño CINETIC v1](../design-system/v1/README.md), [inventario de componentes](../design-system/v1/componentes-y-patrones.md) y diez layouts en HTML. Referencia operativa Kitsu, detalles retrofuturistas e iconos/robots del oficio, por petición del propietario D25. Tokens, semántica y fuentes disponibles para el futuro frontend. Validación con usuarios, accesibilidad integral, contratos de interacción y G2-UX pendientes. No se inicia aplicación ni se selecciona framework.

## Recursos de celuloide y PPM (03/12/2026)

[Design system v2](../design-system/v2/README.md) incorpora diez originales del propietario, banners, separadores y cuadros de imagen, parallax decorativo limitado/pausable y reducción de movimiento. No usar texturas detrás de controles, tablas o estados. Once layouts, incluyendo la [PPM navegable](../prototipo-visual/ppm-v1/README.md): agenda, propuesta del bot y revisión humana; libro y acta con cerrados/pendientes. Requisito [D26](13-ppm-y-libro-de-preproduccion.md), matriz ilustrativa y aceptación pendiente. No cambia la fase de investigación ni cierra G2-UX.
