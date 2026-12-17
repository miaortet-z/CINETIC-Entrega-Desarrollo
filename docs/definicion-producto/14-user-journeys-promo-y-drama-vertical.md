# CINETIC recorridos de usuario para promo de televisión y drama vertical

06/12/2026 · v1.0 · Propuesta UX pendiente de validación.

Cuatro recorridos conectados, 105 pasos. UJ01 y UJ02 cubren promo de concurso; UJ03 y UJ04 cubren un episodio de drama vertical. Cada paso recoge actor, click, entrada, decisión/respuesta y entregable. Los nombres de pantallas son propuestas; no capacidades implementadas.

## UJ01 Promo de concurso preparación y aprobación

Responsable: Directora de producción con realización y postproducción

Entrada: Proyecto sin crear y guion técnico incompleto disponible

Salida: Paquete de producción aprobado con alcance y gasto autorizados

### UJ01-01 Pulsar Nueva producción

Actor: DP · Fase: Alta

Entrada o upload: Nombre provisional Última llave y cliente de ejemplo.

Decisión y sistema: Se abre un proyecto vacío. No hereda costes, derechos ni estilo de otro cliente.

Entregable: Borrador de proyecto PROMO01.

### UJ01-02 Seleccionar Promo concurso en Formato

Actor: DP · Fase: Alta

Entrada o upload: Duración principal 60 s; piezas 30 s y 15 s; 16:9.

Decisión y sistema: Revisar la estructura sugerida y mantener separados formato editorial y perfil técnico.

Entregable: Formato de proyecto fijado a una versión.

### UJ01-03 Pulsar Guardar alcance

Actor: DP · Fase: Alta

Entrada o upload: Destino de emisión, idiomas y entregables solicitados.

Decisión y sistema: Elegir película final, proyecto Premiere con primer corte y medios. Los valores son requisitos del encargo.

Entregable: Alcance v1 y lista de entregas.

### UJ01-04 Pulsar Equipo y permisos

Actor: DP · Fase: Alta

Entrada o upload: Personas invitadas y sus roles del proyecto.

Decisión y sistema: Designar realización, DF, postproducción, montador y cliente; asignar quién aprueba y quién autoriza gasto.

Entregable: Matriz de autoridad propuesta para este proyecto.

### UJ01-05 Pulsar Subir guion técnico

Actor: DP · Fase: Entrada

Entrada o upload: promo_guion_v1.docx o PDF con texto; versión y autor.

Decisión y sistema: El sistema extrae secuencias, voz, acciones y duraciones; marca campos dudosos e incompletos.

Entregable: Guion importado como original inmutable.

### UJ01-06 Pulsar Revisar extracción

Actor: R · Fase: Entrada

Entrada o upload: Original y desglose extraído lado a lado.

Decisión y sistema: Corregir escena, intención, texto y duración. Confirmar las correcciones; la propuesta no modifica el original.

Entregable: Desglose corregido v1 con vínculo al guion.

### UJ01-07 Pulsar Añadir carpeta de materiales

Actor: DP · Fase: Entrada

Entrada o upload: Carpeta de rodaje, logos, fotografías y archivo; selección múltiple o arrastre.

Decisión y sistema: El sistema propone inventario, proxies y duplicados. Conservar originales y señalar archivos no leídos.

Entregable: Inventario con identificadores de assets.

### UJ01-08 Pulsar Importar permisos

Actor: DP · Fase: Entrada

Entrada o upload: permisos_assets.xlsx o CSV; cesiones y licencias adjuntas.

Decisión y sistema: Vincular cada fila con un asset. Datos ausentes quedan Pendiente; una licencia no se infiere de una imagen.

Entregable: Matriz asset uso territorio vigencia y evidencias.

### UJ01-09 Pulsar Tipos de material permitidos

Actor: DP · Fase: Entrada

Entrada o upload: Autorizar rodaje propio, archivo licenciado, grafismo e IA; límites de transformación.

Decisión y sistema: Guardar reglas propias del proyecto. Una imagen utilizable como referencia no queda autorizada como plano final.

Entregable: Política de materiales PROMO01 v1.

### UJ01-10 Pulsar Guardar tratamiento

Actor: R · Fase: Tratamiento

Entrada o upload: Tono, estructura, ritmo y reglas de realización; referencias opcionales.

Decisión y sistema: Fijar, por ejemplo, alternancia de acción y reacción humana. No aplicar el estilo true crime por defecto.

Entregable: Tratamiento de realización v1.

### UJ01-11 Pulsar Buscar referencias si faltan

Actor: R · Fase: Tratamiento

Entrada o upload: Descripción del tono y fuentes permitidas.

Decisión y sistema: El sistema lista candidatas, procedencia y uso propuesto. Buscar no equivale a comprar ni aprobar.

Entregable: Selección de referencias Pendiente de validar.

### UJ01-12 Pulsar Validar selección

Actor: R · Fase: Tratamiento

Entrada o upload: Candidatas vistas ampliadas; aceptación o motivo de rechazo.

Decisión y sistema: Solo referencias aceptadas pasan al tratamiento. Si ninguna sirve, volver a buscar o continuar sin ellas.

Entregable: Referencias aprobadas y descartes registrados.

