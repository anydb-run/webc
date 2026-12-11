---
title: Lanzamiento del motor WebC SSG y Markdown sin expresiones regulares
date: 2026-12-06T12:00:00Z
---

# Lanzamiento del motor WebC SSG y Markdown sin expresiones regulares

Hoy presentamos oficialmente el motor de red de sitios estáticos `@webc.site/site` y nuestro pipeline de renderizado Markdown / MathML con máquina de estados sin expresiones regulares desarrollado internamente.

## Actualización arquitectónica de esta versión

- La configuración declarativa `site.nt` impulsa la compilación de HTML estático multilingüe, las páginas stub de cambio de idioma (`< 1.5KB`) y la salida de Sitemap / RSS
- Una máquina de estados basada únicamente en caracteres analiza CommonMark, tablas GFM, listas de tareas, alertas de GitHub y la detección de fórmulas `$...$` / `$$...$$`
- Generación automática del conjunto completo de iconos de RealFavicon (la caché `.favicon.hash` omite la rasterización duplicada) y suscripciones RSS multilingües por canal basadas en `history.csv`
- Componentes de navegación superior responsivos `ui/Side` y `ui/NavMenu`, que combinan enlaces directos para SEO con interacción de cajón por gestos en móviles
