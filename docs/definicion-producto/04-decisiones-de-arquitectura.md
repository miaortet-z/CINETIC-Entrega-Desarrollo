# Decisiones de arquitectura

29/11/2026. Registro inicial. La columna de estado diferencia requisitos aprobados de soluciones propuestas. Stack y reutilización del código siguen pendientes de auditoría. Referencia técnica: [modelo de datos](../../research/03_modelo_de_datos.md) y [migración](../../research/07_del_prototipo_al_nuevo_sistema.md).

| ID / estado | Decisión o propuesta | Alternativa y consecuencia | Evidencia necesaria para cerrar |
|---|---|---|---|
| AR01 / Requisito aprobado | Servidor local de Zoopa, dos usuarios iniciales y APIs externas autorizadas | Cloud completo u operación offline no son el objetivo inicial; no obliga a hardware GPU | Inventario de sistemas y política de salida de datos |
| AR02 / Propuesta | Backend modular y worker separado para trabajo largo; despliegue inicial sencillo | Microservicios desde el inicio añaden operación; ejecutar jobs en peticiones web acopla su vida a la conexión | Reinicio y recuperación de job; revisión de stack actual |
| AR03 / Propuesta que implementa principios aprobados | Identidades propias, revisiones y assets bajo control de Zoopa; selección/aprobación distintas del archivo | IDs o URLs de proveedor como única autoridad impiden portabilidad e históricos | Migrar y reabrir una secuencia con manifiesto completo |
| AR04 / Propuesta | Jobs persistentes con intentos, claves de operación, reserva de gasto y reconciliación | Reintentos ciegos pueden duplicar cargos; una cola en memoria pierde trabajo | Timeout, respuesta tardía y reinicio sin reenvío inadvertido |
| AR05 / Propuesta | Contratos por capacidad y adaptadores de proveedor | Un canvas externo como modelo central crea dependencia; un contrato demasiado genérico oculta capacidades | Misma tarea pasa por dos adaptadores con límites visibles |
| AR06 / Propuesta | Concurrencia por revisión y autorización por proyecto | Última escritura silenciosa pierde cambios; bloqueo global frena a ambos usuarios | Conflicto simultáneo, permisos de API y medios |
| AR07 / Requisito aprobado; mecanismo propuesto | Referencias opcionales: buscar candidatas y pedir validación humana antes de usarlas | Elegir automáticamente una imagen encontrada confunde pertinencia con aprobación y derechos | Caso sin referencias: procedencia, permiso de uso, aprobación y rechazo |
| AR08 / Resultado aprobado; mecanismo propuesto | Cinetic crea el proyecto Premiere con primer montaje editable. Mantener modelo editorial neutral y puente probado de creación del proyecto, población del timeline y enlace de medios | Un intercambio XML/OTIO aislado no satisface el requisito si deja crear/importar/ensamblar al operador. Evaluar integración soportada; no fijar ingeniería inversa de .prproj como base | Creación automática, apertura, depuración y guardado en Premiere real; regenerar propuesta sin pisar el montaje humano |
| AR09 / Propuesta | Agentes creativos producen propuestas estructuradas; servicios aplican permisos, validaciones y transiciones | Un chat como único estado dificulta auditoría y recuperación | Acciones no autorizadas rechazadas aunque las sugiera un agente |
| AR10 / Pendiente | Reutilizar, adaptar o sustituir implementación existente por módulo | Ni reescritura total ni conservación total justificadas sin código | Ejecutar proyecto actual, inventariar dependencias, datos y pruebas |
| AR11 / Recuperación requerida; solución propuesta | Inventario y cobertura alimentan propuesta de escaleta antes de generar; perfiles de realización configurables | Generar todos los planos ignora material existente; reglas TCF rígidas impiden otros formatos | Plan cambia de forma explicable al incorporar material real y conserva aprobados |
| AR12 / Requisito confirmado; diseño propuesto | Biblioteca de voces por proyecto y adaptador ElevenLabs para práctica actual | Cuenta/proveedor no debe ser única biblioteca; voice ID no equivale a permiso ni a archivo propio | Dos proyectos conservan sus voces; toma y texto versionados; revocación y fallos visibles |
| AR13 / Capacidad requerida; solución pendiente | Planificación global por guion/materiales/permisos, reglas de sucesión y objetivos totales de coste/tiempo; crear derivados como tareas explícitas | Selección aislada por escena no garantiza estilo ni viabilidad del conjunto; decidir técnica tras ejemplos validados | Conflicto de alternancia, transformaciones aptas y objetivo imposible explicados antes de ejecutar |
| AR14 / Requisito confirmado; solución propuesta | Presupuesto versionado por partidas/unidades y aprobaciones como registros por revisión que habilitan acciones | Un total sin unidades o una aprobación global de chat no permite controlar gasto ni cambios | Previsión conciliable con reales, aprobación parcial y cambio de cliente que bloquea solo dependencias |

## Contratos mínimos para diseñar módulos en paralelo

