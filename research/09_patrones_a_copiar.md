# 09 — Patrones de producto, interfaz y flujo para Cinetic

Corte: 29/11/2026. Segunda investigación. Propuestas derivadas de documentación pública y lectura estática de código; no diseños aprobados ni pruebas ejecutadas. Las fichas, fuentes y puntuaciones están en [08](08_mapa_sistemas_existentes.md), la investigación de agentes en [10](10_agentes_investigacion.md) y la decisión de reutilización en [11](11_construir_o_reutilizar.md). Se conserva sin modificar la primera investigación [01–07](01_fuentes.md).

## 1. Qué necesitamos mejorar respecto al prototipo

Cinetic ya tiene una base valiosa de planos, fichas, looks, prompts y revisión. El sistema anterior TCF añade una capacidad complementaria: planificar con materiales reales y permisos, proponiendo reutilizar, transformar, buscar, grabar o generar. El diseño nuevo debe reunir ambas capas, con tipos permitidos, estilo y coste objetivo por proyecto, previsión de horas/tokens/rodaje y aprobaciones del cliente.

Ese conjunto orienta la selección de patrones. No se copia un producto entero ni se convierte una demo de investigación en arquitectura profesional. El código del prototipo actual y el ejecutor TCF siguen pendientes de revisión/localización; conservar una función no implica conservar una implementación desconocida.

## 2. Los cinco patrones prioritarios

| Prioridad | Patrón y origen | Adaptación propuesta | Comprobación antes de adoptarlo |
|---|---|---|---|
| 1 | Plan previo con alternativas, evidencia y viabilidad: OpenMontage, Filmustage y Flova | Expediente de realización con inventario/permisos, cobertura, opciones, horas, consumo y necesidad de grabar. Objetivo global por proyecto; guardar supuestos y revisión | Mismo guion y materiales producen alternativas comprensibles, con conflictos y costes explicados; no se gasta en producción al aprobar solo preparación |
| 2 | Recursos reutilizables y relaciones: Elements de LTX, breakdown de Kitsu | Biblioteca propia de personajes, looks, voces, lugares y material utilizable; fijar revisiones y diferenciar referencia, archivo y aparición | Cambiar un look en capítulo nuevo no modifica el anterior; un documento puede servir a varios planos sin duplicarse ni perder permisos |
| 3 | Revisión y aprobación vinculadas a versión: Boords, Frame.io y checkpoints abiertos | Paquetes de estructura, imágenes clave, piloto y corte; aprobación interna y de cliente diferenciadas, autoridad y alcance explícitos | Una aprobación parcial libera solo sus dependencias; un nuevo candidato no sustituye al aprobado; estado marcado por operador no inventa firma del cliente |
| 4 | Ejecución por capacidades y resultados trazables: Runway Workflows, ComfyUI y OpenMontage | Adaptadores sustituibles; cada job fija inputs, modelo, parámetros, intento, coste y referencias. Validar capacidades antes del envío | Reejecución tras timeout no duplica a ciegas; sustituir proveedor conserva IDs y plan, aunque la calidad requiera nueva revisión |
| 5 | Traspaso editorial con medios y pérdidas explícitas: Katalist, Flova, Boords y Adobe | Corte neutral mínimo, paquete portable, manifiesto y secuencia nueva en Premiere; conector UXP cuando aporte valor comprobado | Abrir, editar y reabrir en otra estación; conservar montaje humano; informar de efectos, sonido o cambios no transferidos |

