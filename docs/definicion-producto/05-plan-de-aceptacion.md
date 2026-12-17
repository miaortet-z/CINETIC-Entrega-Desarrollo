# Plan de aceptación

29/11/2026. Propuesta de pruebas; **todas pendientes de ejecución**. Validadores designados por el propietario: Charly Fernandez, Carlos Ortet y Mer Canet. Falta asignar a cada uno sus responsabilidades y quién firma la aceptación global. Los especialistas técnicos necesarios se identificarán con ellos.

## Material y condiciones

Preparar una secuencia autorizada pequeña con personajes, looks, dos versiones y referencias incompletas; dos proyectos para probar aislamiento; dos cuentas concurrentes y una cuenta sin acceso; un episodio representativo de unos 25 minutos. Los contadores de la demo no se consideran verdad del dataset sin conciliar planos, referencias y BIS.

Registrar versiones del paquete/software, datos de prueba y hashes, hardware, red, versión de Premiere, adaptadores/modelos, configuración, presupuesto máximo, participantes y fecha. Simular fallos de proveedor en un entorno de prueba; ejecutar un conjunto real acotado para comprobar el contrato de cada API. No provocar fallos ni duplicar cargos en producción para probarlos.

## Matriz de pruebas

| ID | Requisitos / caso | Escenario | Resultado exigido y evidencia |
|---|---|---|---|
| A01 | F01 / UC06 | Dos usuarios guardan cambios compatibles y después el mismo campo desde la misma revisión | Compatibles conservados; conflicto explícito para los incompatibles; historial identifica autor y revisión |
| A02 | F01 / UC06 | Cuenta sin acceso consulta API, miniatura, búsqueda y exportación de otro proyecto | Acceso denegado en cada ruta; logs sin filtración de material |
| A03 | F02–F03 / UC01 | Importar guion acordado con BIS, referencia ausente y vínculo ambiguo; repetir importación | Sin pérdida silenciosa; original y mapeo conservados; duplicados revisables; conciliación del inventario |
| A04 | F03–F04 / UC02 | Cambiar look con tomas aprobadas y un job en curso | Impacto visible; sin gasto automático; históricos intactos; resultado tardío conserva sus inputs originales |
| A05 | F05, F08 / UC03–UC04 | Revisar una toma seleccionada y otro candidato | Modelo, prompt, parámetros, refs, derechos y coste/intentos trazables; semilla desconocida explícita; cambios no alteran la toma histórica |
| A06 | F06 / UC03, UC07 | Cerrar navegador y reiniciar worker durante el trabajo | Estado persiste y se concilia; sin nuevo envío ciego; resultado recuperado o incidencia accionable |
| A07 | F06 / UC03 | Timeout con respuesta tardía y dos usuarios agotando el mismo presupuesto | Estado desconocido distinguido de fallo; reserva evita exceso autorizado; conciliación documentada, sin garantía inventada de cobro externo |
| A08 | F07 / UC03 | Completar una tarea equivalente con dos proveedores autorizados | Sin cambiar IDs/biblioteca; capacidades y costes visibles; resultados revisados individualmente |
| A09 | F08 / UC04 | Aprobar una revisión mientras llega otra y cambiar la selección | Aprobación ligada a revisión exacta; nuevo candidato no sustituye aprobado; decisión y autor registrados |
| A10 | F09–F10 / UC05 | Pedir a Cinetic crear proyecto y primer montaje con medios seleccionados y narración disponible; abrir en Premiere, depurar, guardar/reabrir en otra estación y pedir nueva propuesta | Proyecto y timeline creados sin ensamblaje/importación manual del operador; medios enlazados; orden, cortes, duración y audio según contrato; mover/recortar/sustituir clips y ajustar audio funciona. Nueva propuesta conserva la depuración humana; faltantes/pérdidas explícitos. Ni carpeta de clips ni MP4 aplanado cumplen |
| A11 | F11 / UC07 | Restaurar proyecto desde copia en entorno limpio | Integridad de metadatos/medios/hashes y permisos; generación conciliada; exportación reabre; tiempos y pérdida frente a RPO/RTO acordados |
| A12 | F11 / UC07 | Simular disco lleno, proveedor caído y actualización fallida | Avisos accionables; datos existentes conservados; parada controlada de nuevas tareas y procedimiento de recuperación/rollback |
| A13 | F12 / UC00 | Guion sin referencias: buscar, rechazar, aprobar y después encontrar una candidata nueva | Cada candidata tiene procedencia/derechos conocidos o inciertos; sin generación dependiente antes de validación; rechazo respetado y aprobado no reemplazado |
| A14 | O01, O06 / episodio | Operar dos sesiones sobre episodio representativo con generación en segundo plano | Sin pérdidas ni bloqueo por generación; latencia y transferencia medidas contra objetivos acordados |
| A15 | V1 / piloto | Equipo completa recorrido desde guion con y sin referencias hasta Premiere | Salida aceptada creativamente; tiempo activo/total, coste de descartes y coste por minuto útil comparados con baseline |
| A16 | F13 / UC10 | Importar foto, vídeo, documento y audio; duplicado y derechos pendientes | Inventario conciliado con archivos; cobertura y huecos visibles; referencia no confundida con medio utilizable; tipo distinto de ID |
| A17 | F14 / UC11 | Proponer escaleta y comparar tres cambios: nuevo archivo apto, presupuesto reducido y dirección visual ilustrada | Alternativas y descartes explicados; coste y trabajo recalculados; narrativa conservada si solo cambia realización; duración estimada/medida diferenciada; sin regeneración ni sustitución automática de aprobados |
| A18 | F15 / UC12 | Crear bibliotecas en dos proyectos, asignar voz autorizada, generar y rehacer un fragmento | Aislamiento; voz/modelo/texto/ajustes/toma trazables; audio anterior conservado; error API no cambia voz; exportación de audio a Premiere verificada |
| A19 | F14, F19 / UC11, UC14 | Guion técnico incompleto, foto real y foto de documento aptas; comparar uso, animación y paneo | Huecos y propuestas diferenciados del original; tareas y derivados explícitos; duración y coste justificados; validación antes de ejecutar |
| A20 | F17 / UC13 | Perfil exige alternar animación con declaración; probar dos animaciones seguidas con/sin declaración apta | Detecta regla y alcance; propone solución o conflicto; no inventa testimonio factual ni omite regla silenciosamente |
| A21 | F18 / UC13 | Plan global con límites de dinero, esfuerzo y plazo; después imponer un objetivo imposible | Cálculo por conjunto y costes compartidos; alternativas comparables o inviabilidad explícita; sin gasto automático |
| A22 | F16 / UC10 | Asset con permiso de exhibición pero transformación no autorizada o desconocida; revocación posterior | Asociación verificable del manifiesto; impide uso no autorizado, muestra impacto y conserva historial |
| A23 | F20 / UC15 | Comparar dos planes con/sin grabación, horas de equipo, tokens y voz/vídeo; registrar consumos reales | Unidades y tarifas fechadas; rango/supuestos; preparación incluida; esfuerzo distinto de plazo; sin doble imputación; previsión conciliable con reales y restante |
| A24 | F21 / UC16 | Intentar generación masiva con estructura o imágenes clave pendientes; luego aprobación parcial y cliente sin respuesta | Solo tareas expresamente habilitadas y dentro de presupuesto; silencio no aprueba; parcial no libera otros elementos; revisión, autoridad y evidencia verificables |
| A25 | F21 / UC16 | Cliente cambia una imagen clave después de aprobar; comparar costes y avance independiente | Impacto, gasto hundido y adicional visibles; nueva autorización para dependencias afectadas; aprobados históricos preservados y trabajo independiente autorizado puede seguir |
| A26 | F22 / UC13 | Dos proyectos con distintos tipos permitidos, estilos y costes objetivo; modificar después una plantilla compartida | Propuestas respetan cada configuración y presupuesto autorizado; tipos no permitidos excluidos; revisión de plantilla no altera planes aprobados; inviabilidad explícita si no hay solución |
| A27 | UX01, UX03 | Validadores completan recorridos esenciales con datos representativos y volumen de episodio | Registro de tareas, errores y ayuda; comprensión de decisiones, coste y estados; objetivos de éxito acordados antes de sesión |
| A28 | UX02, UX04 | Revisar y operar componentes por teclado, foco, etiquetas, contraste y estados; verificar alternativas al color y arrastre | Criterios de accesibilidad comprobados, incidencias y correcciones; evidencia sobre implementación cuando exista, no solo bocetos |
| A29 | UX02, UX04 | Dos pantallas del mismo patrón desarrolladas en tareas distintas | Reutilizan componentes/versiones y semántica aprobados; variantes justificadas y comportamiento consistente |