### UJ01-13 Pulsar Guardar guía de fotografía

Actor: DF · Fase: Tratamiento

Entrada o upload: Cámara y óptica de referencia, luz, movimiento y color; archivos de look permitidos.

Decisión y sistema: Marcar qué es intención visual IA y qué corresponde a rodaje real. El DF mantiene la decisión.

Entregable: Guía fotográfica y fuentes de look v1.

### UJ01-14 Pulsar Guardar perfil de entrega

Actor: POST · Fase: Tratamiento

Entrada o upload: Especificación del medio y de las versiones; audio, color, títulos y subtítulos aplicables.

Decisión y sistema: Revisar compatibilidad de fuentes y salida. Si falta especificación, pedirla antes de cerrar el perfil.

Entregable: Perfil técnico v1 y preguntas abiertas.

### UJ01-15 Pulsar Proponer cobertura

Actor: R · Fase: Plan

Entrada o upload: Guion, tratamiento, inventario y reglas guardadas.

Decisión y sistema: El planificador propone qué usar, transformar, buscar, rodar o generar por plano; explica huecos del guion.

Entregable: Cobertura y alternativas por secuencia.

### UJ01-16 Pulsar Elegir alternativa de plano

Actor: R · Fase: Plan

Entrada o upload: Comparación de reutilización, transformación, rodaje y generación.

Decisión y sistema: Aceptar una vía por plano o pedir otra propuesta. Una escena sin cobertura queda visible como pendiente.

Entregable: Plan de realización editable v1.

### UJ01-17 Pulsar Definir objetivo y límites

Actor: DP · Fase: Plan

Entrada o upload: Presupuesto objetivo, fecha, horas disponibles y bolsa de pruebas autorizable.

Decisión y sistema: Separar horas humanas, modelos, créditos, voz, licencias, rodaje y revisiones. No convertir todo en tokens.

Entregable: Límites de coste y calendario propuestos.

### UJ01-18 Pulsar Calcular viabilidad

Actor: DP · Fase: Plan

Entrada o upload: Cobertura elegida, tarifas del proyecto y número de revisiones.

Decisión y sistema: Obtener rangos, supuestos, necesidad de grabar y dependencias. El cálculo no autoriza el gasto.

Entregable: Estimación v1 y calendario preliminar.

### UJ01-19 Pulsar Comparar planes

Actor: DP · Fase: Plan

Entrada o upload: Plan económico, plan de calidad y propuesta equilibrada.

Decisión y sistema: Elegir o devolver una alternativa. Si excede coste o fecha, ajustar cobertura antes de producir.

Entregable: Plan preferido con compromisos explícitos.

### UJ01-20 Pulsar Autorizar bolsa de pruebas

Actor: DP · Fase: Plan

Entrada o upload: Importe máximo y tareas de preparación concretas.

Decisión y sistema: Autoriza solo storyboard, muestras de imagen y voz necesarias para la revisión. No libera el lote completo.

Entregable: Autorización acotada de preparación.

### UJ01-21 Pulsar Generar storyboard de revisión

Actor: R · Fase: PPM

Entrada o upload: Plan preferido y referencias aprobadas.

Decisión y sistema: Consumir únicamente la bolsa autorizada; revisar imágenes clave y duración antes de presentar al cliente.

Entregable: Storyboard o animatic de propuesta.

### UJ01-22 Activar Preparar PPM

Actor: DP · Fase: PPM

Entrada o upload: Trece apartados, participantes, alternativas y preguntas.

Decisión y sistema: Elegir capítulos aplicables; justificar No aplica donde corresponda. Los copilotos preparan propuestas.

Entregable: Libro de PPM v1 en estado Borrador.

### UJ01-23 Pulsar Solicitar revisión del tratamiento

Actor: R y DF · Fase: PPM

Entrada o upload: Storyboard, casting, fotografía, arte y voces en sus versiones exactas.

Decisión y sistema: Cada especialista acepta o solicita cambios. Una pregunta requerida sin respuesta impide cerrar ese punto.

Entregable: Paquetes creativos listos para revisión del cliente.

### UJ01-24 Pulsar Aprobar propuesta en la PPM

Actor: C · Fase: PPM

Entrada o upload: Versión presentada y alcance de aprobación del cliente o agencia.

Decisión y sistema: Aprobar solo los temas asignados o pedir cambios con comentario. Aprobación parcial no cierra el conjunto.

Entregable: Decisiones de cliente con autor y versión.

### UJ01-25 Pulsar Cerrar reunión y preparar acta

Actor: DP · Fase: PPM

Entrada o upload: Puntos cerrados, pendientes, preguntas y responsables.

Decisión y sistema: Finalizar la reunión conserva pendientes. Revisar el acta; su preparación no la envía.

Entregable: Acta v1 y libro exportable.

### UJ01-26 Pulsar Autorizar plan aprobado

Actor: DP · Fase: PPM

Entrada o upload: Plan, presupuesto, calendario y aprobaciones vigentes.

Decisión y sistema: A1 plan y A2 tratamiento quedan cerrados solo para el alcance aprobado. Bloquear dependencias pendientes.

