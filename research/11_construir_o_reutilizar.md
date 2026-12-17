# 11 — Construir o reutilizar: recomendación para Cinetic

Corte: 29/11/2026. Recomendación de investigación, pendiente de decisiones de producto y auditoría del código actual. No se han instalado candidatos, ejecutado generaciones, contratado servicios ni escrito aplicación. La comparación documental y estática no constituye aceptación técnica. Evidencia y fichas en [08](08_mapa_sistemas_existentes.md), patrones en [09](09_patrones_a_copiar.md) y agentes en [10](10_agentes_investigacion.md).

## 1. Recomendación

**Enfoque mixto: mantener bajo control de Cinetic el expediente y las decisiones de producción; reutilizar componentes, integrar motores y conservar Premiere como entorno editorial profesional.** Evaluar OpenMontage como base parcial de ejecución agéntica y Kitsu/Zou como alternativa de seguimiento; no aprobar todavía un fork de ninguno como arquitectura completa.

Construir un núcleo propio no significa reescribir todas las librerías, generadores, colas o controles de interfaz. Significa decidir dónde residen la identidad y revisión del proyecto, permisos por uso, plan de realización, presupuesto autorizado, aprobaciones y relación con el corte. Ese núcleo puede incorporar código del prototipo cuando se reciba y supere la auditoría. La documentación actual no permite decidir una reescritura total ni estimar su ahorro.

El objetivo inicial sigue siendo servidor local de Zoopa, dos usuarios, APIs externas autorizadas, entrada por guion técnico con referencias opcionales y material utilizable. El sistema debe poder completar decisiones creativas del guion, proponer reutilización/transformación/búsqueda/rodaje/generación, aplicar tipos y estilo de proyecto y calcular viabilidad antes de producir. La visión final de audio completo y máster broadcast no obliga a implementarla entera en V1.

## 2. Opciones comparadas

| Opción | Qué ahorra | Qué falta o qué riesgo introduce | Recomendación actual |
|---|---|---|---|
| Desarrollar cada pieza desde cero | Control de interfaz y datos | Rehacer motores y formatos maduros, más superficie de mantenimiento | Evitar; construir solo diferencias y contratos necesarios |
| Fork completo de OpenMontage | Pipelines, herramientas, artefactos y acceso a proveedores; material de usuario y checkpoints | Gobierno de usuarios, aprobaciones y costes debe verificarse; dependencia de agente IDE y mantenimiento del fork; AGPL | Candidato a componente o base parcial, no aprobación de plataforma completa |
| Partir de Kitsu/Zou y añadir planificador | Producciones, assets, tareas, revisiones, calendario y presupuesto | Doble autoridad de datos si no se delimita; adaptar modelo a generación, permisos, coste de intentos y montaje; AGPL | Comparar integración/extensión con núcleo propio en piloto de alcance limitado |
| Adoptar AI Movie Studio 2 como producto base | Interfaz y operaciones creativas sobre ComfyUI, edición y previz | Auditoría encuentra carencias de autenticación y pérdidas en exportación; no es servidor multiusuario profesional aceptado | Referente y posible donante de piezas, no base recomendada para operación compartida sin remediación |
| Usar LTX Desktop como base | Edición/generación local y posible intercambio editorial según versión | Aplicación de escritorio, beta, no gobierno central multiusuario; funciones y formatos requieren verificar código/versión | Evaluar componente/herramienta de estación; no confundir con servidor Cinetic |
| Contratar invideo, Flova, Katalist, LTX Studio o FinalBit | Flujo creativo amplio y herramientas mantenidas | Servicio cloud, créditos, contexto y proyecto parcialmente cautivos; no cumplen por sí solos requisito de servidor propio | Referentes y posibles proveedores/puentes; comparar antes de desarrollar equivalentes |
| Elegir LTX-2.5, Wan o Hunyuan como «base del software» | Inferencia con pesos disponibles y control parcial de ejecución | Un modelo no aporta gestión de producto, usuarios, presupuesto, aprobaciones ni exportación NLE | Integrar como motor elegible, no como arquitectura de aplicación |

Las capacidades cerradas se solapan cada vez más: invideo y Flova ya describen agentes, material propio, revisión y exportación editorial. No justificar la inversión en Cinetic mediante una supuesta exclusividad de «guion a vídeo» o «varios modelos». La justificación debe medirse con nuestros casos, gobernanza y coste operativo.

