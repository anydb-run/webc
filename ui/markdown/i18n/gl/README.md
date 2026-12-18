# Analizador Markdown con máquina de estados de caracteres sen expresións regulares

Analizador de CommonMark / GFM / Frontmatter / Math Markdown e compilador a HTML, implementados mediante unha máquina de estados en JS puro; o código central de análise non emprega expresións regulares, inclúe un filtro de seguridade HTML isomorfo e importa dinamicamente `ui/math` para renderizar fórmulas cando sexa necesario.

## Uso

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderización asíncrona: só carga dinamicamente ui/math e as fontes WOFF2 cando detecta fórmulas matemáticas
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Análise e renderización síncronas
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Características

- Máquina de estados de caracteres puros sen expresións regulares, compatible con navegadores, Node e Bun
- Admite Frontmatter (só se recoñecen `tag`, `date`, `author` e `publish`, todos opcionais; `tag: #a #b` ou formato de lista; as páxinas con `publish: false` omítense directamente durante a compilación; o título só toma o primeiro H1), táboas GFM, caixas de verificación de tarefas, bloques de cita GitHub Alert e TOC con anclas para títulos
- Filtro XSS isomorfo integrado mediante máquina de estados (bloquea `javascript:`, `vbscript:`, `data:` que non sexan imaxes e etiquetas/eventos perigosos)
- Distingue automaticamente entre prezos como `$100` e fórmulas en liña como `$E=mc^2$` / `$$...$$`, e importa dinamicamente `../math/_.js` cando sexa necesario
