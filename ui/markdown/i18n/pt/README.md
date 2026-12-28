# markdown: analisador Markdown com máquina de estados sem regex

Analisador e compilador HTML para CommonMark / GFM / Frontmatter / Math Markdown, implementado como máquina de estados em JS puro. O código central de análise não utiliza expressões regulares, possui filtro de segurança HTML isomorfo integrado e importa dinamicamente `ui/math` para renderizar fórmulas conforme necessário.

## Como usar

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` e `toHtml(md_text, opt)` compartilham as mesmas opções de renderização. Cada chamada a `mdOptions()` cria uma instância independente.

- `setBreaks`, `setStripH1`, `setHeadingIds` e `setExtBlank` controlam, respectivamente, a quebra de linha, a remoção de títulos de nível 1, a geração de IDs de títulos e a abertura de links externos em nova janela.
- `setPrefix(href_prefix, src_prefix = '')` define de uma só vez os prefixos de links e recursos. Quando o prefixo de recursos está vazio, o prefixo de links é reutilizado.
- `setHrefResolve(resolve)` define uma função personalizada para resolução de links, com a assinatura `resolve(raw, is_img)`, em que `is_img` distingue endereços de imagens. Se retornar uma string não vazia, ela é usada com prioridade; se retornar um valor nulo, recorre-se à concatenação com o prefixo.
- `setMathRender(render)` injeta uma função de renderização de fórmulas, com a assinatura `render(tex, display)`, em que `display` verdadeiro indica renderização de fórmula em nível de bloco. Se omitido, retorna MathML padrão.
- `setMathFont(url)` especifica a folha de estilo de fonte carregada durante a renderização assíncrona. Uma string vazia desativa o carregamento.
- `parse(md_text = '')` retorna o AST em nível de bloco, `meta` e `has_math`. `mdBrief(md_text = '')` retorna `[title, body, meta]`. `render(md_text = '', opt?)` e `toHtml(md_text = '', opt?)` retornam `{ html, title, desc, toc_li, meta, has_math }`.

## Recursos

- Máquina de estados baseada em caracteres, sem regex, compatível com navegadores, Node e Bun
- Suporte a Frontmatter (reconhece apenas `tag`, `date`, `author`, `publish`, todos opcionais; `tag` aceita `#a #b` ou notação de lista; páginas com `publish: false` são pré-visualizadas como rascunho em modo de desenvolvimento e ignoradas no build de publicação; o título é extraído apenas do primeiro H1), tabelas GFM, caixas de seleção de tarefas, blocos de citação de alerta do GitHub, TOC com âncoras de títulos
- Filtro XSS isomorfo integrado com máquina de estados (bloqueia `javascript:`, `vbscript:`, `data:` não imagem e tags/eventos perigosos)
- Distingue automaticamente preços como `$100` de fórmulas inline como `$E=mc^2$` / `$$...$$`, importando dinamicamente `../math/_.js` conforme necessário