Entregable: Paquete PROMO01_BASE_v1 y trabajo liberado para UJ02.

## UJ02 Promo de concurso producción montaje y entrega

Responsable: Realizador y director de postproducción con producción y montaje

Entrada: PROMO01_BASE_v1 aprobado y bolsa de ejecución autorizada

Salida: Promo final y versiones con proyecto Premiere editable y medios verificados

### UJ02-01 Pulsar Abrir paquete aprobado

Actor: R · Fase: Preparación

Entrada o upload: PROMO01_BASE_v1 de UJ01.

Decisión y sistema: Comprobar versión, pendientes y alcance liberado. No usar una revisión de guion todavía sin aceptar.

Entregable: Espacio de trabajo asociado a la base aprobada.

### UJ02-02 Pulsar Asignar fichas a planos

Actor: R · Fase: Preparación

Entrada o upload: Personajes, presentador, localizaciones, atrezo y looks aceptados.

Decisión y sistema: Confirmar cada relación escena plano asset. Reutilizar una ficha común conserva continuidad sin duplicarla.

Entregable: Biblioteca y vínculos completos por plano.

### UJ02-03 Pulsar Configurar copilotos

Actor: R · Fase: Preparación

Entrada o upload: Directrices de realización, fotografía, arte y otras especialidades necesarias.

Decisión y sistema: Activar solo roles útiles; cada uno tiene responsable y versión de instrucciones. Ningún bot aprueba.

Entregable: Equipo de copilotos configurado para PROMO01.

### UJ02-04 Pulsar Preparar material de trabajo

Actor: POST · Fase: Preparación

Entrada o upload: Fuentes autorizadas y especificaciones del perfil.

Decisión y sistema: Crear proxies y derivados conservando originales. RAW real sigue siendo RAW; IA conserva su formato real.

Entregable: Medios de trabajo y relación con originales.

### UJ02-05 Pulsar Preparar imágenes clave

Actor: R · Fase: Imagen

Entrada o upload: Planos que requieren generación o transformación.

Decisión y sistema: Proponer prompts y referencias con su procedencia. Si una regla entra en conflicto, pedir decisión humana.

Entregable: Propuesta de keyframes con criterios aplicados.

### UJ02-06 Pulsar Aprobar imagen clave

Actor: R y DF · Fase: Imagen

Entrada o upload: Candidato ampliado y versión de ficha y tratamiento.

Decisión y sistema: Aceptar o pedir cambios concretos. Aprobar fotografía no autoriza por sí solo todos los consumos posteriores.

Entregable: Keyframes aceptados para los planos afectados.

### UJ02-07 Pulsar Solicitar ajuste

Actor: R · Fase: Imagen

Entrada o upload: Comentario sobre un candidato rechazado.

Decisión y sistema: Se estima el nuevo intento y conserva el candidato anterior; fuera de la bolsa se solicita autorización.

Entregable: Revisión propuesta o solicitud de gasto adicional.

### UJ02-08 Pulsar Autorizar lote

Actor: DP · Fase: Imagen

Entrada o upload: Planos, proveedor/modelo autorizado, coste estimado, límite y duración.

Decisión y sistema: Confirmar la ejecución concreta. Una alerta de presupuesto o material pendiente bloquea solo ese subconjunto.

Entregable: Lote autorizado con alcance y techo de gasto.

### UJ02-09 Pulsar Generar lote autorizado

Actor: OP · Fase: Imagen

Entrada o upload: Keyframes y parámetros revisados.

Decisión y sistema: La cola muestra progreso, coste y errores por plano. El sistema no convierte un resultado técnico en aprobación creativa.

Entregable: Candidatos de vídeo y registro de generación.

### UJ02-10 Pulsar Reintentar fallidos

Actor: OP · Fase: Imagen

Entrada o upload: Lista de tareas fallidas y consumo confirmado.

Decisión y sistema: Reintentar solo fallos aptos; comprobar si un trabajo ya terminó para evitar doble cargo o duplicados.

Entregable: Lote recuperado sin repetir los planos completados.

### UJ02-11 Pulsar Comparar versiones

Actor: R · Fase: Imagen

Entrada o upload: Candidatos, guion y directrices de cada plano.

Decisión y sistema: Revisar acción, continuidad, duración y artefactos; aceptar, rechazar o solicitar alternativa con motivo.

Entregable: Selección creativa por plano.

### UJ02-12 Pulsar Validar fotografía

Actor: DF · Fase: Imagen

Entrada o upload: Selección de R y observaciones del copiloto.

Decisión y sistema: Confirmar intención visual o marcar desviaciones. Una alerta del bot necesita criterio del profesional.

Entregable: Selección validada por el DF o tareas de corrección.

### UJ02-13 Pulsar Aprobar selección de secuencia

Actor: R · Fase: Imagen

Entrada o upload: Planos revisados, referencias y derechos vigentes.

Decisión y sistema: Cerrar A3 para esa secuencia. Un plano no aprobado conserva el bloqueo de su montaje definitivo.

Entregable: Selección A3 con versiones exactas.

### UJ02-14 Pulsar Abrir biblioteca de voces

Actor: POST · Fase: Audio

Entrada o upload: Narrador y locuciones previstas; voces autorizadas para este proyecto.

