# CINETIC — Descripción del sistema actual (prototipo)

> Actualizado operativamente el 30/11/2026 con [respuestas de Carlos Fernandez (Charly)](respuestas-charly-2026-11-30.md). Las secciones comerciales históricas describen una visión más amplia que la implementación actual; no usarlas como catálogo de funciones disponibles. El análisis de la demo y las aclaraciones del equipo prevalecen para describir lo operativo.
> Fuentes de origen: presentación comercial de noviembre de 2026 y demostración del 20/11; respuestas del equipo y comprobación acotada de código del 30/11.

---

## Origen del prototipo
CINETIC automatiza el trabajo que Zoopa hace para **True Crime Factory**, una productora de true crime. Ese trabajo consiste en generar vídeos de unos **25 minutos** a partir de un **guion técnico que ya incluye imágenes de referencia**. Por eso el prototipo está muy ligado a ese caso:
- Parte de un guion técnico cerrado, no de una idea.
- Las referencias visuales vienen dadas.
- Los personajes y escenarios suelen tener que parecerse a hechos y personas reales.

## Alcance del nuevo sistema (a diferencia del prototipo)
El nuevo sistema debe ser **mucho más abierto y flexible**:
- **Cualquier género:** promos o teasers de futuros formatos televisivos, series de short drama o drama vertical, vídeos educativos, películas, vídeos institucionales, maquetas, etc.
- **Cualquier punto de partida:** desde un guion sin ninguna referencia visual hasta un guion técnico con referencias completas.
- **Libertad creativa:** no estar obligado a que personajes o escenarios se parezcan a algo real. Tiene que poder crear mundos y personajes originales y mantenerlos coherentes.

## 0. Estado operativo confirmado el 30/11/2026

