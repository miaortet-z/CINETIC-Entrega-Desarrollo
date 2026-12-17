# Inventario de componentes y contrato UX

Versión 2.0 de diseño, 03/12/2026. Propuesta para validación de usuarios. No describe funcionalidades implementadas del nuevo sistema.

## Fundamentos

| Área | Regla |
|---|---|
| Color | Semántico: verde aprobado, azul en curso, morado revisión, ámbar bloqueo/advertencia, rojo rechazo/error, gris pendiente. Etiqueta y motivo obligatorios |
| Tipografía | Arial para interfaz; monoespaciada para IDs/timecode/versiones. 16 px cuerpo, 14 px controles y lectura habitual, 12–13 px metadata secundaria |
| Espaciado | Escala 4/8/12/16/24/32/48/64; no introducir valores de relleno arbitrarios por pantalla |
| Geometría | Esquinas rectas, borde de 1 px, foco visible de 3 px y sombras discretas de elevación |
| Densidad | Filas de 56 px por defecto, 44 px compactas y 68 px cómodas. Mantener el tamaño de texto crítico |
| Movimiento | Respuesta de 160 ms, recorrido de 8 s por paso, pausa y paso manual. Respetar reducción de movimiento |
| Jerarquía | Proyecto → episodio/capítulo → secuencia → plano → versión. La ficha de asset es compartida y puede vincularse a varios planos |

## Componentes

| ID | Elemento | Estados/variantes que debe cubrir la implementación |
|---|---|---|
| C01 | Botón | Primario, secundario, discreto, destructivo; foco, hover, deshabilitado y ocupado. La restricción explica el motivo |
| C02 | Icono y acción de icono | Retícula 24, etiquetas, área de interacción y nombre accesible. Evitar iconos solos en acciones críticas |
| C03 | Navegación lateral | Activo, inactivo, plegado; proyecto persistente; no confundir fase con pantalla |
| C04 | Cabecera y breadcrumb | Proyecto, secuencia/plano, búsqueda, rol y versión; truncado accesible |
| C05 | Tabs | Activa/inactiva, foco y teclas de dirección; panel asociado; no cambiar datos por navegar |
| C06 | Entrada de texto | Etiqueta, ayuda, requerido, solo lectura, válido, error y deshabilitado |
| C07 | Selector de formato/proveedor | Selección, vacío, búsqueda si es necesario y opción no permitida con motivo |
| C08 | Área de directriz/comentario | Multilínea, edición humana, versión y autor; conservar borrador local si se cambia de contexto |
| C09 | Checkbox/radio/switch | Etiqueta clara, teclado, mixto cuando corresponda. No representar tres conceptos con un único control |
| C10 | Búsqueda y filtros | Consulta, filtros activos, limpiar, ningún resultado y permisos; no ocultar filtros activos |
| C11 | Chip | Asset, tipo, versión, filtro o vínculo. Solo debe parecer pulsable si lo es |
| C12 | Tabla/matriz | Orden, selección, fila expandida, paginación/virtualización por decidir, vacío y error. Cabeceras persistentes y scroll de contenedor |
| C13 | Celda de tarea | Estado, responsable, versión, dependencia y comentario. Estado de ejecución separado de aprobación |
| C14 | Estado | Pendiente/en curso/en revisión/aprobado/rechazado/bloqueado/desactualizado. Texto más color; motivo y alcance disponibles |
| C15 | Miniatura/asset | Fuente y proporción conservadas, carga, archivo no visual, error, permiso y versión |
| C16 | Tarjeta de proyecto | Título, tipo, siguiente aprobación, responsable y resumen real; no inventar porcentajes |
| C17 | Ficha y looks | Rasgos, looks versionados, imagen base y apariciones. Cambiar la base no borra ediciones humanas silenciosamente |
| C18 | Inspector | Contexto seleccionado, relación con plano, evidencias y acción pertinente; cierre que conserva selección |
| C19 | Revisor de imagen/vídeo | Ajustar/tamaño real, zoom o desplazamiento, comparar, pausa, velocidad y timecode. No recortar información esencial |
| C20 | Comentario y actividad | Autor, fecha, versión, referencia temporal y resolución; distinguir humano/agente/sistema |
| C21 | Dialog | Título, alcance, acción y cierre, Escape, foco contenido y devolución al disparador |
| C22 | Alerta/error | Motivo, impacto y recuperación. Diferenciar error local, de proveedor, de permisos y de presupuesto |
| C23 | Aviso temporal | Confirmación no crítica; no sustituir evidencia duradera de una aprobación o gasto |
| C24 | Vacío | Motivo y siguiente paso; distinguir sin datos, sin resultados y sin permiso |
| C25 | Carga/progreso | Preparación, porcentaje solo si medido, indeterminado, pausa/cancelación cuando existan |
| C26 | Subida/inventario | Guion, carpeta, permisos y formatos reales; progreso, duplicados, fallo parcial y reanudación |
| C27 | Robot/avatar de copiloto | Especialidad y herramienta; tamaño mínimo, nombre, función y responsable humano |
| C28 | Directriz de copiloto | Original, propuesta, desviación, evidencia y decisión humana; sin aprobar ni gastar por el usuario |
| C29 | Aprobación | Versión, autoridad, alcance, evidencia, dependencias, límite de gasto, rechazo e invalidación |
| C30 | Cronograma/hito | Jerarquía, dependencias, estimado frente a real, calendario, responsable y revisión requerida |
| C31 | Mapa de relaciones | Escena/plano/asset, selección, foco, elemento compartido y navegación de vuelta a ficha |
| C32 | Presupuesto/horas | Objetivo, estimación, autorización, consumo, revisiones y dedicación humana; unidades explícitas |
| C33 | Cola/trabajo | Pendiente, en curso, error, bloqueado, reintento y cancelación; identidad e idempotencia por arquitectura |
| C34 | Selector de versiones | Origen/derivado, actual/aprobada/desactualizada, comparación y procedencia |
| C35 | Timeline | Pistas, corte, medios, voz, SFX y vínculos; no sustituye al proyecto Premiere requerido |
| C36 | Fotografía | Cámara/óptica/focal/diafragma/luz/movimiento y referencia; intención visual en IA |
| C37 | Color/fuentes | RAW cuando existe, formato/profundidad reales de IA, look separado, ruta interna/laboratorio |
| C38 | Entrega/QC | Perfil acordado, comprobaciones, versión final, faltantes y paquete con película/proyecto/medios |

