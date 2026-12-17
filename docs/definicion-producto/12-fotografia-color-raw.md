# 12 — Fotografía, fuentes y acabado de color

03/12/2026 · Requisitos del propietario incorporados a la definición. **Diseño, implementación y aceptación técnica pendientes.** Complementa [copilotos](11-copilotos-creativos.md), [planificador](07-planificador-de-realizacion.md), [aprobaciones](08-viabilidad-y-aprobaciones.md) y [UX](09-ux-y-sistema-de-diseno.md). No amplía automáticamente la primera versión ni demuestra funciones actuales.

## Requisitos confirmados

- **D22 — Lenguaje de fotografía:** permitir indicar cámaras y ópticas concretas y traducir las directrices del director de fotografía a propuestas de encuadre, luz, color y movimiento. Registrar y revisar la aplicación de esas directrices por plano, secuencia y proyecto.
- **D23 — Fuentes y color profesional:** conservar los originales y permitir el acabado dentro de Cinetic o mediante un laboratorio externo, donde colorista y director de fotografía continúan el proceso tradicional. El propietario pide trabajo con RAW; la disponibilidad de RAW depende de la fuente y debe mostrarse con precisión.

Fuente: petición del propietario del 03/12/2026 en el chat: portada fotorrealista, UX inspirada en Kitsu, cronogramas, esquema multiagente, indicaciones de ópticas/cámaras y proceso RAW/color dentro del sistema o en laboratorio.

## Directriz de fotografía propuesta

Cada proyecto mantiene una versión del tratamiento; cada secuencia/plano puede heredarla y registrar una excepción aprobada. Campos candidatos:

| Grupo | Datos que conservar |
|---|---|
| Cámara y óptica | Fabricante/modelo de referencia, formato/sensor de referencia, óptica, focal y diafragma |
| Tiempo e imagen | Cadencia, ángulo/tiempo de obturación de referencia, relación de aspecto y resolución objetivo |
| Realización | Tamaño de plano, posición, altura, eje, movimiento y duración |
| Luz y color | Dirección/calidad de luz, temperatura, contraste, exposición/intención, paleta y referencias de look |
| Decisión y trazabilidad | Autor, versión, motivo, estado de revisión, evidencia visual y profesional que aprueba |

Ejemplo ilustrativo de las presentaciones: **ARRI ALEXA 35 + Cooke S4/i 35 mm, T2.8, 24 fps, 180°, 4300 K, 2.39:1 y travelling lento**. En contenido generado estas indicaciones expresan intención visual; no equivalen a rodar con esa cámara ni prueban una simulación óptica/calibración física. El modelo puede aproximarlas de forma imperfecta. El DF valida el resultado visible.

El copiloto puede señalar una desviación y proponer alternativas. No cambia una versión aprobada ni autoriza más generación/gasto por sí solo. Conservar la relación entre directriz, prompt/configuración enviada y resultado aceptado. Detalles de campos, unidades y reglas de herencia por validar con usuarios.

## RAW y representación de color

1. Preservar el RAW de cámara cuando el material de rodaje lo aporta, con sus metadatos y huella del original. Conservar original y revelado/transformaciones como objetos distintos.
2. Preservar cada fuente IA en el **formato, profundidad de bits y espacio de color reales** del proveedor. No etiquetar como RAW una salida PNG/JPEG/MP4 ni asumir metadatos de cámara reales por el texto de un prompt.
3. Preparar intermedios de alta profundidad o secuencias EXR solo cuando la ruta lo soporte y resulte útil. Convertir una fuente de 8 bits a EXR no crea datos RAW de sensor ni recupera rango dinámico o detalle que no existe en la fuente.
4. Separar fuente, versión de trabajo, look y exportación. Documentar la gestión de color acordada y las transformaciones; no asignar ACES o un perfil broadcast sin verificar la ruta.

[ARRI define ARRIRAW como datos de sensor sin procesar que requieren revelado](https://www.arri.com/en/learn/camera-systems/pre-postproduction/file-formats-data-handling/arriraw). [ACES2065-1 define una representación de color lineal de escena](https://docs.acescentral.com/encodings/aces2065-1/), que no convierte cualquier archivo en RAW de cámara. [Cooke documenta S4/i y la focal de 35 mm](https://cookeoptics.com/lens/s4-i-prime/). Fuentes consultadas el 03/12/2026.

## Dos rutas de acabado previstas

| Ruta | Comportamiento requerido | Decisión humana |
|---|---|---|
| Color en CINETIC | Gestionar fuentes y versiones, propuesta de ajustes/look, revisión y exportación según perfil acordado | Colorista y DF revisan y aprueban; capacidades concretas y herramienta por seleccionar |
| Laboratorio externo | Paquete de originales/intermedios, conformado del corte, referencias de look, versión, timecodes y handles acordados; recepción de vuelta y comprobación | El laboratorio, colorista y DF mantienen el proceso tradicional; intercambio y compatibilidad por probar |

XML/AAF/EDL y otros intercambios son candidatos, no mecanismos ya seleccionados. Probar con la versión real de Premiere y el sistema del laboratorio; preservar identidad de plano, velocidad, recorte, duración y sincronía. El paquete de color no sustituye al requisito D05 de que Cinetic cree el proyecto Premiere y el primer montaje editable.

## Comprobaciones de aceptación propuestas

No ejecutadas; incorporar a la siguiente revisión del plan de aceptación tras acordar alcance y responsables.

| ID local | Escenario y resultado esperado |
|---|---|
| FC01 | Un DF fija cámara/óptica y tratamiento, revisa una imagen y aprueba una excepción. Se conserva la versión y no se modifica silenciosamente otro plano/proyecto |
| FC02 | Entran un RAW de cámara, una imagen IA de 8 bits y un clip generado. La interfaz muestra procedencia/formato/profundidad reales; ningún derivado reemplaza al original |
| FC03 | El copiloto señala una desviación. La persona acepta o descarta la propuesta; no se altera material aprobado ni se inicia gasto dependiente sin autoridad |
| FC04 | El laboratorio recibe un corte de prueba con originales y referencias, lo reconforma y devuelve el material. Coinciden IDs, encuadres, duraciones, handles y sincronía acordados |
| FC05 | Un retorno de color se revisa contra el perfil de entrega acordado; solo la versión aprobada pasa a máster. Registrar qué comprobaciones fueron automáticas y cuáles humanas |

Pendientes: alcance V1 de cada ruta, responsable de color, laboratorio de prueba, formatos/profundidad de cada proveedor, política de gestión de color, almacenamiento de secuencias, rendimiento y recuperación. Estos datos se resuelven durante definición/auditoría, respetando D07; el material comercial no los da por cerrados.
