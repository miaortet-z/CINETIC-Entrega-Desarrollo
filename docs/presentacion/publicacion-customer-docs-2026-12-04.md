# Publicación de CINETIC.AI — 04/12/2026

[Presentación pública](https://customer-docs-5ux.pages.dev/zoopa/cinetic-ai/) · [Español](https://customer-docs-5ux.pages.dev/zoopa/cinetic-ai/?lang=es) · [English](https://customer-docs-5ux.pages.dev/zoopa/cinetic-ai/?lang=en) · [Català](https://customer-docs-5ux.pages.dev/zoopa/cinetic-ai/?lang=ca) · [Comparativa](https://customer-docs-5ux.pages.dev/zoopa/cinetic-ai/?lang=es#comparativa).

El propietario pidió publicar el HTML mediante customer-docs y confirmó `zoopa/cinetic-ai` como cliente/subcarpeta públicos. Se utilizó el skill localizado en `/Users/carlos/.claude/skills/customer-docs/SKILL.md`, contrastado con el repositorio de la plataforma, separado del proyecto.

## Qué se ha publicado

HTML v7: siete capítulos, parallax de portada y celuloide, medios originales, mockups ampliables, estudio técnico, calculadora comercial y PPM. Selector de español, inglés y catalán con 404 textos y diez mensajes dinámicos; los números y correos siguen el idioma. Capturas, mockups y vídeos permanecen en el original, como pidió el propietario.

Comparativa de siete dimensiones frente a Magnific (antes Freepik), LTX Studio, Higgsfield, Katalist y Kitsu. Incluye filtro de competidor y fuentes oficiales. Se diferencia origen probado, demostración y requisitos de CINETIC 5.0. ND expresa falta de documentación en la consulta, no inexistencia. No se afirma exclusividad sobre agentes, continuidad ni intercambio con Premiere. [Guía, fuentes y método](presentacion-web-v7/README.md).

El portable sigue disponible como [archivo independiente](../../output/presentations/CINETIC-AI-Presentacion-Interactiva-v7.html). La entrega web extrae los medios incrustados a 51 archivos relativos con hash: HTML de unos 358 kB y recursos de unos 42 MB; el mayor pesa 23,3 MB, por debajo de 25 MiB. No se publica el resto de la investigación ni el código privado de producción.

## Repositorio y despliegue

- Repositorio de publicación: [498AS/customer-docs](https://github.com/498AS/customer-docs/tree/main/zoopa/cinetic-ai).
- Commit: [`8e33dede597f8afc0c3c5fdad574ad48675a0a61`](https://github.com/498AS/customer-docs/commit/8e33dede597f8afc0c3c5fdad574ad48675a0a61).
- [Despliegue verificado correcto](https://github.com/498AS/customer-docs/actions/runs/47301704057).
- Respuesta HTTP 200; el HTML servido coincide byte a byte con la entrega preparada. [Manifest y hashes](presentacion-web-v7/publication.json).

La automatización anterior fallaba desde el 30/11 al resolver `cloudflare/pages-action`. Para completar la publicación se revisó e integró la [corrección ya preparada en PR 6](https://github.com/498AS/customer-docs/pull/6): Wrangler oficial, los secretos existentes y despliegue solo desde main. El cambio afectaba únicamente al workflow. La reparación y la entrega tienen ejecuciones correctas. No se cambiaron credenciales, audiencia ni permisos de los clientes.

Se devuelve la dirección `customer-docs-5ux.pages.dev`, que responde correctamente. `entregas.zoopa.es` no resolvió en esta comprobación; no se ha modificado DNS.

La publicación inicial fue el commit `440f330`; la revisión final conserva también el idioma de los controles recreados al navegar (visores, etiquetas accesibles y selección de vista).

## Verificación y alcance

Navegación en la página real, cambio EN→CA→ES, filtro Magnific, siete filas comparadas e imágenes con `src` sin errores de carga. El mockup conserva español. En la copia local se verificaron móvil a 390 px sin desbordamiento de página, aprobación dinámica traducida, valores conservados al cambiar de idioma y borrador de correo catalán. [Portada publicada en catalán](presentacion-web-v7/previews/portada-ca-publicada.png) · [Comparativa publicada](presentacion-web-v7/previews/comparativa-magnific-ca-publicada.png).

La página es pública. La calculadora conserva las hipótesis del propietario, con alcance y tarifas editables; no garantiza ahorro. El plan se selecciona localmente y el usuario adjunta el archivo al correo antes de enviarlo. No hay backend de recepción/análisis ni comunicaciones enviadas. No se implementa una aplicación de producción ni se cierran los hitos técnicos del proyecto.