## 3. Decisión pieza por pieza

| Pieza | Decisión propuesta | Qué aprovechar | Qué conserva o desarrolla Cinetic | Riesgo/prueba determinante |
|---|---|---|---|---|
| Ingesta y desglose | **Reutilizar + construir** | Código actual si es mantenible; patrones Filmustage/FinalBit; parsers existentes | Fuente original, vínculo a fragmentos, ambigüedad y propuesta separada de decisión | Guion incompleto, BIS, errores y correcciones no se pierden |
| Inventario y biblioteca | **Construir o extender** | Esquemas actuales; Kitsu/Zou si encaja | Archivos y fragmentos, referencias frente a material de montaje, looks/voces y permisos | Un recurso compartido mantiene identidad y autorización por uso |
| Plan de realización y estilo | **Construir** | Reglas TCF, propuesta de OpenMontage y desgloses documentados | Tipos permitidos, reglas entre escenas, alternativas y objetivo global por proyecto | No hay solución: explica conflicto sin generar ni inventar cobertura |
| Viabilidad y presupuesto | **Construir + integrar datos** | Budget Hints de Filmustage, escenarios Kitsu, artefactos de coste abiertos | Horas, tokens y otras unidades, rodaje, reservas, gasto real y previsión restante | Dos usuarios no exceden autorización por reservas incompatibles; estimación no se presenta como factura |
| Agentes creativos | **Reutilizar selectivamente** | Prompts/roles/pipelines OpenMontage; patrones y módulos elegibles de papers | Contratos, contexto aprobado, límites, evaluadores y salida revisable | Licencias, dependencias y endpoints; conversación no es base de datos |
| Orquestación operativa | **Construir sobre infraestructura madura** | Motor durable/cola a seleccionar; helpers y recetas abiertas | Jobs persistentes, intentos, reconciliación y decisiones autorizadas | Reinicio, respuesta tardía y gasto desconocido sin reenvío ciego |
| Inferencia imagen/vídeo | **Integrar por API o worker** | Proveedores directos, Runway Workflows, ComfyUI y modelos elegibles | Adaptadores por capacidad y catálogo versionado | Catálogo UI distinto de API; cambios de licencia, cuota y disponibilidad |
| Transformación de material | **Reutilizar herramientas + construir contratos** | Herramientas de edición/composición, ComfyUI y APIs de vídeo | Derivados con origen, operación, permisos, coste y revisión | Paneo de documento no exige generación; preservar legibilidad y carácter factual |
| Voz por proyecto | **Integrar por API** | ElevenLabs habitual, interfaces sustituibles | Biblioteca propia de voces/autorizaciones, texto, ajustes, toma y aprobación | Revocación/error no cambia identidad vocal silenciosamente |
| Música, SFX y mezcla | **Integrar herramientas y trabajo especialista** | Motores elegibles y Adobe cuando convenga | Cue sheets, pistas/stems, derechos y aprobación de mezcla | Audio nativo del clip no es mezcla final ni licencia universal |
| UX y frontend | **Construir sistema propio sobre componentes elegibles** | Patrones Kitsu, Frame.io, StudioBinder y nuevos comparables | Sistema de diseño, recorridos y estados de producción | Elegir biblioteca tras stack/licencia; no copiar pantallas sin validar tareas |
| Revisión de cliente | **Construir mínimo; integrar opcionalmente** | Boords/Frame.io como servicio si simplifica uso | Paquete/revisión exactos, autoridad, condiciones y dependencias | Cambiar Approved no demuestra firma del cliente; evidencia y alcance explícitos |
| Timeline y Premiere | **Construir contrato/exportador mínimo; integrar editor** | Formatos/adaptadores elegibles y UXP; módulo Apache XML de LTX Desktop; ejemplos Katalist/Flova/Boords | IDs, fuentes, trims, tiempo racional, manifiesto y ramas de corte | Roundtrip con pérdidas conocidas, medios portables y secuencia humana preservada |
| Color, QC y máster | **Integrar herramientas + construir control de entrega** | Adobe y herramientas de análisis profesionales/elegibles | Perfil por destino, mediciones, corrección, aprobación y manifiesto | Resolución/HDR no certifican broadcast; medir archivo final |
| Archivo y recuperación | **Reutilizar almacenamiento/backup + construir manifiestos** | Servicios de almacenamiento/copia probados | Versiones, hashes, dependencias, metadatos y decisiones recuperables | Restaurar proyecto completo, no solo descargar vídeos |