Decisión y sistema: Elegir voz existente o solicitar una nueva ficha con condiciones de uso. No heredar permisos de otro cliente.

Entregable: Reparto vocal de la promo.

### UJ02-15 Pulsar Aprobar muestra de locución

Actor: R · Fase: Audio

Entrada o upload: Texto, pronunciación y muestra generada dentro de la bolsa aprobada.

Decisión y sistema: Validar interpretación y texto antes de generar la locución completa. Si cambia el guion, abrir revisión.

Entregable: Muestra y texto de locución aprobados.

### UJ02-16 Pulsar Producir audio aprobado

Actor: POST · Fase: Audio

Entrada o upload: Voz vía ElevenLabs u otro adaptador autorizado; música y SFX con permisos.

Decisión y sistema: Generar o importar los stems y revisar el coste. La mezcla y los derechos siguen sujetos a revisión.

Entregable: WAV de voz música y SFX identificados.

### UJ02-17 Pulsar Crear proyecto y primer montaje

Actor: POST · Fase: Montaje

Entrada o upload: Guion, duraciones, planos A3 y audio seleccionado.

Decisión y sistema: El sistema debe crear un proyecto con secuencia y medios enlazados. El mecanismo Premiere requiere prueba técnica.

Entregable: Proyecto Premiere y primer corte editable propuestos.

### UJ02-18 Pulsar Abrir en Premiere

Actor: M · Fase: Montaje

Entrada o upload: Proyecto creado por CINETIC y medios accesibles.

Decisión y sistema: Verificar apertura y enlaces. Si hay que ensamblar manualmente el primer corte, el requisito no se cumple y se bloquea aceptación.

Entregable: Primera apertura verificada o incidencia técnica.

### UJ02-19 Pulsar Guardar como nueva revisión

Actor: M · Fase: Montaje

Entrada o upload: Ajustes manuales de ritmo, texto, transiciones y sonido en Premiere.

Decisión y sistema: Conservar el primer corte y guardar la revisión del montador sin sobrescritura por agentes.

Entregable: promo_montaje_v2.prproj y preview de revisión.

### UJ02-20 Pulsar Incorporar revisión de montaje

Actor: POST · Fase: Montaje

Entrada o upload: Proyecto o paquete de revisión, preview y medios nuevos.

Decisión y sistema: Verificar versión y enlaces; la integración de cambios debe probarse. No prometer ida y vuelta automática sin evidencia.

Entregable: Revisión v2 registrada y lista para aprobación.

### UJ02-21 Pulsar Aprobar corte

Actor: R y C · Fase: Montaje

Entrada o upload: Preview v2, comentarios por tiempo y alcance de las rondas.

Decisión y sistema: A4 cierra la versión de corte; cambios de estructura posteriores muestran su impacto antes de ejecutarse.

Entregable: Corte aprobado y lista de cambios cerrada.

### UJ02-22 Pulsar Enviar a acabado

Actor: POST · Fase: Acabado

Entrada o upload: Corte aprobado, originales, handles y referencias de color.

Decisión y sistema: Elegir acabado interno previsto o laboratorio externo. Comprobar conformado y medios antes de continuar.

Entregable: Paquete de VFX color y sonido con referencias.

### UJ02-23 Pulsar Aprobar color y sonido

Actor: DF y POST · Fase: Acabado

Entrada o upload: Versiones de etalonaje, mezcla y grafismo, con aprobación técnica y creativa asignada.

Decisión y sistema: Verificar coherencia y especificaciones del encargo; aceptar o devolver incidencias concretas.

Entregable: Versiones de acabado aprobadas.

### UJ02-24 Pulsar Preparar versiones de entrega

Actor: POST · Fase: Entrega

Entrada o upload: Corte y acabado aprobados; piezas 60 s 30 s y 15 s.

Decisión y sistema: Adaptar cada duración con revisión editorial; no recortar automáticamente una pieza aceptada sin validar su nuevo montaje.

Entregable: Másteres propuestos y proyectos de versiones.

### UJ02-25 Pulsar Ejecutar controles de entrega

Actor: POST · Fase: Entrega

Entrada o upload: Perfil del medio, másteres, subtítulos y proyecto editable.

Decisión y sistema: Comprobar imagen, audio, duración, rótulos, medios y apertura. Los umbrales vienen del perfil acordado; QC automático requiere implementación.

Entregable: Informe QC con incidencias y evidencia de apertura.

### UJ02-26 Pulsar Aprobar paquete final

Actor: R y DP · Fase: Entrega

Entrada o upload: Versión aceptada, QC cerrado y alcance comercial.

Decisión y sistema: R valida el resultado; DP autoriza el envío acordado. La vista del cliente excluye tarifas, secretos y notas internas.

Entregable: A5 y paquete PROMO01_ENTREGA_v1.

### UJ02-27 Pulsar Confirmar entrega

Actor: DP · Fase: Entrega

Entrada o upload: Destinatarios, archivos y mensaje revisados.

Decisión y sistema: Una acción explícita envía o publica según integración autorizada y registra el recibo. Preparar no equivale a enviar.

Entregable: Películas, proyecto Premiere, medios y registro de entrega.

