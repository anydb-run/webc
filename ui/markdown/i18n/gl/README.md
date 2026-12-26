# Analizador Markdown con máquina de estados de caracteres sen expresións regulares

Analizador de CommonMark / GFM / Frontmatter / Math Markdown e compilador a HTML, implementados mediante unha máquina de estados en JS puro; o código central de análise non emprega expresións regulares, inclúe un filtro de seguridade HTML isomorfo e importa dinamicamente `ui/math` para renderizar fórmulas cando sexa necesario.

## Uso

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` e `toHtml(md_text, opt)` comparten as opcións de renderizado. Cada chamada a `mdOptions()` crea unha instancia independente.

- `setBreaks`, `setStripH1`, `setHeadingIds` e `setExtBlank` controlan, respectivamente, as quebras de liña, a eliminación dos títulos de nivel 1, a xeración de IDs de títulos e a apertura de ligazóns externas nunha nova xanela.
- `setPrefix(href_prefix, src_prefix = '')` establece nunha soa chamada os prefijos para as ligazóns e os recursos; cando o prefijo dos recursos está baleiro, reutilízase o das ligazóns.
- `setHrefResolve(resolve)` establece unha función personalizada para resolver ligazóns, cunha sinatura `resolve(raw, is_img)`; `is_img` permite distinguir as enderezas de imaxes. Cando se devolve unha cadea non baleira, úsase con prioridade; cando se devolve un valor baleiro, recórrese á concatenación cos prefijos.
- `setMathRender(render)` inxecta unha función para renderizar fórmulas, cunha sinatura `render(tex, display)`; cando `display` é verdadeiro, renderízase unha fórmula de bloque. Se se omite, devólvese o MathML predeterminado.
- `setMathFont(url)` especifica a folla de estilos da fonte que se carga durante o renderizado asíncrono; unha cadea baleira desactiva a carga.
- `parse(md_text = '')` devolve o AST de bloques, `meta` e `has_math`. `mdBrief(md_text = '')` devolve `[title, body, meta]`. `render(md_text = '', opt?)` e `toHtml(md_text = '', opt?)` devolven `{ html, title, desc, toc_li, meta, has_math }`.

## Características

- Máquina de estados de caracteres puros sen expresións regulares, compatible con navegadores, Node e Bun
- Soporta Frontmatter (só se reconocen `tag`, `date`, `author`, `publish`; todas opcionais; `tag` acepta a forma `#a #b` ou en lista; as páxinas marcadas como `publish: false` visualízanse como borrador en modo de desenvolvemento e omítense na compilación de publicación; o título só toma o primeiro H1), tabelas GFM, caixas de verificación de tarefas, blocos de cita de alertas de GitHub, anclas de título TOC
- Filtro XSS isomorfo integrado mediante máquina de estados (bloquea `javascript:`, `vbscript:`, `data:` que non sexan imaxes e etiquetas/eventos perigosos)
- Distingue automaticamente entre prezos como `$100` e fórmulas en liña como `$E=mc^2$` / `$$...$$`, e importa dinamicamente `../math/_.js` cando sexa necesario
