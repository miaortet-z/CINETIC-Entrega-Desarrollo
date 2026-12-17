# Estudio de fotografía y color — revisión visual 6

04/12/2026. **Revisión 6 de las maquetas; el producto se presenta como CINETIC 5.0.** Petición del propietario: más detalle técnico, equipos físicos, selección de cámaras/ópticas, referentes de color por drag and drop, calculadora comercial y gráficos isométricos. No es implementación del sistema de producción.

[Abrir estudio](index.html) · [Fotografía](screenshots/fotografia.jpg) · [Color](screenshots/color.jpg) · [Recorrido de 24 s](CINETIC-Estudio-Tecnico-24s.mp4). Integrado en el [HTML v6](../../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v6.html), ampliable sin perder el estado. El [deck v15](../../../output/presentations/CINETIC-AI-Venta-Productoras-v15.pptx) incluye el recorrido actualizado y los equipos isométricos en la diapositiva 5.

## Fotografía

Catálogo visual con fotografías de fabricante de ARRI ALEXA 35 y ALEXA Mini LF; ópticas Cooke S4/i 25, 35 y 50 mm. Cámara seleccionable con imagen física, lente seleccionable por tarjeta/desplegable, T-stop, frecuencia, obturación, temperatura, encuadre, movimiento y directriz de luz. Nombres, fuente y formato se conservan; el DF comprueba cobertura y adaptación de monturas para rodaje. No es control remoto de equipos ni simulación óptica calibrada.

Fuentes primarias: [ARRI ALEXA 35](https://www.arri.com/en/cine-systems/cine-cameras/legacy-cine-cameras/alexa-35), [ARRI Mini LF](https://www.arri.com/en/cine-systems/cine-cameras/alexa-mini-lf) y [Cooke S4/i](https://cookeoptics.com/lens/s4-i-prime/). Fotos, URL y hashes en [manifiesto](assets/manifest.json). Se usan como referencias de catálogo; no son imágenes generadas, avales de fabricante ni afirmación de propiedad sobre esas fotografías.

## Color

Una mesa oscura de etalonaje separada del catálogo claro de fotografía. Fotograma, interpretación/espacio de trabajo propuestos, ocho controles de primarias, scopes Luma/RGB/Vector calculados sobre píxeles de preview, pipeline, referencias, paletas y comparación. Arrastra imágenes JPG/PNG/WebP o elígelas: se cargan localmente, se extrae una paleta y pueden compararse con el plano. Se puede guardar un JSON con los ajustes de revisión.

Los ajustes de imagen son una previsualización aproximada en el navegador; los scopes no son instrumentos calibrados de QC ni el selector configura una transformación ACES real. Lift/gamma/gain/temperatura se ilustran mediante ajustes de preview, no revelado RAW. El fotograma de ejemplo es PNG de 8 bits/canal sin perfil incorporado; la interpretación sRGB es una propuesta visible. No se modifican los originales ni se exporta una película etalonada. El revelado, color gestionado y conformado siguen sujetos al desarrollo y pruebas definidos en [fotografía/color](../../definicion-producto/12-fotografia-color-raw.md).

## Calculadora y plan de producción

Dos modos: solo IA e híbrido. Un material ya rodado se representa poniendo cero jornadas de rodaje, sin añadir un selector redundante. La calculadora es una herramienta comercial orientativa; no sustituye al planificador ni al presupuesto del proyecto.

Variables: rodaje actual S, edición actual E, proporción cubierta por IA a (1 en solo IA; elegible 0–1 en híbrido), tarifas Rs/Re y bolsa B de IA, preparación y revisión.

- Rodaje/captura equivalente: S′ = S × (1 − 0,90a).
- Edición: E′ = E × (1 − 0,60a).
- Ahorro de dedicación: 100 × (S + E − S′ − E′) / (S + E).
- Coste actual: C0 = S × Rs + E × Re.
- Coste alternativo: C1 = S′ × Rs + E′ × Re + B.
- Ahorro de coste directo: 100 × (C0 − C1) / C0. Si es negativo, la interfaz muestra aumento de coste. Con base cero no divide y pide datos.

Los porcentajes 90/60 son hipótesis pedidas por el propietario; no una medición universal ni una promesa. Tarifas iniciales de ejemplo: 2.500 €/jornada de rodaje y 600 €/jornada de edición; bolsa de ejemplo 1.500 €. Son editables y no se presentan como tarifas de mercado. Diez jornadas de rodaje y veinte de edición en solo IA dan nueve jornadas equivalentes, ahorro de dedicación del 70% y coste directo de ejemplo de 37.000 € a 8.800 € (76,2%). En híbrido con a=0,5, S=8/E=12, quedan 12,8 jornadas: 36% menos dedicación y 35,5% menos coste con esas tarifas/bolsa.

La suma de jornadas no es el plazo de calendario. El remanente en solo IA puede corresponder a preparación/captura y validación. Los costes excluyen partidas que no se hayan incorporado, impuestos y condiciones comerciales. Se muestra incremento si B elimina el ahorro. Los números se animan 900 ms para visualizar el cálculo local; no se simula un análisis externo de agentes.

El botón de plan permite elegir/arrastrar PDF, DOCX, XLSX, XLS, CSV o TXT de hasta 20 MB, y preparar un correo a hola@zoopa.es con el resumen. **El usuario adjunta el archivo en ese correo antes de enviarlo.** No hay backend de recepción ni subida a servidor, lectura automática del plan, email enviado, CRM o respuesta automática. El formulario lo explica antes de la acción.

## Isométricos y diseño

[Ilustración isométrica](assets/equipo-isometrico-ia.png), creada con la herramienta integrada de generación de imágenes: cámara de cine genérica, dos ópticas físicas y superficie de etalonaje. No son fotografías de modelos concretos. [Prompt completo](assets/prompt-isometrico.txt). Se conserva el original transparente y una derivada WebP. Integrada en el HTML y en la diapositiva 5 con textos editables. Sigue el sistema de diseño claro/verde, con una mesa de color oscura y metadatos técnicos monoespaciados.

Portada con parallax limitado a ±36 px y margen de imagen de 40 px, separado del texto y controles. El botón global pausa el movimiento y se respeta reducción de movimiento. Los beneficios usan una banda editorial con cifras conectadas a la estimación, identificadas como hipótesis, y control creativo/escala diferenciados.

Pruebas de interacción: cambio de cámara/óptica, controles/scopes/comparación, selección local de referentes, ampliación y retorno del foco, ejemplos solo IA/híbrido, base cero, aumento de coste, selección de plan sin enviar y presentación portable sin scripts externos. Drag and drop usa el mismo manejador de selección, sin prueba de arrastre desde el escritorio. Navegación móvil sin desbordamiento de página; la mesa técnica conserva desplazamiento horizontal propio. No es auditoría integral de accesibilidad ni validación con usuarios.