Fuentes: [OpenMontage](https://github.com/OpenMontageInc/OpenMontage), [estimación Filmustage](https://help.filmustage.com/en/articles/11462013-generate-ai-budget), [Flova](https://www.flova.ai/en/docs/introduction/understanding-flova/), [Elements](https://ltx.io/blog/getting-started-with-elements), [Kitsu assets](https://kitsu.cg-wire.com/guides/production/manage-assets/), [versiones Boords](https://boords.com/docs/editing-storyboards), [Frame.io](https://help.frame.io/en/articles/9084073-frame-io-v4-legacy-feature-comparison), [Runway Workflows](https://docs.dev.runwayml.com/workflows/), [ComfyUI](https://docs.comfy.org/), [Katalist XML](https://help.katalist.ai/en/articles/11785146-how-to-export-a-katalist-project-for-adobe-premiere-pro), [export Flova](https://flova.tv/en/docs/features/editing/export/), [export Boords](https://boords.com/docs/export-formats), [UXP](https://developer.adobe.com/premiere-pro/uxp/changelog/). Fecha de consulta 29/11/2026; versiones y límites por producto en 08/11.

## 3. Patrones adicionales y límites

| Patrón | Origen | Qué copiar, mejorar o evitar |
|---|---|---|
| Contexto seleccionable y visible | invideo Context, referencias @ de LTX/Flova, Premiere AI Assistant | Mostrar guion, assets y revisiones a los que se refiere una instrucción. El agente propone cambios y el servicio valida permisos y presupuesto; no confiar en contexto implícito ilimitado |
| Película → escena → plano | FinalBit, MovieAgent y Katalist | Navegar de visión global a detalle sin perder vínculo con guion. Separar escena narrativa, secuencia de realización, plano y clip de montaje |
| Tabla de producción con inspector | Kitsu y ftrack como referencia previa | Una fila por plano/tarea, filtros y panel de revisión contextual. Las columnas reflejan el proceso de cada proyecto; no imponer rigging/modeling a un documental híbrido |
| Calendario versionado y presupuesto real frente a previsto | Kitsu | Separar esfuerzo, dependencias, calendario y esperas de aprobación; comparar escenarios sin sobrescribir el presupuesto aceptado. No equiparar porcentaje de tareas terminadas con porcentaje de película aprobada |
| Exploración libre separada del plan aprobado | Gen Space de LTX, Playground de Boords y canvas de Flova/Luma | Guardar pruebas como propuestas; incorporar al canon solo después de selección. Una imagen atractiva no fija automáticamente personaje, look ni derechos |
| Borrador y resultado final | Flova y previsualización académica | Validar composición y timing con muestras baratas. Registrar coste de convertir a final; comprobar de nuevo identidad/movimiento y no asumir igualdad visual entre motores |
| Operación localizada y reversible | Retake de LTX, Aleph de Runway, edición nativa Premiere | Cambiar una región, toma o fragmento sin regenerar todo. Mantener origen y relación del derivado; no afirmar reversibilidad de un proveedor si no la expone |
| Estado de compatibilidad antes de generar | Boords y contratos de modelos | Si un modelo no admite operación/referencias, explicar y pedir alternativa; no cambiar silenciosamente estilo o proveedor para conseguir salida |
| Roles especializados con crítica | MAViS, ScriptAgent, FilmAgent | Separar propuesta creativa y comprobaciones; limitar iteraciones por gasto/plazo global. El crítico no firma aprobación del cliente ni sustituye QC |
| Recuperación selectiva de memoria | OmniAgent, A²RD y ATAS | Cargar solo perfil, canon y referencias pertinentes; contenido generado no pasa a memoria aprobada sin revisión. Mantener revisiones y momento narrativo |
| Biblioteca y ejecución accesibles desde el editor | Artlist UXP y Adobe | Reducir descargas/reimportaciones manuales; el servicio central conserva autoridad del proyecto y credenciales. El panel no debe convertirse en una segunda base canónica |
| Enlace de revisión simplificado | Boords, Frame.io e invideo | Cliente ve paquete y decisión solicitada, sin parámetros técnicos ni costes internos innecesarios. Compartir acceso no equivale a delegar autoridad |

Fuentes adicionales: [invideo para agentes](https://invideo.io/agents/), [FinalBit scene workflow](https://help.finalbitai.com/en/articles/15935544-what-is-storyboard-to-video-workflow-in-finalbit), [Kitsu presupuesto](https://kitsu.cg-wire.com/guides/tracking-reporting/budget/), [Boords generación](https://boords.com/docs/ai-image-generator), [Luma](https://lumalabs.ai/llm-info), [Flova previews](https://www.flova.ai/en/docs/features/generation/sample-mode/), [Artlist plugin](https://artlist.io/plugins). Papers y protocolos se desarrollan en [10](10_agentes_investigacion.md), sin repetir aquí sus benchmarks.

## 4. Lo que no conviene copiar

- **La promesa de un botón autónomo de principio a fin.** Cinetic tiene decisiones humanas, permisos y contratos de entrega. Autorización de herramienta, aprobación creativa y conformidad técnica son estados distintos.
- **El canvas como única interfaz.** Puede ayudar a experimentar, pero una producción necesita inventario, filtros, comparaciones, tareas y estado comprensible. La vista de nodos es opcional.
- **La cautividad del contexto.** Descargar MP4 o un XML no restaura guion, conversación, prompts, referencias, permisos y aprobaciones. La guía Flova reconoce expresamente que sus archivos exportados no son backup completo.
- **La aprobación heredada sin comprobar contenido.** Una nueva revisión o un reencuadre pueden cambiar lo que se aprobó. Copiar notas no debe copiar automáticamente la autoridad del cliente sobre un derivado distinto.
- **El coste por generación como presupuesto.** El plan debe incluir intentos fallidos, revisión, grafismos, grabación, acabado y espera. Tokens, créditos, segundos y horas son unidades diferentes.
- **Un supuesto roundtrip porque existe XML.** Boords exporta un animatic con reglas concretas; Adobe documenta pérdidas en su propia transferencia Timeline→Premiere. El formato no garantiza equivalencia editorial.
- **Un servicio local sin separación de usuarios.** Una aplicación de escritorio o endpoint localhost puede ser útil al operador, pero no acredita autorización de dos usuarios por proyecto ni acceso seguro a medios compartidos.

## 5. Encaje con el sistema de diseño

La referencia visual propuesta sigue siendo Frame.io para revisión, Kitsu para seguimiento y StudioBinder para planificación, contrastada con los patrones de los productos nuevos. No se ha elegido aún una dirección visual definitiva. La [preparación UX](../docs/definicion-producto/09-ux-y-sistema-de-diseno.md) exige recorridos, componentes, estados, accesibilidad y prototipo probado.

Propuesta de primer recorrido de diseño: configurar proyecto → importar guion/carpeta/permisos → inventario y cobertura → comparar planes y viabilidad → aprobar estructura e imágenes clave → ejecutar piloto/lotes → revisar y seleccionar → Premiere. Presupuesto, aprobaciones y bloqueos aparecen en contexto; no como pantallas administrativas desligadas del trabajo creativo.

Las capturas de Kitsu aportadas por el propietario muestran calendario, tareas, breakdown, informes y actividad. Se consideran evidencia visual de esas superficies, no prueba de que Kitsu optimice automáticamente realización o generación bajo restricciones. Las barras de estado describen tareas; Cinetic necesitará mostrar además coste autorizado, cambios pendientes y aprobación de cliente.

## 6. Validación antes de convertir patrones en requisitos de interfaz

Con Mia Ortet y los validadores, usar un único proyecto autorizado, con guion incompleto, material reutilizable, documento a animar, audio y permisos. Preparar dos opciones de realización con distinto coste y esfuerzo. Comprobar si entienden qué cambia, quién decide y qué se puede ejecutar; introducir un límite imposible y una aprobación parcial.

Conservar las métricas del proceso actual antes de prometer ahorro. Documentar hallazgos, decisiones y cambios del prototipo UX; no sumar funciones de distintos productos como si ya fueran una integración funcional. Ninguno de los patrones de este informe cierra por sí solo la elección de stack, base abierta o reutilización del código actual.