- **Código vigente accesible:** [Postpo/main/true-crime-ai-workflow](https://github.com/ZOOPA-Smart-Agency/Postpo/tree/main/true-crime-ai-workflow), commit `e40bc0612bc7147f3f9c380f12efde336fc9f9fa` del 30/11/2026. Migración desde Zoopa-Xabi confirmada por el mensaje del commit; lectura completa y comparación con servidor pendientes. Copia anterior del 12/11 leída parcialmente: Python/FastAPI, SQLite y HTML/JavaScript; confirmar el estado de la nueva revisión mediante auditoría.
- **Almacenamiento:** carpetas de proyecto en servidor y esquema SQLite con versiones de prompts. GitHub mencionado como copia; cobertura de medios y restauración no comprobadas.
- **Generación:** Claude Code ejecuta skills; MCP prepara workflows en Magnific y el operador pulsa generación. Nano Banana 2/Kling 2.5 habituales según equipo; otros modelos con créditos para complejidad/urgencia. No se confirma Captur41 como herramienta real.
- **Economía y calidad:** el equipo usa modalidad ilimitada descrita como 720p, con mayor espera tras el cupo rápido. Créditos aceleran o habilitan otras rutas. El coste total por capítulo no está calculado.
- **Premiere manual:** descarga/clasificación/nomenclatura automatizadas; creación del proyecto desde plantilla y montaje manuales. No hay XML/.prproj automático acreditado.
- **Audio y acabado de este encargo:** True Crime aporta voz y realiza mezcla/color/finalización. Postpo añade música/SFX principalmente de Artlist y entrega HD; True Crime reescala a 4K. Falta documentar conversión desde los originales 720p y perfil de entrega.
- **Biblioteca:** mapa de relaciones del capítulo, no catálogo global reutilizable automáticamente. Continuidad compartida futura debe ser optativa.
- **Concurrencia/traza:** bloqueo visual de generación por casilla; no demuestra exclusión general entre operadores. Ventana de tiempo/tokens/coste teórico sin histórico de métricas. Seed visible en Magnific, captura automática pendiente.
- **ChatGPT:** retoques manuales; «5.6» y esfuerzo medio declarados, configuración por verificar. Storyboard es uso eventual preferido, API no implementada.
- **Cuellos de botella:** grafismo, precisión factual/visual, correcciones y validaciones del cliente. Dos semanas para un capítulo tipo Ganaderos es estimación condicionada, no rendimiento medido.

Ver [preguntas y pendientes residuales](preguntas-pendientes.md) y [análisis del vídeo](cinetic-sistema-actual-analisis-video.md). La copia actual del servidor aún no se ha ejecutado ni auditado de extremo a extremo.

## Contexto adicional confirmado el 29/11/2026

El propietario confirma el uso habitual de **ElevenLabs vía API** en Zoopa para generar audio y la existencia de una biblioteca de voces. En el encargo True Crime descrito por Charly, la voz llega del cliente; no atribuir a este flujo una integración TTS actual no comprobada. El nuevo sistema debe permitir una biblioteca de voces por proyecto. Quedan pendientes los modelos, IDs, configuración y alcance de la integración actual; la demo no la muestra.

Existe además un sistema anterior de realización para inventariar materiales y proponer escaletas según guion y tipos de assets. Se ha localizado documentación y planes en `TRUECRIMEYT/SHAOLIN_YT`; ver [análisis recuperado](sistema-realizacion-tcf-recuperado.md). Su automatización original sigue por localizar.

## 1. Propuesta comercial histórica y visión ampliada

Los apartados siguientes conservan conceptos de la presentación comercial. Solo las capacidades acreditadas en el apartado 0 y la demo deben atribuirse al sistema operativo actual.

### Qué es

CINETIC es un sistema de Zoopa que combina **agentes de IA** con **supervisión creativa humana** para producir **demos audiovisuales de formatos televisivos** y **promos**, de entretenimiento y de ficción.

- **Entrada:** un briefing, un guion o un storyboard, más las referencias creativas disponibles.
- **Proceso:** organiza el proyecto en secuencias y planos, consulta bibliotecas de referencias y coordina la generación de imagen, vídeo, audio y grafismos.
- **Salida:** una primera versión montada, lista para revisión creativa. Después, o se cierra la pieza en Zoopa o se entrega montada y editable a la productora.
- **Para quién:** productoras y equipos de desarrollo que necesitan visualizar, evaluar y presentar nuevas propuestas de formato sin rodar.
- **Lema:** «De la idea a una primera versión montada, mediante agentes de IA y supervisión creativa.»

## 2. Principio diferencial: el «ADN de la productora»

El vídeo se genera íntegramente con IA, pero adaptado al estilo de cada productora para no caer en una estética genérica.

1. **Setup inicial y tratamiento propio.** Al empezar con cada productora se define un *tratamiento de realización* personalizado: lenguaje visual, puesta en escena, iluminación, cámara, ritmo y grafismos.
2. **Aplicación en cada vídeo.** Ese tratamiento se usa como base para configurar todas las piezas que se generen después, según las guías acordadas y las necesidades de cada proyecto.

Resultado: demos y promos con una identidad reconocible y una realización propia de la productora.

> Implicación de diseño: hacen falta dos niveles de configuración. Uno es el perfil o tratamiento persistente de cada cliente, que dura años. El otro son los parámetros de cada proyecto o pieza.

## 3. Doble tipología: Entretenimiento y Ficción

La clasificación se hace al principio y **condiciona todo el proceso**: storyboard, planificación de planos, etiquetado, prompts de imagen y vídeo, y montaje.

| | Entretenimiento | Ficción |
|---|---|---|
| Lenguaje | Televisivo, dinámico, promocional | Cinematográfico, narrativo |
| Prioridades | Ritmo visual · composiciones directas y legibles · movimientos de cámara dinámicos · integración de grafismos · presentación clara de personajes o formatos · impacto inmediato | Tipo de plano y óptica · iluminación · composición · profundidad de campo · dirección de cámara · atmósfera · continuidad narrativa y visual · movimiento de personajes y cámara |
| Biblioteca | Personajes, formatos, platós, grafismos, estilos visuales, referencias | Personajes, localizaciones, vestuario, atrezo, atmósferas, referencias cinematográficas, elementos de continuidad |

## 4. Flujo completo

```
Briefing → 1. Análisis, clasificación y desglose → 2. Bibliotecas → 3. Configuración y generación → 4. Construcción de la pieza → 5. Entrega (opción 1 u opción 2)
```

```mermaid
flowchart LR
  B[Briefing creativo<br/>guion / storyboard / referencias] --> A1[1. Análisis y clasificación<br/>Entretenimiento o Ficción]
  A1 --> D[Desglose en secuencias y planos<br/>nomenclatura · etiquetas · continuidad]
  D --> SB{¿Hay storyboard?}
  SB -- No --> GSB[Genera storyboard<br/>con el lenguaje de la tipología]
  SB -- Sí --> L
  GSB --> L[2. Biblioteca<br/>Entretenimiento / Ficción]
  L --> G[3. Configuración y generación por plano<br/>stills → parámetros → cámara → vídeo → audio/grafismos]
  G --> L
  G --> M[4. Construcción de la pieza<br/>montaje + audio + grafismos + ritmo]
  M --> R[Revisión creativa del cliente]
  R --> O1[Opción 1: acabado en Zoopa → máster final]
  R --> O2[Opción 2: XML + materiales → ajustes en la sala de edición del cliente]
```

### 4.0 Briefing creativo (entrada)

La productora cliente entrega el briefing a partir del guion o del storyboard, junto con los materiales de que disponga:

- Guion o storyboard de la pieza.
- Guion técnico, si existe.
- Referencias creativas: **personajes**, **localizaciones**, **estilo visual**, **vestuario**, **grafismos** (logotipos, rótulos, etc.) y otras referencias. Por ejemplo, fotos de referencia de personaje, localizaciones reales, paletas de color y bocetos.

**Si no hay guion técnico,** CINETIC completa la planificación de cada plano: encuadres, estructura y escaleta de la pieza.

### 4.1 Paso 1 — Análisis, clasificación y desglose (agente 1)

1. **Lee el guion y lo clasifica** como *Entretenimiento* o *Ficción*.
2. **Lo desglosa** en secuencias y planos.
3. **Asigna nomenclaturas, etiquetas y criterios de continuidad** a cada secuencia y plano.
4. **Genera el storyboard** si no existe, con el lenguaje visual de la tipología.

Salidas: tipología del proyecto, estructura secuencias→planos con identificadores, etiquetas, notas de continuidad, storyboard y escaleta / guion técnico cuando faltaban.

### 4.2 Paso 2 — Bibliotecas de producción

- Hay dos bibliotecas diferenciadas, una por tipología (ver la tabla del apartado 3).
- Cada pieza nueva **consulta automáticamente** la biblioteca que le corresponde.
- Cada pieza puede **incorporar elementos nuevos** a la biblioteca, que se enriquece con cada demo.

> Implicación de diseño: la biblioteca es un activo acumulativo del cliente y la base de la continuidad entre piezas. Cada elemento necesita versiones, procedencia (real, generado o aportado por el cliente) y estado de aprobación.

### 4.3 Generación operativa actual

Claude Code prepara prompts y workflows por plano. Magnific recibe por MCP los nodos y referencias; una persona ejecuta allí la generación. El equipo importa y revisa imágenes/vídeos. Captur41 aparecía en materiales comerciales pero el jefe de postproducción no lo reconoce. No se usa como nombre del motor.

### 4.4 Montaje operativo actual

El botón de descarga guarda y renombra clips en carpetas de secuencia. El equipo crea manualmente el proyecto Premiere con su plantilla, importa y monta. La construcción automática de una secuencia editable es objetivo de evolución, no una función actual confirmada.

### 4.5 Modalidades de entrega de la propuesta comercial (no automatismos demostrados)

En las dos, **Zoopa genera y monta**. Lo que cambia es quién da el último paso.

**Opción 1 — Edición final en Zoopa**
`Zoopa genera → Zoopa monta → el cliente valida → Zoopa retoca → máster final`
El cliente recibe una primera versión montada con imagen, vídeo, audio y grafismos integrados, envía su feedback y recibe la pieza cerrada, lista para presentación o emisión.

**Opción 2 — Entrega editable al cliente**
`Zoopa genera → Zoopa monta → Zoopa entrega XML + materiales → el cliente hace los últimos ajustes`
El cliente recibe:
- El XML de montaje.
- Todo el material generado y utilizado: vídeos, imágenes, audios y grafismos.
- Una estructura de carpetas organizada.
- Las secuencias con sus timecodes.

Así puede reconstruir el montaje en su propia sala de edición.

## 5. Actores y puntos de control humano

| Actor | Papel |
|---|---|
| Productora cliente | Entrega el briefing y los materiales, valida la versión montada y, en la opción 2, cierra la edición |
| Zoopa (equipo creativo) | Define el tratamiento de realización inicial, supervisa la generación y hace el acabado en la opción 1 |
| Agente 1 (análisis) | Clasificación, desglose, nomenclatura y continuidad, storyboard y escaleta |
| Preparación/generación actual | Claude Code prepara prompts/workflows vía MCP; ejecución y selección humana en Magnific |
| Montaje actual | Manual en Premiere desde plantilla; descarga/clasificación/nomenclatura de clips automatizadas |

En la propuesta comercial se contemplaban setup, revisión de corte y validación final. En el proceso actual, el equipo marca Approved manualmente en Magnific; las validaciones del cliente incluyen rondas y esperas no formalizadas por un registro de aprobación de Cinetic. Las intermedias (storyboard, stills, planos) se mencionan como «supervisión creativa», pero no están definidas.

## 6. Entidades implícitas (para el modelo de datos)

- **Cliente/productora**, con su *tratamiento de realización* (ADN).
- **Biblioteca** (por tipología y por cliente) → elementos: personaje, formato, plató, localización, vestuario, atrezo, atmósfera, grafismo, estilo visual, referencia.
- **Proyecto/pieza** (demo o promo) → tipología, briefing, materiales.
- **Secuencia** → **plano**: nomenclatura, etiquetas, continuidad, encuadre, acción, cámara, still de referencia, parámetros de generación, vídeo generado.
- **Pistas de audio**: voz en off, música/SFX. **Grafismos**.
- **Montaje/timeline**, **versión** y **feedback**.
- **Paquete de entrega**: máster, o XML más materiales, carpetas y timecodes.

## 7. Carencias respecto al nuevo sistema (a resolver)

1. **Dependencia de Magnific para crear las secuencias (debilidad principal) y de un único motor de generación.** El nuevo sistema no puede depender de Magnific ni de plataformas cerradas parecidas (Higgsfield…). El nuevo sistema debe permitir cambiar de modelo y dejar trazabilidad de prompt, modelo, semilla y versión de cada plano.
2. **Largo formato y series.** El caso operativo son capítulos de unos 25 minutos, no solo demos/promos. La continuidad compartida entre capítulos no está implementada como biblioteca global; debe ser optativa para evitar mezclar casos independientes.
3. **Realización mixta y libertad creativa.** Charly describe menos vídeo IA y más imagen fija/grafismo en Sancho. El caso true crime exige referencias y precisión factual. El nuevo sistema debe ampliar uso de material real, transformaciones y escenas originales sin imponer fotorealismo o continuidad entre casos independientes.
4. **Calidad broadcast sin especificar.** Hay que definir los requisitos de QC técnico: resolución, códec, gestión de color, loudness (EBU R128) y specs de entrega.
5. **Audio poco detallado.** Faltan la voz (TTS o clonación con consentimiento), el lip-sync, la música, los SFX, la mezcla y el masterizado.
6. **Clasificación binaria y un solo caso de uso.** El prototipo nació para true crime, y la versión comercial solo distingue Entretenimiento/Ficción. El nuevo sistema debe cubrir cualquier género (promos y teasers, short drama y drama vertical, educativo, cine, institucional, maquetas…) y cualquier punto de partida, incluido un guion sin referencias visuales. Conviene generalizarla a *perfiles de realización* configurables (publicidad, documental, branded content…) que hereden el ADN del cliente.
7. **Revisión intermedia sin definir.** Faltan puntos de aprobación por fase (desglose, storyboard, stills, plano, montaje), con comentarios por plano y comparación de versiones.
8. **Front-end limitado y ejecución solo en local.** La demo muestra una interfaz web de 4 fases que sirve de buena base, pero solo funciona en la red local y depende de un Mac anfitrión. Hay que rediseñarla para el ciclo completo y una arquitectura desplegable que no dependa de una máquina concreta de Zoopa.
9. **Intercambio con NLE.** El equipo trabaja en **Premiere Pro**, así que la compatibilidad con Premiere es obligatoria. Hay que concretar el formato: XML de Premiere o FCP, AAF, EDL u OpenTimelineIO, y la compatibilidad con Resolve, Avid y Premiere.
10. **Derechos y consentimiento.** Falta definir cómo se gestionan la imagen y la voz de personas reales y las licencias de los modelos.

## 8. Preguntas abiertas sobre el prototipo

Las respuestas recibidas el 30/11/2026 y los pendientes residuales están en [`preguntas-pendientes.md`](preguntas-pendientes.md). Cubre código y stack, almacenamiento, uso de ChatGPT y Claude Code, Captur41 frente a Magnific, modelos y trazabilidad, estados de aprobación, invalidación, formato del proyecto de montaje, audio y entrega, y bibliotecas entre capítulos. Las preguntas que surgieron al analizar el vídeo están en el apartado 13 de [`cinetic-sistema-actual-analisis-video.md`](cinetic-sistema-actual-analisis-video.md).

## Evidencia adicional de interfaz recibida el 03/12/2026

[14 capturas de ingesta, etiquetas, secuencias, fichas y looks](referencias/ingesta-model-sheet-2026-12-03/README.md), aportadas por el propietario. Conservan originales y un análisis de relaciones, estados y recuentos por comprobar. Evidencia visual, sin ejecución ni comparación con el servidor. [Rediseño UX para presentación](prototipo-visual/ingesta-model-sheet-v1/README.md), identificado como propuesta, sin atribuir nuevas capacidades al prototipo.
