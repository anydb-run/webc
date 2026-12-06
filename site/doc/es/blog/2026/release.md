---
title: Lanzamiento del motor SSG de WebC y del motor de Markdown sin expresiones regulares
date: 2026-12-06T12:00:00Z
---

# Lanzamiento del motor SSG de WebC y del motor de Markdown sin expresiones regulares

Hoy presentamos oficialmente el motor de sitios estáticos `@webc.site/site` y nuestra propia línea de renderizado de Markdown / MathML basada en una máquina de estados sin expresiones regulares.

## Mejoras en esta actualización de arquitectura

- La configuración declarativa `site.nt` impulsa la generación de HTML estático multilingüe, páginas stub de cambio de idioma (`< 1.5KB`) y la exportación de Sitemap / RSS.
- Una máquina de estados basada en caracteres puros analiza CommonMark, tablas GFM, listas de tareas, alertas de GitHub y la detección de fórmulas `$...$` / `$$...$$`.
- Generación automática del conjunto completo de iconos RealFavicon (la caché `.favicon.hash` omite la rasterización duplicada) y suscripciones RSS multilingües por canal basadas en `history.csv`.
- Componentes responsivos de navegación superior `ui/Side` y `ui/NavMenu` que combinan enlaces directos para SEO con la interacción de cajón mediante gestos en dispositivos móviles.
