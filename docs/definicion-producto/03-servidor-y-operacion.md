# Servidor y operación

29/11/2026. **Confirmado por el propietario:** servidor local de Zoopa, APIs externas autorizadas y dos usuarios simultáneos iniciales. Los objetivos numéricos adicionales son propuestas para acordar con sistemas; no son resultados medidos ni especificaciones de compra.

## Topología funcional propuesta

Navegadores en red local → servicio web/API central → base de datos y almacenamiento de medios propios. Un servicio de ejecución separado procesa trabajos largos y conecta con las APIs autorizadas. Las estaciones de Premiere consumen paquetes y medios accesibles con permisos. Cerrar el navegador no detiene una ejecución aceptada por el servidor.

Los componentes pueden convivir inicialmente en un único servidor: separación de responsabilidades no implica comprar varias máquinas ni desplegar microservicios. Las copias deben existir fuera del único volumen de producción. No se presupone GPU local para generar mediante API; la necesidad de GPU dependerá de modelos internos y transcodificación acordados.

## Requisitos operativos

| ID | Condición | Objetivo / forma de verificar |
|---|---|---|
| O01 | Dos usuarios simultáneos, con cuentas individuales | Confirmado. Dos sesiones editan/revisan/generan sin pérdida ni duplicación inadvertida |
| O02 | Servidor local con APIs externas autorizadas | Confirmado. Inventario de destinos, credenciales de servicio y política por proyecto antes de enviar material |
| O03 | Control de acceso en backend y medios | Lecturas, búsquedas, miniaturas y exportaciones respetan permisos; enlaces no conceden acceso permanente por sí solos |
| O04 | Persistencia y recuperación de jobs | Reiniciar servicio o cerrar sesión no pierde estados aceptados; conciliación antes de reintentar resultados remotos desconocidos |
| O05 | Credenciales y transporte | Credenciales fuera del navegador y del repositorio; rotación/revocación documentadas; TLS interno y acceso administrativo limitado, configuración a acordar con sistemas |
| O06 | Rendimiento de interacción | Propuesta: p95 ≤ 2 s para consultas y guardados habituales con dos usuarios, excluyendo transferencia de medios y generación; medir sobre episodio representativo y red acordada |
| O07 | Copia y restauración | Propuesta: RPO ≤ 1 h para metadatos y RTO ≤ 4 h para servicio y proyecto piloto. Cobertura de medios, volumen completo y retención por acordar antes de declarar servicio aceptado |
| O08 | Medios y derivados | Originales conservados, hashes y manifiestos; proxies y miniaturas regenerables; monitorización de espacio y bloqueo preventivo de nuevas tareas si no hay capacidad |
| O09 | Presupuesto | Límites por proyecto y reservas compartidas entre usuarios; contabilizar intentos y conciliar cargos. No prometer exactamente un cobro si el proveedor no lo garantiza |
| O10 | Observabilidad | Logs con IDs de proyecto/job/intento, cola, fallos, costes, latencia y capacidad; excluir secretos y limitar exposición de material sensible |
| O11 | Actualizaciones y soporte | Entorno de ensayo separado de producción; copia previa, migraciones comprobadas, procedimiento de rollback y responsable de incidencias |
| O12 | Conservación y baja | Política por proyecto: originales, descartes, copias, derechos y datos enviados fuera; borrado autorizado y registrado, con alcance y plazos explícitos |

RPO es la pérdida temporal máxima de datos aceptada; RTO es el tiempo objetivo de recuperación. No se aprueban por publicarlos aquí. La restauración debe verificar consistencia entre metadatos y archivos, no solo que arranque la base de datos.

## Voces y audio

ElevenLabs API es práctica habitual de Zoopa, mientras que en el encargo True Crime descrito por Charly la voz llega del cliente. Permitir incorporar ese audio sin generación ni gasto TTS adicional. Credenciales solo en servidor; IDs y configuración de voces separados de archivos de audio propios. Aplicar permisos por proyecto a biblioteca, muestras, texto y tomas; registrar autorización de uso sin asumir clonación permitida. Medir coste, latencia, volumen y concurrencia de voz en el piloto. Si una voz deja de estar disponible, conservar audios aprobados y mostrar la incidencia; no sustituir identidad vocal automáticamente.

## Dimensionamiento previo a comprar hardware

Sistemas debe inventariar CPU, RAM, sistema operativo, volúmenes/NAS, capacidad útil, red, almacenamiento de copias y estaciones Premiere. Producción debe aportar proyectos activos, medios por episodio, candidatos por plano, duración/resolución/fps, retención y trabajos simultáneos. Dos usuarios no equivalen a dos generaciones simultáneas: las cuotas y el gasto fijan ese límite.

Medir un proyecto actual: bytes de originales + candidatos + proxies + paquetes + históricos; multiplicar por proyectos retenidos y añadir margen acordado. Calcular copias por separado. Medir transcodificación y red antes de fijar CPU/RAM/GPU. No hay inventario suficiente para recomendar todavía un servidor concreto.

## Procedimientos mínimos antes del piloto

Alta/baja de usuario y proyecto; autorización de API y presupuesto; arranque/parada; consulta y reconciliación de job; proveedor caído; disco lleno; restauración; actualización/rollback; exportación portátil; incidente de acceso. Cada procedimiento necesita responsable, pasos, evidencia de éxito y escalado. Propietario del servicio y suplente pendientes de asignar.

## Evidencia y pendientes operativos de la entrevista

Charly menciona carpetas en servidor y GitHub como copia. Verificar cobertura de SQLite, medios y configuración y restaurar un capítulo: copiar código no acredita O07. Identificar ruta y revisión desplegadas, repo vigente Postpo/main/true-crime-ai-workflow, e40bc06 del 30/11, y copias anteriores. No transferir SQLite/JSON de un snapshot sin revisar migraciones y medios. El bloqueo visual de una casilla no cumple por sí solo O01/O04. Tratar credenciales/MCP de Magnific según operación efectiva y documentar el estado esperando clic humano si se conserva transitoriamente ese puente.
