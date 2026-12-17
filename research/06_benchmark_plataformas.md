# Benchmark de plataformas: Higgsfield y sustitución de Magnific

**Corte de investigación: 29 de noviembre de 2026.** Investigación documental pública, sin crear cuentas, contratar servicios ni ejecutar generaciones. Se distingue **verificado documentalmente** (el fabricante describe una capacidad), **observado en Cinetic** (demo interna) y **no verificado** (no se encontró evidencia suficiente). «Verificado» no significa que hayamos medido su calidad, fiabilidad o coste efectivo. Las propuestas para Cinetic son criterios de arquitectura, no funciones existentes.

## 1. Resultado y decisión para Cinetic

Higgsfield constituye una referencia relevante de **dirección audiovisual asistida**, con superficies específicas para personajes, estilo, storyboard, ópticas, movimiento, edición localizada y automatización. Su amplitud actual excede la de un simple agregador de modelos. Sus índices oficiales describen productos y rutas, pero son inventarios estáticos y no contratos de disponibilidad: conviene contrastarlos con ayuda y guías de cada función. [Índice](https://higgsfield.ai/llms.txt), [índice ampliado](https://higgsfield.ai/llms-full.txt).

**Recomendación de diseño:** adoptar la claridad de sus controles, las referencias reutilizables y la iteración localizada; conservar en Cinetic el guion, las fichas, los looks, los identificadores de plano, las aprobaciones y el montaje. Integrar eventualmente proveedores mediante adaptadores sustituibles. Un canvas externo puede ayudar a experimentar; no debe ser el único registro de producción.

Magnific ya designa la plataforma creativa procedente de Freepik AI, además de su tecnología de mejora de imagen. La migración anunciada mantiene claves e integraciones de la API anterior. Por tanto, «eliminar Magnific» significa sustituir **coordinación, almacenamiento, ejecución y revisión hoy delegados en Spaces**, no solamente reemplazar un escalador. [Transición oficial](https://www.magnific.com/freepik).

## 2. Base de comparación: qué demuestra nuestro prototipo

Fuentes internas: [sistema actual](../docs/sistema-actual.md), [análisis de la demo](../docs/cinetic-sistema-actual-analisis-video.md), [capturas](../docs/referencias/cinetic-workflow-2026-11-20/README.md), [preguntas pendientes](../docs/preguntas-pendientes.md).

La demo muestra ingesta y desglose; fichas y looks; preparación de prompts por plano; creación de Spaces por secuencia; nodos de imagen con referencias y de vídeo con Kling 2.5; generación y posterior importación por lotes o individual. Cinetic conserva nomenclaturas, relaciones y versiones en su interfaz. No demuestra el mecanismo de conexión con Magnific, su API concreta, registro completo de costes/semillas ni el montaje final. El equipo confirma Premiere Pro como editor; el formato de intercambio sigue pendiente.

```mermaid
flowchart LR
  G[Guion técnico y referencias] --> C[Cinetic: desglose y fichas]
  C --> P[Prompt y referencias por plano]
  P --> S[Magnific Spaces por secuencia]
  S --> I[Generación de imagen]
  I --> V[Generación de vídeo]
  V --> R[Importación y revisión en Cinetic]
  R --> E[Premiere Pro: formato de enlace pendiente]
```

## 3. Mapa de Higgsfield y límites de verificación

| Superficie | Estado público comprobado | Aportación y precaución para Cinetic |
|---|---|---|
| Cinema Studio | Ayuda documenta versiones 2.5, 3.0, 3.5 y 4.0 | Dirección estructurada de escena; no confundir sus distintas versiones |
| Soul / Soul 2.0 | Generación de imágenes con variantes de control | Base estética y personajes; salida propietaria del modelo |
| Soul ID | Identidad entrenada; ayuda actualizada 11/11/2026 | Reutilización facial; identidad entrenada no exportable |
| Soul Cinema | Modelo de imagen independiente dentro de Soul | Fotogramas cinematográficos; no genera vídeo por sí mismo |
| DoP | Modelo propio de imagen a vídeo | Presets de movimiento/efectos; necesita imagen inicial |
| Keyframes | La ruta pública redirige a Popcorn | No contar automáticamente como producto independiente actual |
| Popcorn | Storyboards coherentes de hasta ocho imágenes | Previsualización de secuencia; no demuestra continuidad de una serie completa |
| Canvas | Ayuda operativa de nodos, colaboración y plantillas | Comparación de modelos y encadenamiento; cobro específico |
| Lipsync Studio y Audio | Ayuda diferencia voz, doblaje y boca animada | Encaja en un módulo de audio; no demuestra mezcla broadcast |
| Ads / Marketing Studio | Flujo de anuncios documentado; navegación muestra Ads Studio | No equiparar nombres comerciales sin comprobar contexto |
| Moodboard | Función de estilo documentada dentro de Soul 2.0 | La ruta existe; no demuestra biblioteca narrativa global |
| Video Edit / Editing Room | Ruta pública mínima; guía Editing Room del 21/11/2026 | Edición generativa de segmentos; no es evidencia de exportación de timeline |
| Mixed Media | Landing pública y catálogo empresarial | Transformación estética; documentación pública menos precisa |
| Motion | DoP, Kling Motion Control y Vibe Motion son trabajos distintos | Separar movimiento de cámara, actuación de referencia y grafismo |

Las fuentes de detalle se enlazan a continuación. La enumeración de rutas se apoya en el [índice público](https://higgsfield.ai/llms.txt); la [guía de elección de herramienta](https://higgsfield.ai/creator-hub/help-center/tools/which-higgsfield-tool-should-i-use) aclara la separación entre dirección de cine, anuncios, canvas y automatización.

## 4. Cinema Studio: dirección y evolución de versiones

La ayuda distingue: 2.5 incorpora hasta tres actores Soul Cast y ajustes de color; 3.0 trabaja con hasta nueve referencias y razonamiento de interacción física; 3.5 añade Elements, colaboración y AI Director basado en Claude; 4.0 amplía dirección y referencias. En 3.5, los parámetros globales de proyecto y los de cámara por plano son niveles separados. El director propone prompts para revisar; el humano pulsa generar. Elements almacena personajes, localizaciones y objetos y permite recuperarlos desde otros proyectos. Estas son declaraciones del fabricante, no una prueba de continuidad perfecta. [Ayuda de Cinema Studio](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio).

### Flujo documental de 4.0

1. Abrir Cinema Studio y comprobar la versión.
2. Incorporar referencias de sujeto, producto o lugar.
3. Elegir género, época y tempo.
4. Configurar cámara, óptica, apertura, movimiento, luz y paleta.
5. Describir acción y función de cada referencia en el prompt.
6. Generar, revisar y volver a iterar antes de incorporar el plano.

La guía del **27/10/2026** anuncia hasta 50 referencias, clips de hasta 30 segundos, audio nativo y salida web de hasta 1080p. Enumera cámara Modern/35mm/8mm/DV, cinco familias de ópticas, tres aperturas y más de 30 movimientos. La misma guía limita su ejemplo de API a 480p/720p: **no trasladar las especificaciones web a API sin comprobar el endpoint**. También indica acceso por MCP y API y facturación API separada. [Guía 4.0](https://higgsfield.ai/blog/cinema-studio-4-0-complete-guide).

### Lección para Cinetic

La ficha de plano debería mostrar valores legibles de realización, no obligar al realizador a escribirlos en prosa. Un perfil de género debe poder heredar estilo del cliente; un plano puede sobrescribirlo. Debe guardarse el valor solicitado y la traducción enviada a cada motor. «35mm», «log» o «apertura f/4» en un control generativo son instrucciones estéticas hasta verificar sus propiedades técnicas; no equivalen a captura física ni a color gestionado.

## 5. Soul, Soul ID, Soul Cinema y Moodboards

### Soul y Soul 2.0

Soul ofrece presets; Soul 2.0 combina prompt, preset o Moodboard, identidad Soul ID y paleta Soul HEX. Los Moodboards personales se construyen con referencias coherentes de estilo; el fabricante aconseja unas veinte imágenes o más sin caras. Los restringe a Soul 2.0. Soul HEX extrae colores de una imagen; no es un sistema de gestión de color. La ayuda publica lotes de una a cuatro imágenes y calidad 1.5K/2K. **Al adjuntar una imagen de referencia, el campo de prompt se desactiva**: no asumir simultaneidad libre de texto e imagen por el nombre «multimodal». [Ayuda Soul](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul-to-generate-images).

### Soul ID

Flujo: preparar 20–80 fotografías de una identidad, entrenar en plan de pago, nombrar el personaje y seleccionarlo al generar. Para uno inventado, se pueden producir primero retratos consistentes. La guía del **11/11/2026** contempla su paso a Seedance mediante Elements; no demuestra que el entrenamiento se transfiera sin cambios a todos los modelos del mercado. Reconoce deriva en ángulos o estilos extremos, una identidad por Soul ID y **ausencia de exportación del entrenamiento como archivo**. Los medios generados sí se descargan. [Ayuda Soul ID](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-create-and-use-a-soul-id-character).

### Soul Cinema

Es un modelo de **imagen** con estética cinematográfica integrada. Acepta Soul ID y Soul HEX, pero no presets ni Moodboards. Flujo: prompt de sujeto/escena/atmósfera, paleta e identidad opcionales, encuadre/calidad/lote, generación. Con referencia adjunta se pierde el prompt. Sus imágenes sirven como fotogramas iniciales para motores de vídeo. No confundir «Soul Cinema» con «Cinema Studio». [Ayuda Soul Cinema](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul-cinema).

### Implicación de continuidad

Una identidad facial no cubre vestuario por fecha, lesiones, atrezo, orientación espacial, cronología ni continuidad sonora. Cinetic debe conservar la distinción ya presente entre **rasgos fijos y looks** y añadir estados narrativos. Un entrenamiento externo será una representación derivada de la ficha, nunca su única copia. Para migrar: conservar imágenes fuente autorizadas, hojas aprobadas, vistas, descripción, versiones y relación de cada resultado con el conjunto utilizado.

## 6. Popcorn y Keyframes: storyboard antes de vídeo

La ruta [Keyframes](https://higgsfield.ai/keyframes) redirige a `https://higgsfield.ai/popcorn`; se registra como alias observado, no como prueba de retirada definitiva de toda funcionalidad de keyframes.

Popcorn produce secuencias de hasta ocho imágenes y admite hasta cuatro referencias. Flujo: entrada textual o imágenes, modo Manual para dirigir cada fotograma o Auto para expandir una idea, selección de formato, generación y revisión. Instadump es otra modalidad de fotos estilizadas. La ayuda distingue consistencia dentro de una secuencia frente a la identidad entrenada de Soul ID; propone usar imágenes Soul como referencia y animar después con Kling/Veo. Puede regenerarse un fotograma ajustando composición, luz o fondo. **No se acredita un animatic con audio, timing editable y timeline exportable por este hecho.** [Ayuda Popcorn](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-popcorn).

```text
Idea o escena → referencias aprobadas → storyboard de imágenes
                                      ↓ revisión narrativa
                 plano 001 | plano 002 | plano 003
                     ↓          ↓          ↓
                 vídeo A     vídeo B    vídeo C → montaje
```

**Mejora propuesta:** el storyboard debe seguir los IDs del desglose y conservar duración objetivo, diálogo, raccord, cobertura e intención. Una cuadrícula bonita no sustituye una planificación editable. Probar también escenas con dos personajes, contraplano, objetos manipulados y cambios de vestuario; son más representativas de Cinetic que una imagen aislada.

## 7. DoP y movimiento

DoP es un modelo propietario de **imagen a vídeo**. Flujo: subir/generar keyframe, escoger preset de cámara o efecto, describir escena, revisar configuración avanzada y generar. La ayuda indica duraciones de 3 o 5 segundos, semilla y pasos; presets combinables mediante Mix y catálogo accesible desde MCP. No se ha confirmado aquí disponibilidad de pesos ni una API equivalente para cada preset. [Ayuda DoP](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-dop).

Kling Motion Control realiza otra tarea: imagen de personaje más vídeo de actuación para transferir movimiento. Su ayuda recomienda cuerpo/manos visibles y referencia continua sin cortes, y anuncia 3–30 segundos a 1080p para 3.0 Motion Control. Kling 3.0 y 2.6 ofrecen audio nativo; las capacidades varían por variante. El encadenamiento de fotograma final e inicial ayuda a enlazar clips pero no garantiza raccord narrativo. [Ayuda Kling](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-kling).

El catálogo empresarial, actualizado **01/11/2026**, enumera **Vibe Motion** para motion graphics. La mera entrada de catálogo no permite atribuirle capas editables, keyframes numéricos, exportación After Effects o un modelo concreto. [Models & Routing](https://higgsfield.ai/enterprise-help-center/platform/ai-models).

**Diseño recomendado:** tres controles independientes en Cinetic: trayectoria de cámara; actuación/acción del sujeto; animación gráfica. Cada adaptador declarará cuáles admite, con su semántica. Un preset «orbit» no debe tratarse como una trayectoria 3D exacta si el proveedor solo ofrece condicionamiento generativo.

## 8. Canvas: ejecución visual e iteración

Flujo verificado documentalmente: canvas nuevo, nodo de texto, nodo generador con modelo, conexión de salidas, referencias y ejecución individual o encadenada; guardar como plantilla. Permite ramas paralelas y comparación, trabajo simultáneo y autoguardado periódico. La semántica de referencia cambia: una imagen conectada a Kling se trata como inicio; para identidad se crea un Element y se cita su etiqueta. Seedance requiere explicar el papel de la referencia. **Canvas consume créditos incluso cuando el plan ofrece generaciones ilimitadas en la web estándar.** [Ayuda Canvas](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-canvas).

```text
┌ Referencia personaje ┐   ┌ Localización ┐   ┌ Prompt ┐
└──────────┬───────────┘   └─────┬────────┘   └───┬────┘
           └─────────────┬───────┴────────────────┘
                  ┌─────▼──────┐
                  │ Imagen A/B │ ← comparación y selección
                  └─────┬──────┘
                ┌───────┴────────┐
          ┌─────▼─────┐    ┌─────▼─────┐
          │ Vídeo M1  │    │ Vídeo M2  │
          └─────┬─────┘    └─────┬─────┘
                └───────┬────────┘
                  revisión → edición → descarga
```

La vista de nodos es útil para especialistas, pero Cinetic debe ofrecer una vista de producción por secuencia/plano. Un nodo no es automáticamente un plano: puede ser una referencia, una transformación o una variante. Aprobar una salida no debe aprobar todas las ramas. Cambiar un nodo anterior debe marcar dependencias desactualizadas, mostrar impacto y pedir una decisión creativa antes de gastar regenerando.

## 9. Audio y Lipsync Studio

La ayuda separa Audio (texto a voz, cambio de voz y traducción) de Lipsync Studio (imagen/vídeo parlante). Flujo: material visual, texto o audio, modelo, plantilla de escena y generación. Publica opciones como Kling, Wan, Veo, Infinite Talk y Sync; las entradas y resoluciones difieren. Audio permite voces propias con permiso, entrega emocional y traducción a 18 idiomas. La página advierte que audio por MCP está disponible en Claude y no en ChatGPT: **la existencia de MCP no prueba paridad entre clientes**. [Ayuda de audio y lipsync](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-lipsync-voiceover-and-aspect-ratios).

Para Cinetic, el audio nativo sirve como referencia de sincronía o capa provisional. No hay evidencia examinada que acredite stems M&E, pistas aisladas de diálogo/música/efectos para cada motor, medición EBU R128, mezcla multicanal o entrega broadcast. Debe mantenerse el audio como producción propia: voz por personaje, derechos, pronunciación, variantes de idioma, sincronía, ambiente continuo, música, SFX y mezcla. Una regeneración visual no debería destruir una voz ya aprobada sin decisión explícita.

## 10. Ads y Marketing Studio

Flujos publicados: elegir plantilla y sustituir producto; URL de producto a anuncio; prompt libre con producto/avatar; referencia de anuncio para recrear estructura. Hay categorías Product Shot, Motion, UGC, TikTok, Ads, Posters y Marketplace. El fabricante reconoce variaciones de ritmo/voz y que editar un resultado de vídeo requiere regenerarlo; MCP dispone de un subconjunto de presets, no toda la biblioteca web. [Ayuda Marketing Studio](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-marketing-studio-to-create-video-ads).

**Aplicación a Cinetic:** perfiles de encargo con plantillas editables para promo, teaser, institucional, educativo o drama vertical; recoger ratio, duración, mensaje, audiencia, tono y restricciones. Las plantillas deben definir una propuesta de realización y entregables, nunca encerrar todos los géneros en un flujo UGC. Identificar el trabajo por su función y versión, porque el sitio utiliza nombres Ads Studio y Marketing Studio en superficies distintas.

## 11. Video Edit, Editing Room y Mixed Media

La ruta [Video Edit](https://higgsfield.ai/video-edit) no expone por sí sola instrucciones suficientes en acceso anónimo. La guía **Editing Room**, publicada **21/11/2026**, sí documenta una herramienta de vídeo a vídeo: carga de hasta diez minutos, segmentación automática, selección de momento, elección de herramienta, generación paralela, historial, comparación y exportación MP4. Incluye reemplazar persona, localización, ángulo, movimiento de cámara, iluminación y edición de zona pintada. Las operaciones actúan sobre segmentos de 2–15 o 2–30 segundos según herramienta; duración de carga y duración editable son límites distintos. [Guía Editing Room](https://higgsfield.ai/blog/higgsfield-editing-room).

Mixed Media anuncia escenas estilizadas de diez segundos a partir de vídeo: carga, preset, frecuencia/resolución y ajustes avanzados. La landing contiene textos repetitivos e inconsistencias entre «cuatro pasos» y cinco elementos; no permite reconstruir todos los parámetros ni el motor. No atribuirle control temporal exacto o composición multicapa a partir del eslogan «alternativa a After Effects». [Landing Mixed Media](https://higgsfield.ai/mixed-media-intro).

**Lección:** corregir una zona o intervalo aprobado suele ser preferible a regenerar un plano entero. Cinetic necesita historial por operación, comparación del original y resultado, máscara, intervalo, coste y dependencias. La reparación genera una versión derivada, nunca sobrescribe el original.

## 12. MCP, CLI y API: acceso programático no significa independencia

Higgsfield MCP utiliza la cuenta y créditos existentes, con autenticación y sin clave API; su endpoint público anunciado es `https://mcp.higgsfield.ai/mcp`. La ayuda lo distingue de la API comercial para desarrolladores y recuerda que MCP, CLI, Canvas y Supercomputer consumen créditos sin los ilimitados web. [Ayuda MCP](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp).

CLI + Skills se documenta para agentes de desarrollo, con tres funciones: generación, entrenamiento Soul y sesión de producto. Inicia sesión en la cuenta y conserva resultados en Assets; no es la API y se rige por términos de desarrollador. La guía permite escoger modelo expresamente. Se han leído instrucciones públicas: **no se ha instalado ni conectado ninguna herramienta**. [Ayuda CLI](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-access-higgsfield-via-cli).

El [portal oficial de API](https://open.higgsfield.ai/explore) fue accesible; el intento de `https://open.higgsfield.ai/llms.txt` no produjo contenido utilizable. No se ha validado un esquema completo de llamadas ni se ha invocado el servicio. El acceso mediante protocolo abierto resuelve integración; sigue habiendo dependencia de cuenta, catálogo, precios, políticas, disponibilidad y representaciones propietarias.

## 13. Exportación a Premiere, trazabilidad, largo formato y broadcast

Higgsfield publica plugins para Premiere Pro/After Effects y Resolve. La ayuda describe generación e inserción de medios en timeline, edición generativa, reencuadre, eliminación de fondo y escalado, con consumo de los créditos de cuenta. **Un plugin que inserta clips no acredita exportación de un proyecto completo, XML/AAF/EDL ni reconstrucción autónoma de montaje.** [Integraciones oficiales](https://higgsfield.ai/creator-hub/help-center/integrations/external-integrations-higgsfield).

| Necesidad de Cinetic | Evidencia pública examinada en Higgsfield | Conclusión |
|---|---|---|
| Guion y dirección | Director propone planos en 3.5 | Inspiración útil; comprobar guiones largos y revisiones |
| Personajes/lugares/props | Elements y Soul ID | No sustituye estados narrativos y looks propios |
| Montaje largo editable en Premiere | Plugin e inserción de medios | XML/AAF/EDL de producción completa: no verificado |
| Audio por departamentos | Audio/lipsync y audio nativo | Stems completos, mezcla y loudness: no verificados |
| Color técnico y máster | Controles estéticos y escalado | Gamut, transferencia, bit depth/códec y QC broadcast: no verificados |
| Semilla reproducible | Confirmada en ayuda DoP | No generalizar a todo el catálogo |
| Modelo y coste por operación | Historial de créditos documentado | No equivale a manifiesto de plano completo |
| Entrenamiento portable | Soul ID explícitamente no exportable | Riesgo de continuidad cautiva |
| Serie de episodios | Referencias reutilizables | No se midió consistencia entre capítulos |

**Requisito propuesto:** descargar y conservar medios originales con checksum y un manifiesto de cada intento: plano, versión de ficha/look, referencias, prompt humano y prompt expandido, proveedor, modelo solicitado/resuelto, parámetros, semilla si existe, job ID, fechas, coste estimado/real, derechos, revisión y salida. Si falta un campo, registrar «no disponible» y no inventarlo.

## 14. Créditos, precios y coste real

El Markdown oficial de precios está fechado **29/11/2026** y advierte que publica condiciones estadounidenses. Starter: 270 créditos y 19 USD/mes. Plus: 1.200 créditos, 40 USD el primer mes y después 59 USD/mes; oferta anual 360 USD. Ultra de 3.000 créditos: 79 USD el primer mes, después 129 USD/mes; oferta anual 480 USD. Son condiciones promocionales de Black Friday, no tarifas estables ni presupuesto para España. Las promociones acaban el 30/11/2026 a las 00:00 UTC. [Precios oficiales en Markdown](https://higgsfield.ai/pricing.md).

Los créditos de suscripción caducan al renovarse y no se acumulan; paquetes y recargas tienen una vigencia publicada de 90 días. El historial identifica modelo y créditos consumidos, pero puede no incluir actividad previa a habilitarse esa función. Cada reintento puede añadir coste. [Ayuda de créditos](https://higgsfield.ai/creator-hub/help-center/credits/how-credits-work).

**Cálculo propuesto:** coste por plano aceptado = suma de todas las generaciones, reparaciones, escalados y pruebas del plano + tiempo de revisión + almacenamiento/transferencia imputados. No comparar proveedores solo por precio del primer clip ni usar el coste marginal de una promoción «ilimitada» web para presupuestar automatización.

## 15. Magnific: qué aporta hoy y qué no debemos atribuir al prototipo

### Capacidades actuales de plataforma

Spaces es un lienzo de nodos con categorías de medios, texto, imagen, vídeo, audio, utilidades y diseño. Ofrece colaboración y conexión de archivos. Es un competidor directo de la capa de coordinación visual de Cinetic, no únicamente una colección de modelos. Su documentación no demuestra qué subconjunto ni qué versión usa nuestro prototipo. [Introducción a Spaces](https://www.freepik.com/ai/docs/introduction-to-spaces), [página Spaces](https://www.freepik.com/spaces).

Los nodos de medios admiten subida, activos previos y stock; una entrada de vídeo aporta puertos de imagen inicial/final. Esto explica cómo construir la cadena referencia → imagen → vídeo sin rehacer cargas. Es capacidad documental de Spaces, no confirmación del detalle de implementación interna de Cinetic. [Media nodes](https://www.freepik.com/ai/docs/media-nodes).

Los nodos de imagen documentan generación con referencias, lotes, seed según modelo, expansión y variaciones. Separan escalado Creative (Magnific, reinterpretación) de Precision (Clarity, fidelidad), con límites distintos. El editor de imágenes se describe como nodo terminal: guarda en biblioteca y no ofrece salida conectable directa. Algunas variaciones están en despliegue gradual. [Image nodes](https://www.magnific.com/ai/docs/image-nodes).

Vídeo: generación con puertos de prompt, inicio/final, referencias, movimiento o audio según motor; Video Combiner ordena clips; escalado con Topaz o Magnific. La documentación marca extracción de frames y otras funciones avanzadas como cambiantes y dependientes de modo avanzado/debug. La afirmación comercial «broadcast-ready» no es una certificación de especificación de entrega. [Video nodes](https://www.magnific.com/ai/docs/video-nodes).

### Trazabilidad y acceso

Magnific documenta exportación de metadatos CSV y PDF y mapa Lineage en planes Pro, Business y Enterprise. Incluye prompt, modelo, referencias, estilo, autor y fecha; exportación masiva en segundo plano. Antes de migrar un proyecto existente conviene solicitar ese material, cuando esté disponible en la cuenta. No asumir que incluya todos los parámetros o coste/seed sin comprobar sus campos concretos. [Metadata Export & Lineage](https://www.magnific.com/ai/docs/metadata-export-lineage).

MCP está documentado en planes de pago, con operaciones masivas y concatenación. Su modo automático **no devuelve explícitamente el modelo elegido**: hay que revisar la creación después o fijarlo. Siempre consume créditos, incluso si el mismo modelo es gratuito en Relax web. Es un motivo concreto para evitar selección opaca en la producción de Cinetic. [Magnific MCP](https://www.magnific.com/ai/docs/magnific-mcp).

Su API REST permite generación, edición, stock y audio. La ayuda describe claves y secreto de firma de webhook y auditoría por clave; remite a `docs.magnific.com` para esquemas completos. Puede servir como adaptador transitorio mientras se migra, pero conservarla como única ruta de modelos mantendría dependencia de agregador. [Magnific API](https://www.magnific.com/ai/docs/magnific-api).

Magnific también documenta plugin de Premiere para generar imagen/vídeo, explorar creaciones y stock, escalar, relight/restyle y cambios de cámara. No hay en esa página prueba de exportación del grafo Spaces como montaje Premiere reconstruible. [Plugin Premiere](https://www.magnific.com/ai/docs/adobe-premiere-pro-plugin).

## 16. Sustitución de Magnific pieza a pieza

Esta tabla es una **propuesta de transición**, no una afirmación de equivalencia visual o de integración ya hecha. Exige evaluar calidad, licencias y coste por tarea.

| Dependencia observada o documentada | Sustituto en Cinetic | Criterio de aceptación |
|---|---|---|
| Space por secuencia | Secuencia propia y grafo persistente de tareas | Reabrir sin la cuenta externa y conservar IDs |
| Nodos de prompt y enlaces | Prompt versionado y referencias tipadas | Mismo conjunto aprobado llega al adaptador |
| Generador de imagen agregado | Adaptadores de API por modelo/proveedor; opción autogestionada | Cambiar proveedor sin rehacer desglose ni biblioteca |
| Still a vídeo | Trabajo image-to-video con capacidades declaradas | Fotograma inicial correcto, duración/ratio y registro del intento |
| Kling 2.5 a través de Spaces | Adaptador de motor elegido por evaluación | Comparar misma escena y referencias, no cambiarlo a ciegas |
| Generación masiva | Cola propia, límites por proveedor, progreso, cancelación y reanudación | Reintentos no duplican medios ni cobros inadvertidos |
| Exploración en lienzo | Vista de planos y vista opcional del grafo | Realizador localiza pendientes sin navegar cientos de nodos |
| Historial de creaciones | Asset store y catálogo propios | Descarga íntegra, checksums, versiones y procedencia |
| Sincronización de resultados | Ingesta por job ID y asociación al plano | Detectar salida equivocada o referencia desactualizada |
| Mejoras de imagen/vídeo | Etapa opcional con motores intercambiables | Comparación y prueba de detalle inventado/flicker |
| Cadena de frames | Enlaces explícitos entre resultados aprobados | Cambiar plano anterior marca el dependiente para revisión |
| Audio y combinación | Departamentos de audio y timeline propios | Mantener pistas, stems y duraciones editables |
| Colaboración/roles | Proyecto Cinetic con permisos y aprobaciones | Autoría y aprobador visibles, conflictos controlados |
| Montaje/exportación | Timeline propia y paquete editable para Premiere | Apertura y relink reales verificados en Premiere |
| Créditos y selección automática | Presupuesto por trabajo y modelo explícito | Estimación antes del lote y conciliación después |

Para tareas autogestionadas, ComfyUI documenta envío de workflows a cola, `prompt_id`, consulta de historial y progreso por WebSocket. Esto permite evaluar un worker sustituible, **no convierte por sí solo a ComfyUI en gestor de producción**, ni garantiza que todos los modelos necesarios estén disponibles con licencia adecuada. [API de servidor ComfyUI](https://docs.comfy.org/development/comfyui-server/comms_routes).

Como ejemplo de ruta API externa sin usar Spaces, fal documenta envío a cola con ID y URLs de estado, resultado y cancelación. Sus opciones de timeout/reintento requieren gobernanza de Cinetic. **fal sigue siendo proveedor externo**: debe poder reemplazarse y no sustituir nuestro catálogo de activos. Esta observación acredita la viabilidad del patrón de adaptadores, no la disponibilidad de un modelo determinado ni equivalencia de precio. [Queue API de fal](https://fal.ai/docs/api-reference/inference-api/queue/submit).

```mermaid
flowchart TD
  B[Biblioteca Cinetic: fichas y looks versionados] --> P[Plano y propuesta de realización]
  P --> H{Revisión y presupuesto}
  H --> Q[Cola y grafo propios]
  Q --> A[Adaptador proveedor A]
  Q --> C[Adaptador proveedor B]
  Q --> W[Worker autogestionado]
  A --> R[Resultado, metadatos y validación]
  C --> R
  W --> R
  R --> S[Almacenamiento y catálogo Cinetic]
  S --> V{Aprobación del plano}
  V --> T[Timeline editable]
  T --> N[Paquete Premiere y verificación]
```

## 17. Qué replicar, mejorar y evitar

| Replicar | Mejorar para Cinetic | Evitar |
|---|---|---|
| Dirección de óptica, cámara y luz legible | Guardar intención, parámetros reales y capacidad del motor | Prometer simulación física por usar etiquetas de cámara |
| Referencias y Elements reutilizables | Ficha con estados, looks, cronología y biblioteca entre capítulos | Identidad de personaje solo dentro del proveedor |
| Storyboard coherente y variantes | Desglose con duración, diálogo, cobertura y edición por plano | Dar por aprobado un lote entero por una buena miniatura |
| Iteración regional/temporal | Versiones inmutables y comparación con criterio de aceptación | Sobrescribir original o romper audio aprobado |
| Canvas y ramas comparables | Vista guiada de producción más grafo experto | Obligar al usuario a administrar cientos de nodos |
| Director que prepara propuestas | Aprobaciones por rol y coste visible antes de ejecutar | Automatizar gasto y decisiones creativas sin visibilidad |
| Generación en el NLE | Timeline exportable con medios y manifiesto | Confundir inserción de clips con entrega editable completa |
| Catálogo multimodelo | Adaptadores y fuentes propias de continuidad | Mover toda la dependencia de Magnific a Higgsfield |

## 18. Pruebas para cerrar el benchmark operativo

Pendientes de una sesión autorizada con cuentas/material, fuera de esta investigación pública:

1. **True crime:** reproducir una secuencia aprobada del prototipo con personas, uniformes y referencias reales; medir aceptación, errores y coste total.
2. **Drama original:** dos personajes, plano/contraplano y manipulación de objeto; evaluar rostro, mirada, eje, vestuario, manos y estado del atrezo.
3. **Vertical:** misma escena adaptada a 9:16; revisar composición y actuación, no solo recorte.
4. **Híbrido:** reparar un intervalo de metraje real conservando duración, sincronía y el resto del plano.
5. **Continuidad larga:** repetir personaje/localización tras muchas secuencias y en un segundo capítulo, con cambio de look explícito.
6. **Intercambio:** abrir en Premiere una timeline con varios vídeos y pistas de audio, mover el paquete de carpeta y verificar relink, timecodes y edición.
7. **Salida técnica:** inspeccionar bit depth, primarias, transferencia, fps, códec, compresión, flicker y loudness; comparar con la especificación de entrega elegida.
8. **Portabilidad:** reconstruir una escena desde el paquete Cinetic con otro proveedor; documentar qué control se conserva y cuál se degrada.
9. **Trazabilidad:** relacionar cada salida aprobada con todos los intentos, entradas y facturación; ensayar reanudación tras fallo y cambio de referencia.

No se establecen rankings de calidad ni costes por minuto final sin esas pruebas. El principal diferencial defendible de Cinetic sigue siendo **la coordinación creativa y técnica de una producción completa**, con control humano y activos portables.

## 19. Fuentes y alcance

Catálogo completo con fechas y evidencia: [notas de fuentes del benchmark](01_fuentes.md). Las fechas que no aparecen en la fuente se identifican como «sin fecha visible», evitando usar la fecha de consulta como fecha de lanzamiento. Los documentos y páginas públicas son evidencia de oferta/documentación, no un ensayo independiente ni una auditoría contractual.

## 20. Reseñas y experiencias externas: contraste con límites explícitos

Estas fuentes complementan la documentación oficial; no se usan como autoridad del contrato API, licencia o norma.

- [TechRadar, Graham Barlow,16/06/2026](https://www.techradar.com/ai-platforms-assistants/i-watched-a-90-minute-ai-movie-made-in-just-two-weeks-and-hollywood-can-stop-worrying-for-now): relato de visionado de *Hell Grind*,90min, en evento al que acudió invitado por Higgsfield. Aporta observación externa de una película, pero duración/plazo anunciados no son una auditoría del workflow, presupuesto o QC. El texto conserva intervención humana en historia, montaje y selección. No prueba cine autónomo ni entrega editable de proyecto.
- [Creative Bloq, entrevista a Kévin Mendiboure sobre CATACOMBES](https://www.creativebloq.com/ai/how-a-filmmaker-turned-a-10-year-old-unmakeable-movie-idea-into-reality-with-ai), publicada en2026 y consultada29/11: testimonio directo de producción, no experimento controlado. El realizador identifica diálogo/contraplanos y eje como dificultades y describe montaje simultáneo a generación; declara3.229 generaciones y242horas. No se extrapolan esos datos a25min ni se convierten en tarifa.
- [Aliteq, reseña publicada08/11/2026](https://aliteq.com/higgsfield-review), pruebas de27/10,03/11 y07/11: el autor afirma ensayar en plan propio y publica muestras pequeñas, pero declara afiliación comercial. Su muestra de producto reporta4/10 clips utilizables; sirve para justificar medir descartes, no para establecer tasa de éxito general ni ranking. Los precios/contratos se verifican con fuentes oficiales; no se adoptan los de la reseña como vigentes.

Conclusión del contraste: existen piezas y experiencias reales de realizadores, pero no evidencian un sistema que resuelva automáticamente todas las fases de Cinetic. La evaluación debe observar montaje, revisiones, continuidad y trabajo humano además de la calidad de los mejores clips de una demo.
