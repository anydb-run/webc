# Parseri Markdown me makinë gjendjeshme pa shprehje rregullore

Parser dhe kompilator HTML për CommonMark / GFM / Frontmatter / Math Markdown, i implementuar me makinë gjendjeshme të pastër JS, kodi kryesor i analizimit pa asnjë shprehje rregullore, me filtrim të integruar sigurie HTML të izomorfik dhe import dinamik të `ui/math` për renderim formulash sipas nevojës.

## Përdorimi

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` dhe `toHtml(md_text, opt)` përdorin të njëjtat opsione renderimi. Çdo thirrje e `mdOptions()` krijon një instancë të pavarur.

- `setBreaks`, `setStripH1`, `setHeadingIds` dhe `setExtBlank` kontrollojnë përkatësisht ndërprerjet e rreshtit, heqjen e titujve të nivelit të parë, gjenerimin e ID-ve të titujve dhe hapjen e lidhjeve të jashtme në dritare të re.
- `setPrefix(href_prefix, src_prefix = '')` vendos njëkohësisht parashtesat për lidhjet dhe burimet; kur parashtesa e burimeve është e zbrazët, përdoret parashtesa e lidhjeve.
- `setHrefResolve(resolve)` vendos një funksion të personalizuar për zgjidhjen e lidhjeve, me nënshkrimin `resolve(raw, is_img)`, ku `is_img` dallon adresat e imazheve. Kur kthehet një varg jo i zbrazët, ai përdoret me përparësi; kur kthehet një vlerë e zbrazët, përdoret bashkimi me parashtesën.
- `setMathRender(render)` injekton një funksion renderimi për formula, me nënshkrimin `render(tex, display)`, ku `display` tregon nëse duhet renderuar formula si bllok. Nëse mungon, kthehet MathML-ja parazgjedhëse.
- `setMathFont(url)` përcakton fletën e stilit të fontit që ngarkohet gjatë renderimit asinkron; një varg i zbrazët e çaktivizon ngarkimin.
- `parse(md_text = '')` kthen AST-në e blloqeve, `meta` dhe `has_math`. `mdBrief(md_text = '')` kthen `[title, body, meta]`. `render(md_text = '', opt?)` dhe `toHtml(md_text = '', opt?)` kthejnë `{ html, title, desc, toc_li, meta, has_math }`.

## Karakteristikat

- Makinë gjendjeshme pa shprehje rregullore, bazuar vetëm në karaktere, me përputhshmëri për shfletues, Node dhe Bun
- Mbështet Frontmatter (njen vetëm `tag`, `date`, `author`, `publish`, të gjitha opcionale; `tag` mbështet `#a #b` ose stil me lista; faqet me `publish: false` parashikohen si skica në modalitetin e zhvillimit dhe nuk përfshihen gjatë ndërtimit për publikim; titulli merret vetëm nga H1 i parë), tabela GFM, kutiza përzgjedhjeje për detyra, blloqe citimi Alert të GitHub, TOC me skuta të titujve
- Filtrim XSS me makinë gjendjeshme të integruar të izomorfik (bllokon `javascript:`, `vbscript:`, `data:` jo-imazhe dhe etiketa/ngjarje të rrezikshme)
- Ndonat me automatikisht çmimin `$100` nga formulat brenda tekstit `$E=mc^2$` / `$$...$$`, duke importuar dinamikisht `../math/_.js` sipas nevojës
