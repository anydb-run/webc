---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Lanzamento de WebC SSG e do motor Markdown sen expresións regulares

Hoxe presentamos oficialmente o motor de rede de sitios estáticos `@webc.site/site` e a nosa propia canle de renderizado Markdown / MathML cunha máquina de estados sen expresións regulares.

## Esta actualización da arquitectura

- A configuración declarativa `site.nt` impulsa a construción de HTML estático multilingüe, páxinas stub de redirección de idioma (`< 1.5KB`) e a saída de Sitemap / RSS
- Unha máquina de estados baseada unicamente en caracteres analiza CommonMark, táboas GFM, listas de tarefas, alertas de GitHub e a detección de fórmulas `$...$` / `$$...$$`
- Xerar automaticamente o conxunto completo de iconas de RealFavicon (resumindo as iconas en caché e omitindo a rasterización repetida) e subscricións RSS multilingües por canle baseadas en `history.csv`
- Os compoñentes responsivos de navegación superior `ui/Side` e `ui/NavMenu` combinan as ligazóns directas para SEO coa interacción mediante caixóns táctiles en dispositivos móbiles