El catálogo representa los componentes y los estados visuales centrales; la tabla define también variantes que deben completar las especificaciones de interacción antes de implementar. No todos los estados tienen todavía una pantalla dedicada.

## Layouts

L01 proyectos; L02 cronograma; L03 matriz de planos; L04 biblioteca; L05 relaciones; L06 revisión con inspector; L07 fotografía/color; L08 copilotos; L09 montaje/entrega; L10 operación del servidor. Los diez tienen composición HTML revisable en el catálogo. Las vistas densas priorizan el contenido; las decisiones se sitúan en el inspector o al final del contexto que afectan.

## Contrato para futuros agentes de frontend

1. Consultar requisitos aprobados y el documento del tema antes de construir. Este diseño no selecciona stack ni aprueba funciones nuevas.
2. Reutilizar tokens y semántica. Evitar estilos sueltos por pantalla y mantener la interfaz separada del look de la película.
3. Implementar cada componente con contenido, estados y navegación de teclado; demostrar vacío, error y recuperación cuando proceda.
4. No generar gasto ni alterar una versión aprobada por una acción que parece solo navegación o previsualización.
5. Incluir pruebas de aceptación del recorrido y de las restricciones relevantes; las imágenes de esta maqueta no acreditan backend.
6. Validar comprensión y densidad con Mia y usuarios responsables. Registrar resultados antes de cerrar G2-UX.

Pendientes: perfiles reales de permisos, datos de prueba representativos, accesibilidad con usuarios y tecnología de asistencia, validación de densidad con proyectos largos, comportamiento detallado móvil y selección de framework. Son trabajo de definición; no se pide una aprobación adicional para entregar el sistema de diseño solicitado.

## Ampliación v2: celuloide y PPM (03/12/2026)

Los componentes 01–38 proceden de v1; se añaden los siguientes patrones documentados. No implica implementación de todos sus estados en la aplicación.

| ID | Elemento | Contrato de diseño |
|---|---|---|
| 39 | Banner de celuloide | Recurso de marca con reserva de contraste; no fondo funcional; recorte por contenedor |
| 40 | Separador de celuloide | Altura 48–80 px, decorativo, oculto al lector de pantalla; parallax limitado, pausable/reducible |
| 41 | Cuadro de imagen | 16:9/4:3, grano conservado, pie/procedencia según uso |
| 42 | Agenda PPM | Trece temas configurables con estado textual y selección inequívoca |
| 43 | Presentación del copiloto | Robot, departamento, directriz y versión; autoridad humana visible |
| 44 | Alternativas de PPM | Opción activa/alternativa con condiciones; selección después de aprobar abre cambio |
| 45 | Matriz de aprobación | Requeridos y pendientes por apartado/versión; consulta sin acción de decisión |
| 46 | Pregunta requerida | Pregunta/respuesta, motivo y vínculo; sin respuesta impide cerrar |
| 47 | Cambio con impacto | Base anterior preservada, horas/coste/calendario estimados y aceptación pendiente |
| 48 | Libro y acta | Revisión compartida, cerrados/pendientes, responsables, siguiente paso; preparar/exportar separado de enviar |

Layout 11: [PPM](layouts/ppm.html). El mockup simula roles y datos en memoria; no demuestra seguridad, concurrencia ni aprobaciones auténticas. Fuentes, condiciones y límites funcionales en [definición PPM](../../definicion-producto/13-ppm-y-libro-de-preproduccion.md).