## UJ03 Drama vertical definición del episodio y continuidad

Responsable: Realizador con directora de producción y director de postproducción

Entrada: Serie de ejemplo y guion técnico del episodio disponibles

Salida: Base de episodio aprobada con canon de serie congelado y plan autorizado

### UJ03-01 Pulsar Nueva serie

Actor: R · Fase: Serie

Entrada o upload: Título de ejemplo La llamada equivocada y carpeta editorial.

Decisión y sistema: Crear una serie o elegir una existente. No fusionar bibliotecas de clientes ni convertir un episodio en plantilla global.

Entregable: Serie DRAMA01 con espacio de episodios.

### UJ03-02 Seleccionar Crear formato propio

Actor: DP · Fase: Serie

Entrada o upload: Drama vertical; episodio ilustrativo de 90 s; principal 9:16.

Decisión y sistema: Duplicar una plantilla si ayuda y revisar estructura, gancho y cierre. Es una ampliación propuesta, no V1 acreditada.

Entregable: Plantilla editorial versionada de drama vertical.

### UJ03-03 Pulsar Guardar perfiles de salida

Actor: POST · Fase: Serie

Entrada o upload: Especificaciones de la plataforma, resolución, fps, zonas seguras, audio e idiomas.

Decisión y sistema: Separar estos perfiles del tratamiento artístico. Los valores se acuerdan; no presuponer calidad broadcast por resolución.

Entregable: Perfil técnico de serie y requisitos por versión.

### UJ03-04 Pulsar Guardar equipo y aprobaciones

Actor: DP · Fase: Serie

Entrada o upload: Responsables por serie y episodio, revisores y autorizador de gasto.

Decisión y sistema: Asignar R, DF, POST, M y quien acepta la entrega. Los roles del ejemplo no nombran aprobadores reales.

Entregable: Matriz de permisos por ámbito.

### UJ03-05 Pulsar Subir biblia de serie

Actor: R · Fase: Serie

Entrada o upload: biblia_serie_v1.pdf; arcos, tono, reglas narrativas y personajes.

Decisión y sistema: Extraer una propuesta de canon; señalar dudas y contradicciones para revisión, sin incorporarlas como hechos.

Entregable: Canon propuesto con fuente documental.

### UJ03-06 Pulsar Aprobar canon base

Actor: R · Fase: Serie

Entrada o upload: Fichas y reglas extraídas revisadas.

Decisión y sistema: Elegir qué rasgos son fijos y qué puede variar por escena. Una aprobación de serie no aprueba todos los futuros episodios.

Entregable: Canon de serie v1.

### UJ03-07 Pulsar Importar fichas y looks

Actor: R · Fase: Serie

Entrada o upload: Fichas de personajes, escenarios y vestuario de la serie; referencias opcionales.

Decisión y sistema: Vincular versiones y condiciones de uso. Si faltan imágenes, crear propuestas o buscar referencias para validar.

Entregable: Biblioteca de continuidad con pendientes visibles.

### UJ03-08 Pulsar Guardar tratamiento de fotografía

Actor: DF · Fase: Serie

Entrada o upload: Cámara y óptica de referencia, encuadre vertical, luz y color.

Decisión y sistema: Definir intención y restricciones de composición. La referencia de cámara no acredita captura física.

Entregable: Tratamiento fotográfico de serie v1.

### UJ03-09 Pulsar Crear biblioteca de voces

Actor: POST · Fase: Serie

Entrada o upload: Voz por personaje, idioma, muestra y autorización aplicable.

Decisión y sistema: Elegir voces del catálogo autorizado o proponer nuevas; clonar voz no se da por permitido por disponer de una muestra.

Entregable: Fichas vocales por proyecto.

### UJ03-10 Pulsar Nuevo episodio

Actor: R · Fase: Episodio

Entrada o upload: Identificador E03 y relación con episodios previos.

Decisión y sistema: Elegir la versión de canon que rige E03; no incorporar automáticamente futuras revisiones de la serie.

Entregable: Episodio E03 con base de continuidad fijada.

### UJ03-11 Pulsar Subir guion técnico

Actor: R · Fase: Episodio

Entrada o upload: E03_guion_v1.docx y notas del guionista, si existen.

Decisión y sistema: Extraer escenas, diálogo, acciones y duración. Mantener el guion original y marcar lagunas técnicas.

Entregable: Guion original y desglose de episodio.

### UJ03-12 Pulsar Confirmar desglose

Actor: R · Fase: Episodio

Entrada o upload: Tres escenas de ejemplo y sus beats narrativos.

Decisión y sistema: Corregir saltos, tiempos, intención y cobertura. Una propuesta creativa nueva se identifica y solicita validación.

Entregable: Desglose E03 v1 revisado.

### UJ03-13 Pulsar Añadir materiales y permisos

Actor: DP · Fase: Episodio

Entrada o upload: Carpeta de rodaje/fotos/documentos y listado de derechos, o declarar que no hay material utilizable.

Decisión y sistema: Inventariar lo que existe. Distinguir referencia, reutilización en plano final y transformación permitida.

Entregable: Inventario y matriz de usos de E03.

### UJ03-14 Pulsar Asociar estado de entrada