No se selecciona aquí PostgreSQL, Temporal, un framework frontend o un SDK agéntico como decisión aprobada. Su elección necesita compatibilidad con código existente, carga y equipo. La tabla separa responsabilidades; no exige un microservicio por fila ni múltiples servidores para dos personas.

## 4. Qué aporta realmente OpenMontage

La revisión estática descrita en 08 lo sitúa como candidato más serio que una colección de prompts: herramientas y pipelines estructurados, artefactos de propuesta y revisión de material, costes, checkpoints y Backlot. Parte de la planificación que parecía exclusiva de Cinetic ya está presente documentalmente.

Sin embargo, «agente del IDE como director» es una elección de interfaz de ejecución, no sustituto automático del backend multiusuario y durable. Hay que comprobar autoridad humana real en los checkpoints, escritura concurrente del gasto, persistencia y reconciliación externa, permisos por proyecto y uso, y exportación editorial concreta. Un booleano o archivo que el propio llamador puede escribir no constituye por sí mismo aprobación del cliente.

Propuesta: aprovechar artefactos y adaptadores por detrás de un contrato de Cinetic o evaluar un fork acotado tras decidir el perímetro de licencia. No hacer del repositorio y sus archivos de trabajo la única autoridad de producciones simultáneas. Las PR abiertas de continuidad o hardening son señales de evolución, no funciones ya disponibles en el commit revisado.

