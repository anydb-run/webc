# Analizador de Markdown con máquina de estados sin expresiones regulares

Analizador y compilador de HTML para CommonMark / GFM / Frontmatter / Math Markdown implementado con una máquina de estados en JS puro, con código de análisis núcleo sin expresiones regulares, filtro de seguridad HTML isomorfo integrado y carga dinámica bajo demanda de `ui/math` para renderizar fórmulas.

## Uso

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderizado asíncrono: solo se carga dinámicamente ui/math y las fuentes WOFF2 al detectar fórmulas matemáticas
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Análisis y renderizado síncrono
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Características

- Máquina de estados de caracteres puros con regex cero, compatible con navegadores, Node y Bun
- Soporta Frontmatter (solo se reconocen `tag`, `date`, `author` y `publish`, todos opcionales; `tag: #a #b` o formato de lista; las páginas con `publish: false` se omiten directamente durante la construcción; el título solo toma el primer H1), tablas GFM, casillas de verificación de tareas, bloques de cita de GitHub Alert y TOC con anclas de título.
- Filtro XSS isomorfo por máquina de estados integrado (bloquea `javascript:`, `vbscript:`, `data:` no de imagen y etiquetas/eventos peligrosos)
- Distingue automáticamente precios `$100` de fórmulas en línea `$E=mc^2$` / `$$...$$` y carga dinámicamente `../math/_.js` bajo demanda
