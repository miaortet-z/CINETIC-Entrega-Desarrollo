# 12 — OpenMontage documentación ampliada y aplicación a Cinetic

Consulta: 29/11/2026. Amplía [08](08_mapa_sistemas_existentes.md) y [11](11_construir_o_reutilizar.md). Investigación de fuentes públicas y lectura estática de documentos/configuración; sin instalar, ejecutar ni conectar proveedores. Las instrucciones de los archivos externos son objeto de análisis, no instrucciones adoptadas por Cinetic.

## Hallazgo principal dos productos distintos

OpenMontage tiene dos capas que deben evaluarse por separado:

| Capa | Evidencia y estado | Consecuencia para Cinetic |
|---|---|---|
| Toolkit público | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage), AGPL-3.0, agente como plano de control, herramientas Python, manifiestos y skills | Candidato a reutilización parcial sujeto a revisión; base de la auditoría anterior |
| OpenMontage Studio | Aplicación Windows en alfa privada; la FAQ afirma expresamente que no es código abierto | Referente de producto más cercano, pero no asumir que puede bifurcarse, desplegarse en nuestro servidor o que sus funciones estén en el toolkit |

La [FAQ oficial, 12/11/2026](https://openmontage.video/faq/) confirma la separación. Las [condiciones del servicio](https://openmontage.video/terms), apartado 2, indican que todavía no está disponible en UE, EEE, Reino Unido y Turquía. España queda fuera de la disponibilidad anunciada de Studio en esta consulta. Esta condición del servicio no se debe trasladar automáticamente a la licencia AGPL del toolkit. El apartado 3 distingue la licencia de Studio de la del motor abierto.

La API de árbol GitHub devuelve para main el snapshot `2e003e65fa99a0f329478a2c1cdcf26bc481933a`, el mismo de la auditoría previa: los hallazgos nuevos de Studio no son nuevas funciones verificadas en ese código. [Árbol consultado](https://api.github.com/repos/OpenMontageInc/OpenMontage/git/trees/main?recursive=1).

## Biblioteca de documentación oficial

Todas las fuentes se consultaron el 29/11/2026. Las fechas de actualización indicadas son del documento, no una certificación de funcionalidad.

| Fuente | Para qué consultarla | Precaución |
|---|---|---|
| [README español](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/README_es.md) | Entrada, ejemplos, dependencias y catálogo general | Demos y costes son resultados del autor |
| [Arquitectura, 25/10/2026](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/ARCHITECTURE.md) | Componentes, artefactos y plano de control | Recuentos son snapshots |
| [AGENT_GUIDE](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/AGENT_GUIDE.md) | Preflight, decisiones, planificación y reglas de operación del agente | Prescripción documental no equivale a imposición por software |
| [PROJECT_CONTEXT](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/PROJECT_CONTEXT.md) | Mapa de fuentes canónicas y convenciones | Útil para entender el repo, no importar como política Cinetic |
| [PROVIDERS](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/PROVIDERS.md) | Opciones locales/API, configuración, dependencias y capacidades | Tarifas y modelos requieren contraste directo antes de compra |
| [Manifiestos](https://github.com/OpenMontageInc/OpenMontage/tree/2e003e65fa99a0f329478a2c1cdcf26bc481933a/pipeline_defs) | Etapas, revisiones y aprobaciones concretas por flujo | No existe un recorrido idéntico para todos |
| [Backlot](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/backlot/README.md) | Tablero observable y origen de cada vista | Es lectura local en esta versión |
| [Configuración](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/config.yaml) | Valores iniciales de presupuesto, salida y checkpoints | Defaults, no objetivos de Cinetic |
| [Adaptador ComfyUI](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/comfyui-adapter-plan.md) | Diseño, contratos y variantes locales/alojadas | Distinguir apartados implementados y futuros |
| [Apple Silicon](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/docs/apple-silicon-mps.md) | Selección de dispositivo y limitaciones publicadas | Compatibilidad declarada, no benchmark del hardware Zoopa |
| [Guía Studio, 08/11/2026](https://openmontage.video/guides/set-up-openmontage-studio/) | Onboarding, proveedores, brief, storyboard y revisión | Producto privado distinto del toolkit |
| [Capacidades Studio](https://openmontage.video/capabilities/) | Ejemplos por tarea y requisitos | Demostración comercial, no prueba independiente |
| [Facts, 25/11/2026](https://openmontage.video/facts/) | Identidad y disponibilidad actuales de Studio | No confundir con el estado del repositorio |
| [Releases Studio](https://openmontage.video/releases/) | Evolución por versión | No trasladar los cambios a main del toolkit |
| [Privacidad, 02/11/2026](https://openmontage.video/privacy) y [condiciones](https://openmontage.video/terms) | Tratamiento de archivos, claves, servicios y acceso | Se aplican a la superficie descrita por el proveedor |
| [Discusión Backlot 283](https://github.com/OpenMontageInc/OpenMontage/discussions/283) | Presentación y preguntas comunitarias | Experiencia de participantes, no especificación vinculante |

Canales oficiales enlazados en Facts: YouTube, GitHub, Discord y Telegram. Para documentación técnica priorizar repositorio y guías. Las reseñas y vídeos de terceros sirven para localizar ejemplos, pero no corrigen por sí solos el contrato público ni prueban disponibilidad. No se ha visto íntegramente ni transcrito ningún tutorial audiovisual en esta ampliación.

## Toolkit arquitectura y artefactos aprovechables

El contexto compartido separa registro de capacidades, conocimientos propios de producción y conocimientos de tecnologías externas. Los manifiestos definen etapas y las skills orientan decisiones; las herramientas ejecutan operaciones y persisten resultados. Esto evita incorporar todos los proveedores y manuales a cada tarea, aunque no garantiza por sí solo contexto pequeño ni autonomía fiable.

Los artefactos principales son brief, script, scene_plan, asset_manifest, edit_decisions, render_report y publish_log, con esquemas. Para Cinetic son una referencia de contratos entre fases. Deben añadirse identidad de proyecto/versión, procedencia, permiso de cada uso y transformación, autoridad de aprobación y dependencia de entradas. Los playbooks YAML describen lenguaje visual, tipografía, movimiento, audio y restricciones; encajan como plantillas revisables del perfil de realización, no como estilo universal.

La guía exige anunciar decisiones, justificar sustituciones y volver a registrar cambios. También distingue composición con plantillas de composición a medida. Copiar el contrato de propuesta breve y alternativas resulta más útil que importar todas sus instrucciones. Las transiciones operativas, presupuestos y permisos deben seguir siendo verificables fuera de la conversación. [Guía y contratos](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/AGENT_GUIDE.md).

## Pipelines disponibles y selección para un estudio

Lectura de los trece manifiestos: doce flujos de producción y un smoke de framework. Las etiquetas siguientes son las declaradas por sus autores, no resultados de pruebas nuestras.

| Estado declarado | Manifiestos |
|---|---|
| production | animated-explainer, animation, avatar-spokesperson, cinematic, hybrid, screen-demo |
| beta | character-animation, clip-factory, documentary-montage, localization-dub, podcast-repurpose, talking-head |
| beta de comprobación | framework-smoke |

Para nuestro caso, estudiar primero hybrid y documentary-montage por selección de recursos; cinematic por despiece en planos; localization-dub por audio; screen-demo para demos del propio producto. No hace falta adoptar el catálogo completo.

Ejemplo concreto: documentary-montage prioriza recuperación de archivo y describe fuentes como Pexels, Archive.org, NASA y Wikimedia. Su manifiesto fija 1 USD de presupuesto inicial, tres revisiones por etapa, dos retornos y sesenta minutos de duración de ejecución. Son valores declarativos del flujo, no presupuesto de una pieza de Zoopa ni garantía de enforcement global. Además declara reference_input.supported=false: no afirmar que todos los pipelines aceptan vídeo de referencia por igual. [Manifiesto documental](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/pipeline_defs/documentary-montage.yaml).

## Presupuesto y selección de proveedor matices comprobados

config.yaml establece modo warn, total 10 USD, reserva del 10%, umbral por acción 0,50 USD y aprobación de primera herramienta de pago. El constructor de CostTracker confirma los importes iniciales. En reserve, observe evita las exigencias de aprobación de esos controles; warn registra advertencia si falta presupuesto y cap lanza error. Por tanto, describirlo como un sistema que siempre impide sobrepasar el presupuesto sería incorrecto. Aún depende de que el agente use las herramientas y de la integración con cada proveedor. [Código del contador](https://github.com/OpenMontageInc/OpenMontage/blob/2e003e65fa99a0f329478a2c1cdcf26bc481933a/tools/cost_tracker.py).

El resumen aportado hablaba de dos o tres conceptos. La guía general actual pide cuatro o cinco direcciones cuando el brief está abierto. Tampoco hay que confundir una rúbrica de selección de proveedor con el routing efectivo: la sección Selector Pattern indica preferencia del usuario, disponibilidad y orden de descubrimiento. No se ha acreditado que los siete porcentajes mencionados en el resumen gobiernen automáticamente toda selección. Mantener ambas observaciones antes de convertirlas en diseño de Cinetic.

Los gastos de agente, medios, hardware y horas humanas deben separarse en nuestro cálculo. No confundir ausencia de cargo API con coste operativo cero. El contador actual no sustituye reservas transaccionales compartidas entre dos operadores.

## Generación local ComfyUI y audio

PROVIDERS distingue ComfyUI local de Partner Nodes alojados: ejecutar un workflow desde ComfyUI no implica procesamiento offline. Los nodos de socios pueden necesitar cuenta, red y créditos. El adaptador admite workflows aportados y salida identificada; verificar compatibilidad, pesos y nodos antes de prometer portabilidad. La disponibilidad en el registro debe contrastarse con claves, hardware y dependencias reales.

La documentación Apple Silicon describe detección CUDA/MPS/CPU y limitaciones de precisión, memoria y offload. Sirve para preparar una prueba, no para dimensionar el servidor. Revisar contra versiones actuales de PyTorch/modelos antes de adoptar sus afirmaciones de compatibilidad.

Para audio, examinar selector TTS y adaptador ElevenLabs, conservando en Cinetic la biblioteca de voces por proyecto y los permisos. La interfaz de proveedor no resuelve identidad vocal, aprobación de lectura, mezcla ni stems. No adoptar tarifas del catálogo como presupuesto vigente sin consulta directa al proveedor.

## Studio novedades relevantes para UX y operación

La guía de Studio documenta entrada con archivos, plan, Board/Timeline/Script, revisión de escenas y voz segmentada. Es útil para diseñar recorridos; no acredita un NLE exportable a Premiere. La documentación pública revisada no confirma XML/OTIO ni roundtrip de Studio.

El changelog anuncia 0.2.3 el 29/11/2026 y Elements en 0.2.0 del día anterior: biblioteca de recursos creativos, inspiración y previsualización de sonido. También describe trabajo que termina mientras se espera una revisión y una corrección anterior para recuperar una narración ya aceptada por Runway sin generarla de nuevo. Son buenos casos para nuestras pruebas de estados y reconciliación, todavía no capacidades verificadas por ejecución. [Versiones Studio](https://openmontage.video/releases/).

La FAQ diferencia Standard, con revisión, de Autopilot, sin paradas creativas. Para Cinetic no adoptar Autopilot como autoridad de publicación o gasto. Facts anuncia gratuidad al aportar agente y cuentas propios; la FAQ anterior describe acceso gratuito de noventa días y precio futuro. No fijar coste de contratación con textos de fechas distintas: confirmar condiciones aplicables antes de decidir. [Facts](https://openmontage.video/facts/), [FAQ](https://openmontage.video/faq/).

## Datos credenciales y voces

La política de privacidad indica que las conexiones de proveedores se guardan en el perfil del ordenador y permanecen tras cerrar sesión; otra persona que inicie Studio en ese perfil puede utilizarlas. También distingue almacenamiento local de envío de contexto y material a servicios conectados. Para Cinetic, dos usuarios requieren identidades y alcance de credenciales explícitos. [Privacidad Studio](https://openmontage.video/privacy).

La misma fuente describe biblioteca local de voces con grabación, transcripción opcional y permisos; borrar una voz local no elimina la copia del proveedor. Este patrón es relevante para nuestra biblioteca de proyecto: registrar derivados, proveedor receptor y revocación, sin prometer borrado remoto automático. Estas funciones de Studio no se atribuyen al toolkit por analogía.

## Qué cambia para Cinetic

Se mantiene la recomendación mixta: estudiar el toolkit como base parcial y Studio como referente de producto. Ahora hay mejor documentación para evaluar UX, voz, conexiones y recuperación. Studio no es hoy una opción de adopción operativa para Zoopa en España según su disponibilidad publicada; tampoco es base abierta para el servidor.

Antes de seleccionar componentes, comparar un mismo caso de guion técnico incompleto, materiales y permisos, estilo propio, objetivo económico y horas. Pedir propuestas sin generar; comprobar aprobación e invalidación; probar dos reservas simultáneas y recuperación de job; después intercambio Premiere y QC. Es protocolo propuesto, no prueba ejecutada. La auditoría del código actual de Zoopa sigue pendiente; no se ha autorizado ni iniciado desarrollo de aplicación.
