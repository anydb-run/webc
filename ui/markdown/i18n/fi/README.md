# markdown nollaregulaarinen tilakone Markdown-tulkki

Puhtaalla JS-tilakoneella toteutettu CommonMark / GFM / Frontmatter / Math Markdown -tulkki ja HTML-kääntäjä, jonka ydintulkkauskoodi on nollaregulaarinen; sisältää isomorfisen HTML-turvallisuussuodattimen ja ladataan tarvittaessa dynaamisesti `ui/math` kaavojen renderöintiin.

## Käyttö

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynkroninen renderöinti: ui/math ja WOFF2-fontit ladataan dynaamisesti vasta, kun matemaattisia kaavoja havaitaan
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synkroninen tulkkaus ja renderöinti
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Ominaisuudet

- Nollaregulaarinen, puhtaasti merkkikohtainen tilakone, yhteensopiva selainten, Noden ja Bunin kanssa
- Tukee Frontmatteria (tunnistaa vain `tag`, `date`, `author` ja `publish`, jotka kaikki voidaan jättää pois; `tag: #a #b` tai luettelomuoto, `publish: false` -sivut ohitetaan suoraan rakennettaessa, ja otsikoksi otetaan vain ensimmäinen H1), GFM-taulukoita, tehtäväruutuja, GitHub Alert -sitaattilohkoja sekä otsikoiden ankkureihin perustuvaa sisällysluetteloa.
- Sisäänrakennettu isomorfinen tilakonepohjainen XSS-suodatin (estää `javascript:`, `vbscript:`, muut kuin kuvatyyppiset `data:`-osoitteet sekä vaaralliset tunnisteet ja tapahtumat)
- Erottaa automaattisesti hinnat `$100` rivikaavoista `$E=mc^2$` / `$$...$$` ja ladataa tarvittaessa dynaamisesti `../math/_.js`