- **Documento/importación:** original y hash, fragmento/página de origen, plano propuesto, referencias vinculadas y errores revisables.
- **Referencia candidata:** fuente/URL o ubicación interna, autor si consta, fecha de acceso, derechos conocidos o desconocidos, copia permitida, motivo de pertinencia, entidad/look/plano objetivo y aprobación de revisión. Una miniatura de búsqueda no demuestra permiso de reutilización.
- **Inventario/cobertura/escaleta:** recurso único y tipo, disponibilidad, aptitud por uso, bloque de guion, duración estimada/medida, recurso propuesto, faltante, motivo y aprobación del plan.
- **Voz de proyecto:** ID interno, proveedor y voice ID, rol narrativo/personaje, idioma, muestras, autorización, modelo/ajustes, texto pronunciado, toma y revisión; sin credenciales en el registro exportable. No obliga a clonar voces.
- **Viabilidad/presupuesto:** revisión de plan, partida y tarea, horas/roles, modelo/proveedor, unidad y cantidad, tarifa/fecha, supuestos/rango, grabación requerida, coste estimado/aprobado/reservado/real/restante y dependencias de calendario.
- **Aprobación de producción:** revisión y paquete compartido exactos, etapa, alcance/subconjunto, responsable y autoridad, decisión/fecha/evidencia, condiciones y tareas habilitadas. Separar notas y costes internos del paquete de cliente.
- **Generación:** identidad de operación, inputs y revisiones fijadas, tarea/capacidad, adaptador, modelo y parámetros, semilla solicitada/devuelta o no disponible, presupuesto, ID remoto, intentos y estado.
- **Asset/selección:** ubicación propia, hash, metadatos medidos, origen, derechos, revisión, candidato elegido y aprobación explícita.
- **Corte/exportación:** orden, asset exacto, in/out, fps racional, audio disponible, medios y manifiesto de pérdidas. No modificar la secuencia humana anterior.

Son contratos conceptuales. Esquemas de API, tipos y tablas se concretarán tras revisar el código y aprobar las decisiones.

## Búsqueda y validación de referencias

Buscar primero en material y bibliotecas autorizadas del proyecto/Zoopa; ampliar a fuentes externas permitidas según la política acordada. Devolver candidatos con procedencia y dudas. El usuario valida correspondencia creativa y aptitud de uso antes de convertirlos en anclas de generación. El sistema no debe sustituir una referencia aprobada sin informar.

Si no hay candidato adecuado o los derechos son inciertos: bloquear ese uso, pedir material o proponer otra búsqueda. La generación de referencias originales puede ofrecerse como alternativa posterior explícita, sin presentarla como material encontrado ni imponer parecido factual inventado. Las fuentes de búsqueda concretas y su orden quedan por validar.

## Escaleta y realización recuperadas de la presentación TCF

La [presentación identificada por el propietario](../sistema-realizacion-tcf-recuperado.md) distingue escaleta narrativa de asignación visual. Mantener ambas capas: cada bloque conserva su función narrativa mientras su realización puede cambiar entre archivo, stock, imagen animada, vídeo IA, ilustración o grafismo. Guardar alternativas, motivo de elección/descarte, coste estimado y trabajo humano.

Una nueva disponibilidad de material, restricción de presupuesto o cambio de estilo produce una propuesta comparativa de plan, no una sustitución silenciosa. El plan aprobado fija las asignaciones y dependencias; su revisión no altera tomas ni cortes históricos.

## Precisiones del catálogo y estimación

El [análisis completo del HTML operativo TCF](../analisis-detallado-sistema-produccion-tcf.md) cuenta 73 códigos únicos frente a 77 anunciados. Antes de migrar: catálogo canónico versionado con aliases; campos separados de medio/origen/representación/tratamiento/proceso; tipos distintos de archivos, fragmentos y usos. Resolver prioridad entre vetos, recomendaciones de matriz y excepciones; mostrar conflictos en vez de elegir silenciosamente.

La propuesta de plan separa coste externo, esfuerzo humano y duración transcurrida; documenta tarifas y supuestos, contempla intentos/descartes y evita imputar repetidamente sesiones o assets compartidos. Si existe narración, usar duración medida; si cambia texto/voz, informar del impacto temporal. Estas son precisiones propuestas, pendientes de validación funcional y técnica.

## Cierre de cada decisión

Para aprobar una solución: registrar responsable, fecha, contexto, alternativas, consecuencias, prueba y enlace al resultado. Si cambia, conservar la decisión anterior como sustituida. No se contratan herramientas ni se fijan tecnologías por aparecer en la investigación.

## Formatos versionados

Requisito confirmado: catálogo de formatos y creación por usuario. Propuesta: entidad de plantilla/versiones separada de proyecto y perfil técnico, con referencia a la versión y ajustes explícitos. Cambios del catálogo no alteran instancias en curso. Reglas evaluables y mensajes de conflicto, sin imponer proveedor. Identidad/campos/almacenamiento por acordar tras auditoría. Ver F23 y [10 — Formatos](10-formatos-y-plantillas.md).

## Copilotos sin organigrama técnico rígido

Roles creativos configurables con contratos y versiones de directrices. Compartir contexto aprobado por ámbito y registrar entradas/propuestas/decisiones, no razonamiento privado. El servicio aplica permisos, presupuesto y aprobaciones; un agente no se concede autoridad. El runtime puede reutilizar workers/modelos, sin un microservicio o ejecución simultánea obligatoria por rol. Ver [11 — Copilotos](11-copilotos-creativos.md).
