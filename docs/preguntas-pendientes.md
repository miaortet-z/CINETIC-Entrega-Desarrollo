# Preguntas del prototipo estado tras las respuestas de Charly

Actualizado 30/11/2026. Preguntas iniciales del 29/11 y respuestas de **Carlos Fernandez (Charly), jefe de postproducción**, facilitadas por el propietario. [Análisis y consecuencias](respuestas-charly-2026-11-30.md), [original íntegro](referencias/respuestas-charly-2026-11-30/respuestas-originales.txt). Confirmación operativa no equivale a auditoría técnica completa. Se conservan IDs iniciales: el punto 8 del adjunto trata costes/tiempos, no responde a P08 de sincronización.

| ID / tema | Resuelto o aclarado | Qué queda pendiente |
|---|---|---|
| P01 Código y stack | Ruta actual [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), e40bc06 del 30/11 accesible; migración desde Zoopa-Xabi. Copia anterior del 12/11 leída: Python/FastAPI, SQLite, HTML/JS | Ruta del servidor, revisión desplegada, lectura completa de la copia nueva y auditoría |
| P02 Almacenamiento y copias | Carpetas de proyecto en servidor. Esquema leído incluye texto/entradas/versiones de prompts de imagen/vídeo. GitHub citado como copia por Charly | Cobertura efectiva de DB/medios/configuración, consistencia, retención y restauración |
| P03 Trabajo simultáneo | Casilla cambia de color y se bloquea durante generación de prompt; falta indicador de cambios recientes | Exclusión entre usuarios/procesos, conflictos en otros campos y reinicio; no dar por resuelta concurrencia |
| P04 Claude/ChatGPT | Claude Code dirige skills; ChatGPT manual para retoques. «5.6, razonamiento medio» declarado. Storyboard con ChatGPT es preferencia para uso eventual | Verificar denominación/configuración; API de esa tarea aún no implementada ni probada |
| P05 Captur41 | Charly no reconoce el término; no es componente operativo confirmado | Identificar origen de la mención comercial solo si aporta valor; retirado del flujo actual |
| P06 Magnific | MCP prepara workflows/Spaces; operador pulsa generación. Nano Banana 2 y Kling 2.5 habituales; otros con créditos. Modalidad ilimitada 720p/cupo rápido según equipo | Contrato/MCP efectivo, límites por operación y medición de coste/latencia/calidad; no asumir condiciones universales |
| P07 Trazabilidad | Ventana con tokens, tiempo y coste teórico de prompts; sin histórico de métricas según Charly. Seed visible de imágenes en Magnific | Acceso seed por MCP y captura automática; modelo/versión/inputs/consumo integral por generación |
| P08 Cambios solo en Magnific | La demo muestra avisos de discrepancia | Política completa de conciliación/conflicto e historial no respondida |
| P09 Estados | Verificado: comprobación interna del guion, no aprobación. Approved en Magnific: selección manual del equipo | Semántica diferenciada de Válido, autor/versión/autoridad y aprobación cliente |
| P10 Fotograma de salida | Start/End Frame delimitan acción dentro del mismo plano en modelos compatibles | Si existe operación distinta de encadenar un plano con el siguiente; no inferirla |
| P11 Invalidación | Sin respuesta: punto 11 del adjunto vacío | Qué cambios afectan prompts, generaciones, aprobaciones y trabajos activos |
| P12 Montaje y Premiere | **Montaje manual**, proyecto desde plantilla. Automática solo descarga, clasificación y nomenclatura | Versión Premiere/plantilla y contrato de nueva exportación editable; no hay XML de montaje actual confirmado |
| P13 Audio y entrega | Voz aportada por True Crime, música/SFX Artlist en Postpo; mezcla/color/finalización en cliente. HD de Postpo y upscale 4K del cliente | Ruta 720p a HD, formatos/fps/color/loudness y QC. ElevenLabs habitual de Zoopa se mantiene como contexto distinto |
| P14 Bibliotecas | Mapa de relaciones generado por capítulo; no reutilizar indiscriminadamente en otros | Separar entidades compartidas optativas del mapa local; validar antología y serie |
| P15 Coste y tiempo (añadido) | Sin coste integral calculado. Unas dos semanas estimadas para estructura tipo Ganaderos; Sancho incorpora más grafismo y requisitos | Baseline medido, horas por rol, esperas, descartes, gasto de agente/medios y acabado externo |

## Siguientes datos concretos

Auditar e40bc06 y compararlo con servidor y acceder a un proyecto autorizado; verificar restauración; responder P08/P11; documentar perfil de entrega y transformación 720p/HD/4K; asignar grafismo y responsables de validación; medir un capítulo real. Las preguntas que el vídeo no resolvía se conservan en su análisis con enlace a esta actualización.
