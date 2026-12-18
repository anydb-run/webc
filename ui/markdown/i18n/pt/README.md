# markdown: analisador Markdown com máquina de estados sem regex

Analisador e compilador HTML para CommonMark / GFM / Frontmatter / Math Markdown, implementado como máquina de estados em JS puro. O código central de análise não utiliza expressões regulares, possui filtro de segurança HTML isomorfo integrado e importa dinamicamente `ui/math` para renderizar fórmulas conforme necessário.

## Como usar

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderização assíncrona: carrega dinamicamente ui/math e as fontes WOFF2 apenas quando fórmulas matemáticas são detectadas
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Análise e renderização síncronas
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Recursos

- Máquina de estados baseada em caracteres, sem regex, compatível com navegadores, Node e Bun
- Suporte a Frontmatter (reconhece apenas `tag`, `date`, `author` e `publish`, todos opcionais; `tag: #a #b` ou formato de lista; páginas com `publish: false` são ignoradas na compilação; o título utiliza apenas o primeiro H1), tabelas GFM, caixas de seleção de tarefas, blocos de citação GitHub Alert e TOC com âncoras de título.
- Filtro XSS isomorfo integrado com máquina de estados (bloqueia `javascript:`, `vbscript:`, `data:` não imagem e tags/eventos perigosos)
- Distingue automaticamente preços como `$100` de fórmulas inline como `$E=mc^2$` / `$$...$$`, importando dinamicamente `../math/_.js` conforme necessário
