# markdown nollaregulaarinen tilakone Markdown-tulkki

Puhtaalla JS-tilakoneella toteutettu CommonMark / GFM / Frontmatter / Math Markdown -tulkki ja HTML-kääntäjä, jonka ydintulkkauskoodi on nollaregulaarinen; sisältää isomorfisen HTML-turvallisuussuodattimen ja ladataan tarvittaessa dynaamisesti `ui/math` kaavojen renderöintiin.

## Käyttö

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ja `toHtml(md_text, opt)` käyttävät samoja renderöintivaihtoehtoja. Jokainen `mdOptions()`-kutsu luo itsenäisen instanssin.

- `setBreaks`, `setStripH1`, `setHeadingIds` ja `setExtBlank` ohjaavat vastaavasti rivinvaihtoa, H1-otsikoiden poistoa, otsikkoiden ID:n generointia sekä ulkoisten linkkien avaamista uudessa ikkunassa.
- `setPrefix(href_prefix, src_prefix = '')` asettaa linkkien ja resurssien etuliitteet yhdellä kertaa. Kun resurssien etuliite on tyhjä, linkkien etuliiteä käytetään uudelleen.
- `setHrefResolve(resolve)` määrittää mukautetun linkin ratkaisufunktion, jonka signatuuri on `resolve(raw, is_img)`. `is_img` erottaa kuvan osoitteen. Jos palautetaan tyhjäksi ei oleva merkkijono, sitä käytetään etusijassa; tyhjän arvon palauttimisessa palataan etuliitteen yhdistelmään.
- `setMathRender(render)` lisää matemaattisen kaavan renderöintifunktion, jonka signatuuri on `render(tex, display)`. Kun `display` on totta, renderöidään lohkokokoinen kaava. Jos funktio jätetään pois, palautetaan oletusarvona MathML.
- `setMathFont(url)` määrittää asynkronisen renderöinnin aikana ladattavan fonttityylitaulukon. Tyhjä merkkijono sulkee latauksen pois.
- `parse(md_text = '')` palauttaa lohkorakenteisen AST:n, `meta`-tiedot ja `has_math`. `mdBrief(md_text = '')` palauttaa `[title, body, meta]`. `render(md_text = '', opt?)` ja `toHtml(md_text = '', opt?)` palauttavat `{ html, title, desc, toc_li, meta, has_math }`.

## Ominaisuudet

- Nollaregulaarinen, puhtaasti merkkikohtainen tilakone, yhteensopiva selainten, Noden ja Bunin kanssa
- Frontmatter (tunnistetaan vain `tag`, `date`, `author` ja `publish`, kaikki valinnaisia; `tag` tukee `#a #b`- tai listamuotoa; `publish: false` -merkinnällä varustetut sivut esitellään luonnoksina kehitysmoodissa ja jätetään pois julkaisurakennuksesta; otsikkona käytetään vain ensimmäistä H1-otsikkoa), GFM-taulukot, tehtäväristeimet, GitHub Alert-lainauspaloja, otsikkokohdistimet (TOC)
- Sisäänrakennettu isomorfinen tilakonepohjainen XSS-suodatin (estää `javascript:`, `vbscript:`, muut kuin kuvatyyppiset `data:`-osoitteet sekä vaaralliset tunnisteet ja tapahtumat)
- Erottaa automaattisesti hinnat `$100` rivikaavoista `$E=mc^2$` / `$$...$$` ja ladataa tarvittaessa dynaamisesti `../math/_.js`