Fuente: [repositorio OpenMontage](https://github.com/OpenMontageInc/OpenMontage). Commit, archivos y limitaciones de código se detallan en 08. No se ejecutaron tests; cantidad de tests, estrellas o commits no equivale a calidad operativa comprobada.

## 5. Kitsu puede ser más que un referente UX

Las capturas del propietario ilustran precisamente varias piezas que sería caro reproducir sin comparar: planificación, tareas, desglose de recursos, informes y actividad. Kitsu documenta además escenarios de presupuesto frente a costes reales. Zou ofrece un backend y una vía de extensiones; eso permite considerar integración o ampliación del seguimiento.

La decisión requiere un mapa de propiedad de datos: quién es autoridad de asset/revisión, tarea, aprobación, presupuesto e intento de generación. Evitar que una aprobación en un sistema quede desfasada en otro. Si se integra, definir IDs, mapeos, webhooks/polling, errores y reconciliación. Si se modifica, evaluar obligaciones y mantenimiento de Kitsu/Zou y componentes; AGPL no significa prohibición comercial ni permite concluir sin análisis que cualquier integración obliga a publicar toda Cinetic.

Fuentes: [presupuesto Kitsu](https://kitsu.cg-wire.com/guides/tracking-reporting/budget/), [Kitsu y licencia](https://github.com/cgwire/kitsu), [Zou](https://github.com/cgwire/zou), [plugins](https://github.com/cgwire/kitsu-carbon-plugin/blob/main/KITSU_PLUGIN_GUIDE.md). Evaluación funcional y de licencia, no dictamen jurídico ni aprobación de explotación.

## 6. Pesos abiertos y coste de alojar modelos

Separar cuatro licencias: aplicación, código de inferencia, pesos y material/voz de entrada. El código Apache o MIT de una herramienta no cambia las condiciones de sus modelos y assets. LTX Studio cerrado, LTX Desktop y LTX-2.5 son productos/capas distintos. LTX-2.x usa licencia propia y un umbral empresarial; Wan requiere revisar el checkpoint concreto y sus componentes. HunyuanVideo 1.5 excluye UE, Reino Unido y Corea del Sur en su licencia pública: no es candidato local elegible en España bajo esas condiciones. Un endpoint alojado requiere comprobar su propio contrato. La licencia de pesos LTX fue enmendada el 11/11/2026 y exige acuerdo comercial en los supuestos previstos para entidades con ingresos anuales de al menos 10 M USD, agregando grupo. «Abierto» no significa coste cero ni elegibilidad para cualquier territorio o cliente.

Antes de comprar GPU: fijar tarea, checkpoint, resolución, duración, precisión, lote y SLA; medir memoria, tiempo de preparación/inferencia, rendimiento y fallos en hardware representativo. Un mínimo de VRAM anunciado no garantiza producción de un episodio bajo plazo. Para Zoopa, API autorizada inicialmente y workers propios opcionales reducen una compra prematura.

Coste propio por segundo útil = amortización o alquiler + electricidad + operación/mantenimiento + horas de preparación/revisión + intentos descartados, dividido por segundos aprobados. Comparar con API usando el mismo dataset, calidad exigida y presupuesto, incluyendo colas, límites y acabado. No se presentan importes de hosting ni ahorro porque no se han medido cargas ni inventariado el servidor.

Fuentes de elegibilidad: [LTX licencia](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x), [Wan](https://github.com/Wan-Video/Wan2.2), [Hunyuan](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5). Alcance y versiones auditadas en 08; revisar términos de nuevo antes de implementación/contratación.

## 7. Piloto de decisión, con puertas de salida

1. **Auditar patrimonio actual:** recibir código Cinetic, guion real, inventario/permisos, voces y paquete Premiere; localizar ejecutor TCF si aparece. Medir baseline y conservar copias. No sustituir algo desconocido a partir de la demo.
2. **Validar el plan con el equipo:** comparar reutilización, transformación y generación para una secuencia; reglas y coste por proyecto, necesidad de grabar y aprobaciones. Decidir qué comportamiento es requisito antes de elegir framework.
3. **Comparar base parcial:** ensayar el mismo contrato con OpenMontage y con seguimiento Kitsu/Zou o núcleo mínimo propio. Primero revisión de licencia y diseño; ejecución solo dentro de la fase y presupuesto autorizados. No es necesario construir tres productos completos.
4. **Probar operaciones críticas:** dos usuarios, cambio simultáneo, timeout, coste desconocido, aprobación parcial, permiso revocado, servidor reiniciado y restauración. Herramientas falsas de proveedor para fallos; llamadas reales pequeñas para contrato/calidad.
5. **Probar Premiere:** importar paquete con vídeo/imagen/audio, handles, fps y trims; editar y reabrir en otra estación. No aceptar el mensaje «exportado» como prueba. Mantener comparación y pérdidas.
6. **Elegir por resultados:** aceptar una base si reduce esfuerzo total sin romper contratos; integrar piezas si el fork añade más coste del que ahorra. Registrar decisión, versión, responsables y plan de salida. Ensayo de episodio representativo antes de producción.

Puertas excluyentes: licencia sin aclarar, pérdida de medios/aprobados, acceso cruzado indebido, gasto no autorizado, imposibilidad de restaurar o resultado no editable conforme al contrato. Faltas remediables necesitan estimación y responsable; no se ocultan mediante una puntuación total alta.

## 8. Decisión pendiente del propietario y equipo

No se propone abandonar la experiencia de Charly ni comprar una plataforma por su demo. Se propone comparar antes de construir, conservar patrimonio y concentrar desarrollo propio donde los requisitos no están satisfechos. Mia Ortet coordina producto; Charly Fernandez, Carlos Ortet y Mer Canet validan casos. Sistemas y montaje deben confirmar despliegue e intercambio. El inicio de código sigue condicionado al cierre de investigación y las puertas del [paquete de producto](../docs/definicion-producto/README.md).

Conclusión de investigación: hay sistemas muy parecidos y bases parciales aprovechables; no está acreditada una solución lista que cumpla conjuntamente todos los requisitos de Zoopa. Eso es una brecha de evidencia y encaje que debemos probar, no una afirmación de exclusividad comercial ni una orden de construir desde cero.

## Componente editorial adicional: LTX Desktop

La revisión estática de v1.3.3, snapshot `2ab055b98f7590581c56f9e0b2ff55ac56d459b7` (23/11/2026), identifica [importador FCP7/FCPXML y exportador FCP7 XML](https://github.com/Lightricks/LTX-Desktop/blob/2ab055b98f7590581c56f9e0b2ff55ac56d459b7/frontend/lib/timeline-import.ts), bajo licencia Apache-2.0 de aplicación. Merece estudiar reutilización acotada. El [hook](https://github.com/Lightricks/LTX-Desktop/blob/2ab055b98f7590581c56f9e0b2ff55ac56d459b7/frontend/views/editor/useTimelineXmlExport.ts) fija 24fps/1920×1080 y omite adjustment clips; el importador agrupa audio coincidente como estéreo. Corregir y probar estos comportamientos forma parte del coste de adaptación. No se ha ejecutado ni demostrado ida/vuelta. No extender esta licencia Apache a los pesos LTX ni adoptar por ello toda la aplicación como servidor.
