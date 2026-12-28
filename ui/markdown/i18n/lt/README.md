# „Markdown" nulinių reguliariųjų išraiškų būsenų mašinos „Markdown" analizatorius

Grynai JS būsenų mašinos pagrindu sukurtas CommonMark / GFM / Frontmatter / Math „Markdown" analizatorius ir HTML kompiliatorius. Pagrindinis analizavimo kodas nenaudoja reguliariųjų išraiškų, turi integruotą izomorfinį HTML saugos filtrą ir prireikus dinamiškai importuoja `ui/math` formulių atvaizdavimui.

## Naudojimas

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ir `toHtml(md_text, opt)` naudoja bendras atvaizdavimo parinktis. Kiekvienas `mdOptions()` kvietimas sukuria nepriklausomą instanciją.

- `setBreaks`, `setStripH1`, `setHeadingIds` ir `setExtBlank` atitinkamai valdo eilučių pertraukimą, pirmo lygio antraščių šalinimą, antraščių ID generavimą ir išorinių nuorodų atidarymą naujame lange.
- `setPrefix(href_prefix, src_prefix = '')` viename kvietime nustato nuorodų ir išteklių priešdėlius; kai išteklių priešdėlis tuščias, pakartotinai naudojamas nuorodų priešdėlis.
- `setHrefResolve(resolve)` nustato pasirinktinę nuorodų sprendimo funkciją, kurios parašas – `resolve(raw, is_img)`, o `is_img` leidžia atskirti paveikslėlio adresus. Grąžinus netylią eilutę, ji turia pirmenybę; grąžinus tuščią reikšmę, grįžtama prie priešdėlio sujungimo.
- `setMathRender(render)` įterpia formulių atvaizdavimo funkciją, kurios parašas – `render(tex, display)`; kai `display` yra tiesa, atvaizduojamos bloko lygio formulės. Jei neįterpta, grąžinamas numatytasis MathML.
- `setMathFont(url)` nurodo šrifto stilių lapą, įkeliamą asinchroninio atvaizdavimo metu; tuščia eilutė įkėlimą išjungia.
- `parse(md_text = '')` grąžina blokinį AST, `meta` ir `has_math`. `mdBrief(md_text = '')` grąžina `[title, body, meta]`. `render(md_text = '', opt?)` ir `toHtml(md_text = '', opt?)` grąžina `{ html, title, desc, toc_li, meta, has_math }`.

## Savybės

- Nulinės reguliariųjų išraiškų, tik simboliu grindžiama būsenų mašina, suderinama su naršyklėmis, Node ir Bun
- Palaikomas Frontmatter (atpažįstami tik `tag`, `date`, `author`, `publish`; visi yra nepraivalomi; `tag` palaiko `#a #b` arba sąrašo formą; `publish: false` žymėtas puslapis vystymo režime rodomas kaip juodraštis, paskelbimo rinkimo metu praleidžiamas; antraštė imama tik iš pirmojo H1), GFM lentelės, užduočių patikrinimo langeliai, GitHub perspėjimo citavimo blokai, antraščių sraigtų TOC
- Integruotas izomorfus būsenų mašinos XSS filtras (blokuoja `javascript:`, `vbscript:`, ne paveikslėlių `data:` bei pavojingas žymas/įvykius)
- Automatiškai atskiria kainą `$100` nuo eilutinės formulės `$E=mc^2$` / `$$...$$`, prireikus dinamiškai importuoja `../math/_.js`