Actor: R · Fase: Continuidad

Entrada o upload: Estado aceptado al final de E02, si está disponible.

Decisión y sistema: Revisar ropa, objetos, localización, hora y conocimiento de personajes. Si falta E02 aprobado, registrar la incertidumbre.

Entregable: Estado narrativo y visual inicial de E03.

### UJ03-15 Pulsar Resolver alertas de continuidad

Actor: R · Fase: Continuidad

Entrada o upload: Contradicciones entre guion, canon y estado anterior.

Decisión y sistema: Elegir corregir, pedir aclaración o autorizar una excepción narrativa; justificarla. El copiloto no decide la excepción.

Entregable: Alertas resueltas o bloqueos identificados.

### UJ03-16 Pulsar Configurar copilotos del episodio

Actor: R · Fase: Continuidad

Entrada o upload: Directrices de realización, DF, vestuario y maquillaje heredables solo con aceptación.

Decisión y sistema: Seleccionar versiones aplicables a E03 y sus tareas. Desactivar especialidades que no aportan al encargo.

Entregable: Directrices efectivas del episodio.

### UJ03-17 Pulsar Proponer cobertura vertical

Actor: R · Fase: Plan

Entrada o upload: Desglose, reglas, fichas y restricciones de encuadre.

Decisión y sistema: Proponer planos, duración y técnica por escena; justificar cobertura de diálogo, reacciones, gancho y cierre.

Entregable: Plan de planos y alternativas de E03.

### UJ03-18 Pulsar Revisar plan por escena

Actor: R · Fase: Plan

Entrada o upload: Alternativas de material existente, transformación, rodaje o IA.

Decisión y sistema: Elegir la vía de cada plano y comprobar que cabe en 90 s sin perder intención. El número de planos es una propuesta.

Entregable: Plan editorial y técnico del episodio.

### UJ03-19 Pulsar Guardar objetivo de producción

Actor: DP · Fase: Plan

Entrada o upload: Coste objetivo de E03, horas, entrega, contingencia y rondas.

Decisión y sistema: Distinguir consumo por episodio y coste de preparar la serie. No repartir costes de forma oculta.

Entregable: Objetivo y límites del episodio.

### UJ03-20 Pulsar Calcular viabilidad del episodio

Actor: DP · Fase: Plan

Entrada o upload: Plan, tarifa humana, modelos autorizados, voces, derechos y revisiones.

Decisión y sistema: Mostrar rango de coste y calendario con dependencias. El modo 100% IA puede requerir preparación; no inventa rodaje.

Entregable: Presupuesto y calendario propuestos para E03.

### UJ03-21 Pulsar Revisar viabilidad técnica

Actor: POST · Fase: Plan

Entrada o upload: Plan de diálogo, audio, sincronía labial, fuentes y montaje.

Decisión y sistema: Identificar riesgos y pruebas necesarias. Si una función no está resuelta, registrar bloqueo y alternativa revisable.

Entregable: Informe técnico de preproducción.

### UJ03-22 Pulsar Autorizar muestras

Actor: DP · Fase: Plan

Entrada o upload: Bolsa limitada para probar rostros, encuadre, voz y sincronía.

Decisión y sistema: Definir muestras representativas y gasto máximo. Ningún bot puede ampliar esa autorización.

Entregable: Plan de pruebas acotado y autorizado.

### UJ03-23 Pulsar Revisar muestras del episodio

Actor: R y DF · Fase: Visual

Entrada o upload: Imágenes clave y muestras de interpretación creadas con la bolsa.

Decisión y sistema: Aceptar o devolver rostro, acting, encuadre, luz y voces antes de producir en volumen.

Entregable: Tratamiento visual y vocal de E03 para aprobación.

### UJ03-24 Pulsar Elegir revisión de preproducción

Actor: DP · Fase: Visual

Entrada o upload: Activar PPM del episodio o revisión abreviada del paquete.

Decisión y sistema: El canon aprobado se enlaza; solo cambios y decisiones nuevas requieren el cierre aplicable. No omitir revisiones pendientes.

Entregable: Agenda de revisión con apartados aplicables.

### UJ03-25 Pulsar Aprobar base del episodio

Actor: R y aprobador · Fase: Visual

Entrada o upload: Guion, canon, muestras, voces y variantes exactas.

Decisión y sistema: Cerrar A2 para ese alcance o pedir cambios. Aceptar el cierre narrativo no equivale a aceptar una película no producida.

Entregable: Base creativa E03 aprobada.

### UJ03-26 Pulsar Autorizar ejecución del episodio

Actor: DP · Fase: Visual

Entrada o upload: Presupuesto A1, base A2 y condiciones de rodaje o IA.

Decisión y sistema: Liberar solo trabajo apto y aprobado. Si el coste supera el objetivo, volver al plan antes de ejecutar.

Entregable: E03_BASE_v1 y relevo a UJ04.

## UJ04 Drama vertical producción postproducción y entrega del episodio

Responsable: Director de postproducción con realización producción y montaje

Entrada: E03_BASE_v1 aprobado con canon y presupuesto fijados

Salida: Episodio vertical entregado y continuidad de salida aceptada para la serie

### UJ04-01 Pulsar Abrir E03_BASE_v1

