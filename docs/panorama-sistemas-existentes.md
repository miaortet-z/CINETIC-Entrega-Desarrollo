# Panorama de sistemas parecidos a Cinetic (29/11/2026)

> Primer mapa, hecho a partir de una búsqueda rápida en la web. Es el punto de partida del segundo prompt de Codex (`prompts/prompt-codex-benchmark-sistemas-existentes.md`), que lo analizará a fondo y escribirá los resultados en `/research/08`–`11`.

## Actualización tras el benchmark ampliado

Investigación 08–11 completada el 29/11/2026: [mapa y fichas](../research/08_mapa_sistemas_existentes.md), [patrones](../research/09_patrones_a_copiar.md), [agentes](../research/10_agentes_investigacion.md) y [construir/reutilizar](../research/11_construir_o_reutilizar.md). El texto siguiente es el mapa preliminar, no la última verificación. Sí hay exportación Premiere documentada en Katalist/Flova y planificación/material aportado/presupuesto en OpenMontage. No se ha acreditado la combinación completa de requisitos propios de Cinetic; no afirmar que nadie la ofrece ni presentar cada capacidad aislada como exclusiva. Para versiones, licencias y formatos prevalecen las fichas ampliadas y sus fuentes.

## Conclusión provisional
Existen sistemas parecidos, pero **ninguno reúne todo lo que buscamos**. Cada uno cubre una parte:
- Las plataformas cerradas cubren casi todo el flujo, pero atan a sus créditos y modelos.
- Adobe resuelve la generación dentro de Premiere, pero no la producción completa.
- Las herramientas abiertas tienen buena orquestación, pero les falta la parte profesional: broadcast, series, bibliotecas por cliente e ida y vuelta con Premiere.

**El hueco de Cinetic:**
- Independencia real del proveedor, con trazabilidad.
- Continuidad entre capítulos y clientes, con el ADN de cada productora.
- Proyecto editable en Premiere.
- QC y entrega broadcast.
- Cualquier género y cualquier punto de partida.

## 1. Plataformas cerradas del guion al vídeo
- **Higgsfield (Cinema Studio):** agregador de modelos con modelos propios (Soul, DOP, Keyframes), personajes y localizaciones reutilizables y simulación de cámara y óptica. https://higgsfield.ai
- **LTX Studio (Lightricks):**
  - Integra análisis de guion, storyboard, vídeo y timeline.
  - «Elements» para guardar y etiquetar personajes, atrezo y entornos, muy parecido a nuestras fichas.
  - Retake y Motion Control.
  - Desde agosto de 2026, LTX-2.5 también se publica con pesos abiertos: multiplano nativo y 4K HDR.
  - https://ltx.studio
- **Google Flow:** Veo + Imagen/Nano Banana + Gemini. Ingredients to video (referencias de sujeto y estilo), Scenebuilder (plano siguiente con consistencia), Characters y extensión de vídeo. Solo modelos de Google. https://labs.google/fx/tools/flow
- **Katalist:**
  - Guion → storyboard → vídeo, con personajes consistentes.
  - Varios modelos: Runway, Veo, Kling, Sora, LTX…
  - **Integración con Premiere Pro y exportación a Premiere y Final Cut.**
  - Voz y lip-sync.
  - https://www.katalist.ai
- **invideo (agente productor), Flova AI y otros parecidos:** un agente guarda el guion, los personajes y el estilo, y envía cada plano a Seedance, Veo o Kling.
- **Runway, Luma:** espacios con varios modelos y API.

## 2. Edición profesional con generación integrada
- **Adobe Premiere Pro + Firefly:**
  - La Generative Media Tool del timeline genera vídeo, SFX, ambientes y música con Firefly, Veo, Kling, Runway y Luma, usando el contexto del montaje.
  - Además: Firefly Video Editor, Firefly Boards y AI Assistant de Premiere.
  - Es relevante porque nuestro equipo monta en Premiere: puede ser la capa de acabado, no el sistema de producción.
- **Plugins UXP para Premiere:** el de Artlist, por ejemplo, integra la generación en un panel nativo. Es un modelo para un posible plugin propio.

## 3. Preproducción especializada
- **Filmustage:** desglose automático, plan de rodaje, presupuestos, órdenes de trabajo y análisis de VFX.
- **FinalBit (antes NolanAI):** escritura de guion, análisis, desglose, planificación y storyboard.
- **Boords:** storyboard colaborativo, animatics, aprobación del cliente y control de versiones.

## 4. Código abierto (posibles bases)
- **OpenMontage** (github.com/calesthio/OpenMontage):
  - Sistema agéntico de producción **sin orquestador propio**: el agente de programación (Claude Code, Codex, Cursor…) hace de director.
  - Pipelines con checkpoints y proveedores locales o en la nube.
  - Es la misma filosofía que nuestro prototipo con Claude Code. **Hay que analizarlo a fondo como posible base.**
- **AI Movie Studio 2:** estación de trabajo abierta sobre ComfyUI (local, o fal/Replicate) con storyboard 3D, continuidad, modo Long Take y exportación de timeline.
- **ComfyUI:** motor de nodos para ejecutar modelos abiertos y de pago.
- **Otros:** OpenX Flow (tema → guion → vídeo con Wan 2.2), VideoClaw (pipelines en YAML), FrameWork (preproducción multi-agente).

## 5. Investigación sobre arquitectura de agentes
- **MovieAgent (NUS Show Lab, 2025):** agentes director → escenas → planos con razonamiento en cadena. Personajes consistentes, subtítulos y audio. https://arxiv.org/abs/2503.07314
- **MAViS:** guion, diseño de planos, personajes, keyframes, animación y audio, con el principio de explorar, examinar y mejorar. Entre los autores hay gente de Netflix Eyeline. https://arxiv.org/abs/2508.08487
- **Hollywood Town / OmniAgent:** sistema multi-agente jerárquico basado en grafos, inspirado en la producción de cine. https://arxiv.org/abs/2510.22431
- **ScriptAgent (Tencent):** ScripterAgent → DirectorAgent, que genera de forma continua entre escenas anclando fotogramas (la misma idea que nuestro «usar fotograma de salida»), y CriticAgent. https://arxiv.org/abs/2601.17737

## Qué vigilar especialmente
1. **OpenMontage** y **LTX-2.5 abierto**: podrían ahorrar construir desde cero.
2. **La exportación de Katalist a Premiere** y **la Generative Media Tool de Adobe**: referencias para el ida y vuelta con Premiere.
3. **Elements (LTX) y Scenebuilder (Flow)**: patrones de continuidad e interfaz.
4. **ScriptAgent y MovieAgent**: arquitectura de agentes y continuidad por anclaje de fotogramas.