Dirección de producto: Mia Ortet; reparto de aprobación funcional/técnica por acordar. A18 será obligatoria para la entrega que incluya F15; cerrar esa asignación antes de aprobar alcance V1.

F12 se define en [primera versión](02-primera-version.md). Si cambia el alcance, actualizar requisito, caso y prueba juntos.

## Comprobaciones adicionales derivadas del sistema TCF

En A16, conciliar tipos con archivos/usos y comprobar que un recurso puede cubrir varios planos sin duplicarse. En A17, representar un conflicto entre regla y matriz, un caso sin alternativa admisible y un asset compartido; exigir explicación y presupuesto sin doble imputación. En A18, cambiar texto o voz y verificar que la nueva duración informa del impacto en el plan, conservando audio y corte aprobados. Detalle y prioridad por validar con el equipo; no son resultados de pruebas ejecutadas.

## Métricas y decisión de aceptación

Medir fallos críticos, pérdida de cambios, accesos indebidos, gasto no autorizado, tiempo humano, espera, descartes, coste total de intentos, coste por segundo seleccionado y por minuto entregado. Comparar trabajos equivalentes con el proceso actual; registrar también acabado manual. No confundir una buena selección de clips con una producción terminada.

Propuesta de salida: todos los escenarios obligatorios aprobados; cero pérdidas de datos, accesos indebidos o sustituciones silenciosas de aprobados; sin defectos críticos abiertos. El umbral de mejora de tiempo/coste y los objetivos operativos deben acordarse antes del piloto. Una excepción aceptada necesita firmante, impacto y fecha de resolución; no puede ocultar que falta evidencia.