Actor: POST · Fase: Preparación

Entrada o upload: Guion, plan, canon, muestras y autorizaciones de UJ03.

Decisión y sistema: Verificar que todas las dependencias del lote usan la misma base. Una revisión nueva no sustituye la anterior sin aviso.

Entregable: Tablero de E03 con versión de trabajo identificada.

### UJ04-02 Pulsar Verificar medios y referencias

Actor: POST · Fase: Preparación

Entrada o upload: Originales y derivados, fichas, looks, voces y permisos vigentes.

Decisión y sistema: Detectar faltantes, caducidades y archivos dañados. Bloquear los planos afectados; mantener el resto independiente.

Entregable: Inventario técnico con incidencias accionables.

### UJ04-03 Pulsar Confirmar interpretación de diálogo

Actor: R · Fase: Audio

Entrada o upload: Texto aprobado, intención, pronunciación y voz por personaje.

Decisión y sistema: Ajustar indicaciones sin cambiar el sentido del guion. Si se propone texto nuevo, pedir revisión antes de producirlo.

Entregable: Guion de voz con direcciones de interpretación.

### UJ04-04 Pulsar Generar diálogo aprobado

Actor: POST · Fase: Audio

Entrada o upload: Voz autorizada de la biblioteca de E03; opciones y coste del adaptador ElevenLabs.

Decisión y sistema: Ejecutar dentro de la bolsa y registrar versión de texto, voz, proveedor y consumo.

Entregable: Tomas de voz WAV por intervención.

### UJ04-05 Pulsar Seleccionar tomas de voz

Actor: R · Fase: Audio

Entrada o upload: Alternativas de interpretación y su duración.

Decisión y sistema: Escuchar, aceptar o rechazar con motivo. La toma elegida orienta duración de plano y sincronía.

Entregable: Pista de diálogo seleccionada y versión cerrada.

### UJ04-06 Pulsar Revisar keyframes de escena

Actor: R · Fase: Imagen

Entrada o upload: Fichas, looks y composición 9:16 aplicables a E03.

Decisión y sistema: Comprobar rostros, vestuario, objetos y espacio para rótulos. No recortar después una imagen aprobada sin revisar el efecto.

Entregable: Keyframes de escena pendientes o aceptados.

### UJ04-07 Pulsar Validar luz y encuadre

Actor: DF · Fase: Imagen

Entrada o upload: Candidatos de imagen y tratamiento de serie.

Decisión y sistema: Revisar coherencia por escena; aceptar una excepción si procede, con motivo y ámbito de episodio.

Entregable: Keyframes validados por DF y trazabilidad del look.

### UJ04-08 Pulsar Autorizar lote de planos

Actor: DP · Fase: Imagen

Entrada o upload: Lista de planos y acciones de transformación o generación con estimación.

Decisión y sistema: Aprobar coste y alcance; si hace falta nueva captura real, abrir tarea de rodaje y conservar sus originales.

Entregable: Lote de ejecución autorizado para E03.

### UJ04-09 Pulsar Generar planos del lote

Actor: OP · Fase: Imagen

Entrada o upload: Keyframes aprobados, duración, diálogo y parámetros revisados.

Decisión y sistema: Mostrar progreso y candidatos por plano. Sincronía labial y continuidad deben revisarse, no darse por resueltas.

Entregable: Tomas de vídeo con registro por generación.

### UJ04-10 Pulsar Revisar toma con audio

Actor: R · Fase: Imagen

Entrada o upload: Candidato ampliado en reproducción normal y por fotograma.

Decisión y sistema: Revisar acting, acción, sincronía, manos, miradas y continuidad. Aceptar o devolver con comentario ligado al tiempo.

Entregable: Toma seleccionada o solicitud de corrección.

### UJ04-11 Pulsar Preparar corrección acotada

Actor: POST · Fase: Imagen

Entrada o upload: Defecto señalado y propuesta de regeneración, transformación o solución editorial.

Decisión y sistema: Conservar tomas aceptadas. Estimar coste nuevo y pedir autorización si afecta la bolsa o una base aprobada.

Entregable: Plan de corrección y dependencias afectadas.

### UJ04-12 Pulsar Aprobar selección de escena

Actor: R y DF · Fase: Imagen

Entrada o upload: Versiones corregidas y verificadas.

Decisión y sistema: Cerrar A3 por escena; una aprobación solo cubre las versiones indicadas y no los candidatos futuros.

Entregable: Selección de planos E03 para montaje.

### UJ04-13 Pulsar Crear proyecto y primer montaje

Actor: POST · Fase: Montaje

Entrada o upload: Orden de guion, planos A3, diálogo y duraciones aprobadas.

Decisión y sistema: Crear secuencia vertical y proyecto con medios enlazados. Debe poder abrirse ya montado; mecanismo técnico por validar.

Entregable: E03_primer_corte_v1.prproj y preview.

### UJ04-14 Pulsar Abrir proyecto en Premiere

Actor: M · Fase: Montaje

Entrada o upload: Proyecto generado y medios del servidor accesibles desde el puesto de edición.

Decisión y sistema: Verificar enlaces, duración, relación de aspecto y audio. Un XML que obligue a ensamblar manualmente no satisface el requisito.

