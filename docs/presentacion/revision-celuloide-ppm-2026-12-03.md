# Celuloide, parallax y PPM — entrega del 03/12/2026

Encargo del propietario: incorporar diez imágenes aportadas como recursos de identidad; añadir una PPM opcional con libro, propuestas de agentes, aprobación humana y acta; aplicar las imágenes y parallax en el HTML.

## Entregables vigentes

- [Presentación HTML v5](../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v5.html): conserva siete capítulos, portada Barcelona, CRIMS, relaciones escena–plano–asset y vídeos. Tres separadores de celuloide con parallax y un panel de PPM en el proceso. La PPM se abre en grande y está incrustada en el portable, sin otro archivo necesario.
- [Design system v2](../design-system/v2/README.md), [catálogo portable](../../output/presentations/CINETIC-AI-Design-System-v2.html) y [kit ZIP](../../output/design/CINETIC-AI-Design-System-v2.zip): diez recursos de celuloide en banner/separador/panel, once layouts, treinta iconos y ocho robots. Originales completos y derivados de pantalla con manifiesto/SHA-256. Los patrones documentados pasan de 38 a 48; no significa que todas sus variantes sean componentes de aplicación implementados.
- [Mockup de PPM](../../output/presentations/CINETIC-AI-PPM-Mockup-v1.html), [fuentes y alcance](../prototipo-visual/ppm-v1/README.md), [libro exportado](../prototipo-visual/ppm-v1/libro-demostracion.html) y [acta exportada](../prototipo-visual/ppm-v1/acta-demostracion.html). Datos de demostración. El catálogo portable enlaza al mockup independiente; mantener ambos juntos o usar el kit.
- [Definición PPM D26](../definicion-producto/13-ppm-y-libro-de-preproduccion.md), enlazada en CLAUDE, AGENTS, paquete v0.11 e índice de decisiones. Matriz de autoridad y aceptación pendientes de validación. Deck v12 y one pager v9 siguen vigentes.

## Uso del celuloide y movimiento

Diez PNG originales conservados sin modificación ni pérdida; diez WebP reducen peso de pantalla. No se inventa autoría, técnica de captura ni licencia. Se usan como recursos aportados por el propietario para este diseño. Recortes en el contenedor, paleta y textura originales; una imagen decorativa no representa el estado de una tarea.

Parallax limitado a ±40 px en catálogo, ±36 px en presentación y ±30 px en banner PPM. Textos/controles estables. El catálogo tiene pausa propia y el botón global de la presentación detiene sus separadores. Se respeta `prefers-reduced-motion`; no se cambió la preferencia del sistema para probarla, se revisaron las reglas y condiciones. El banner PPM se desplaza solo al hacer scroll y se desactiva con esa preferencia.

## PPM tangible

Trece temas en agenda, ocho bots con gorra/herramientas, área de propuestas/alternativas y panel de decisión humana. Cliente, agencia, dirección, producción, DF y consulta son roles de ejemplo; no usuarios reales. Fotografía muestra ARRI ALEXA 35 / Cooke S4/i 35 mm como intención, fuentes RAW solo donde existen y formato real de IA. La muestra mantiene derechos/casting/permisos como cuestiones por resolver.

Se probaron aprobación parcial y cierre con cliente + dirección + DF; cambio posterior que conserva la base v3 y abre una solicitud de impacto; pregunta/respuesta; consulta sin edición de alternativa/aprobación; trece capítulos en el libro; descarga real de libro y acta; cierre con pendientes sin liberar producción. La restricción de finalizar la reunión en consulta incluye control deshabilitado y comprobación en el manejador, revisados en código después de la prueba de cierre.

El cambio exportado es un ejemplo de 450 € / 4 horas / +1 día, no oferta ni cargo. El acta identifica pendientes y responsables y consta preparada/no enviada. No se contactó a nadie. El producto debe añadir usuarios, permisos, persistencia, evidencias, concurrencia, presupuesto autorizado y envío explícito; ninguno queda acreditado por la maqueta.

## Comprobación visual

Fuente y portables abiertos en navegador. PPM independiente y PPM incrustada muestran trece temas; cámara/óptica y robots visibles. Pausa de parallax confirmada por control y transformaciones. Layout PPM ampliable en catálogo; al cerrar vuelve el foco a su botón. Diálogo PPM del HTML devuelve el foco a «Explorar la PPM». Diálogo de relaciones anterior abre y cierra con Escape.

Sin desbordamiento de página en las comprobaciones a 1280 px y 390 px. PPM y presentación sin imágenes fallidas con `src` definido; sin 404 en el servidor local de revisión. No constituye auditoría integral de accesibilidad o validación UX con usuarios. En el portable se observó un TypeError de `MutationObserver` sin origen informado; ese símbolo no existe en los scripts de autor y las acciones verificadas siguieron funcionando. No se atribuye una causa sin evidencia.

Capturas: [PPM fotografía](../prototipo-visual/ppm-v1/screenshots/ppm-fotografia.jpg), [acta](../prototipo-visual/ppm-v1/screenshots/ppm-acta.jpg), [móvil](../prototipo-visual/ppm-v1/screenshots/ppm-movil.jpg), [celuloide](../design-system/v2/screenshots/celuloide.jpg) y [PPM dentro del HTML portable](renders-web-v5/ppm-integrada-portable.jpg). [Verificación estructural](verificacion-celuloide-ppm-2026-12-03.json).