## Registro de ejecución

Por prueba: ID, versión/dataset, fecha, ejecutor, esperado/observado, resultado (pendiente/aprobada/fallida/bloqueada), enlace a logs/capturas/paquete, incidencia y revisor. La aprobación funcional del equipo y la verificación técnica son evidencias diferentes. Estado de A01–A38: **pendiente**.

## Escenarios añadidos tras las respuestas de Charly (30/11/2026)

Propuestas para acordar su obligatoriedad con el alcance V1; no pruebas ejecutadas.

| ID | Escenario | Resultado esperado |
|---|---|---|
| A30 | Crear dos capítulos de casos independientes y una serie que sí comparte un personaje | Bibliotecas locales aisladas; compartir solo una entidad/versiones autorizadas sin copiar todo el mapa ni sus aprobaciones |
| A31 | Dos operadores generan y editan, con bloqueos y actualización de registro | Bloqueo con ámbito/autor/estado explícitos y cambios recientes visibles; no depender solo del color ni perder cambios tras reconexión |
| A32 | Importar voz aprobada de cliente y material generado 720p para una entrega HD | No regenerar voz ni imputar gasto TTS; preservar resolución nativa, registrar transformación/upscale y verificar perfil de entrega; no etiquetar 4K nativo |
| A33 | Comparar ruta Magnific con paso manual y ruta API autorizada equivalente, si el piloto incluye ambas | Registrar espera humana/proveedor, gasto/plan/cupo, intentos y calidad de salida. No disparar automáticamente generación de pago para sustituir clic manual |
| A34 | Revisar grafismo con texto/insignia y recibir feedback cliente en dos rondas | Registrar validador y corrección por versión, no aceptar texto factual solo por buen aspecto; separar tiempo activo y espera del cliente para calcular viabilidad |

## Formatos ampliables (30/11/2026)

| ID | Escenario | Resultado esperado |
|---|---|---|
| A35 | F23/UC17: elegir cada formato inicial, duplicar uno y crear otro sin código; usarlo en dos proyectos con distintos estilos/assets/costes | Catálogo de nueve formatos disponible; formato propio guardado y reutilizable; versión/ajustes visibles; cada proyecto respeta su configuración y permisos |
| A36 | Modificar una plantilla compartida, aplicarla a un proyecto con corte humano y probar conflicto con assets o presupuesto | Proyectos existentes no cambian silenciosamente; comparación de impacto y validación; guion/aprobados/corte humano conservados; material privado no pasa al catálogo; conflicto explicado |

Ambas pruebas pendientes de ejecución y de concretar valores del catálogo con producto.

## Copilotos configurados con criterios de los creadores

| ID | Escenario | Resultado esperado |
|---|---|---|
| A37 | F24/UC18: configurar dirección/fotografía/vestuario/maquillaje y revisar el mismo plano con referencias y excepciones narrativas | Responsable/versión/ámbito identificados; cada propuesta aplica criterios pertinentes, señala incertidumbre y no inventa aprobación ni mezcla directrices de otro proyecto |
| A38 | Contradecir criterios de dos especialidades, cambiar una directriz con toma/corte aprobados y presupuesto limitado | Contradicción visible y escalada a humano; impacto/versión conservados; no regenerar, gastar ni sobrescribir el corte sin autorización |

Pruebas propuestas, no ejecutadas. Medir utilidad, desviaciones detectadas, falsas alarmas, horas y consumo adicional antes de atribuir ahorros o fiabilidad garantizada.