Entregable: Apertura verificada o incidencia bloqueante.

### UJ04-15 Pulsar Guardar revisión de montaje

Actor: M · Fase: Montaje

Entrada o upload: Depuración humana de pausas, miradas, reacciones, ritmo y cliffhanger.

Decisión y sistema: Guardar v2 y conservar v1. Los agentes no sobrescriben el corte ni agregan planos por su cuenta.

Entregable: E03_montaje_v2.prproj y preview.

### UJ04-16 Pulsar Registrar revisión de Premiere

Actor: POST · Fase: Montaje

Entrada o upload: Proyecto o paquete de revisión, preview y medios nuevos.

Decisión y sistema: Identificar versión, cambios y posibles enlaces rotos. El mecanismo de intercambio requiere prueba; no inferir sincronización automática.

Entregable: Revisión v2 registrada en el episodio.

### UJ04-17 Pulsar Solicitar revisión editorial

Actor: R · Fase: Montaje

Entrada o upload: Corte v2 y comentarios por tiempo.

Decisión y sistema: Pedir aprobación al responsable asignado; si se cambia estructura, mostrar coste y dependencias antes de ejecutar.

Entregable: Paquete de revisión de corte.

### UJ04-18 Pulsar Aprobar corte del episodio

Actor: Aprobador editorial · Fase: Montaje

Entrada o upload: Versión exacta y resolución de comentarios.

Decisión y sistema: Cerrar A4 para montaje. Un rechazo vuelve a M con tareas concretas y las autorizaciones de cambio pertinentes.

Entregable: Corte E03 aprobado para acabado.

### UJ04-19 Pulsar Preparar conformado y audio

Actor: POST · Fase: Acabado

Entrada o upload: Corte aprobado, originales, stems, grafismos, handles y notas.

Decisión y sistema: Verificar correspondencia de medios y conservar formato/color real. Una conversión a EXR no crea RAW de sensor.

Entregable: Paquete de acabado verificable.

### UJ04-20 Pulsar Elegir ruta de color

Actor: DF · Fase: Acabado

Entrada o upload: Tratamiento, fuentes y referencias aprobadas.

Decisión y sistema: Elegir herramienta interna prevista o laboratorio. Registrar el intercambio y el retorno sin sustituir los originales.

Entregable: Versión de color pendiente de aceptación.

### UJ04-21 Pulsar Aprobar acabado

Actor: POST y DF · Fase: Acabado

Entrada o upload: Mezcla, color, VFX y grafismos revisados por los responsables asignados.

Decisión y sistema: Validar creación y técnica; devolver incidencias con referencia temporal y versión.

Entregable: Acabado E03 aprobado.

### UJ04-22 Pulsar Preparar subtítulos y versiones

Actor: POST · Fase: Entrega

Entrada o upload: Idiomas aprobados y perfil 9:16; subtítulos, texto incrustado o versiones limpias según encargo.

Decisión y sistema: Revisar texto, sincronía y zonas seguras. Cada adaptación cambia el paquete y requiere su revisión.

Entregable: Másteres propuestos, SRT/VTT y versiones limpias si se pidieron.

### UJ04-23 Pulsar Ejecutar QC y prueba de apertura

Actor: POST · Fase: Entrega

Entrada o upload: Perfil técnico, película, proyecto editable y medios.

Decisión y sistema: Verificar imagen, audio, títulos, duración, subtítulos y enlaces. Registrar resultados y fallos; no equiparar resolución con conformidad.

Entregable: Informe QC y evidencia de reapertura del proyecto.

### UJ04-24 Pulsar Confirmar continuidad de salida

Actor: R · Fase: Entrega

Entrada o upload: Estado final de personajes, ropa, objetos, lugar y tiempo al cerrar E03.

Decisión y sistema: Aceptar la ficha de salida y proponer lo que puede usarse en E04. No modificar el canon de serie de forma automática.

Entregable: E03_ESTADO_SALIDA_v1 y cambios propuestos al canon.

### UJ04-25 Pulsar Aprobar entrega del episodio

Actor: DP y aprobador · Fase: Entrega

Entrada o upload: Máster, QC cerrado, proyecto, derechos y revisiones resueltas.

Decisión y sistema: Cerrar A5 para la versión exacta. La aprobación de E03 no libera generación de E04.

Entregable: E03_ENTREGA_v1 y autorización de distribución.

### UJ04-26 Pulsar Confirmar envío del paquete

Actor: DP · Fase: Entrega

Entrada o upload: Destinatarios y archivos revisados.

Decisión y sistema: Envío explícito según integración autorizada; registrar entrega. Cualquier publicación en plataforma necesita su alcance asignado.

Entregable: Película final, editable, medios, documentos y recibo.

## Validación y límites

Los ejemplos de duración y formato son ilustrativos. A1–A5 son una representación UX propuesta; la matriz real se confirma por proyecto. Los agentes no aprueban ni autorizan gasto. La primera entrega conserva entrada desde guion técnico. Premiere, QC, conformado e integraciones de envío requieren prueba técnica. El documento Word contiene además roles, paquetes, excepciones, aceptación y decisiones abiertas.
