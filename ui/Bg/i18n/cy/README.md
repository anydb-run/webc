# Cefndir canvas silw, golau meddal, heb ffiniau

Darparia cefndir silw, golau meddal mewn gwyn-lwyd ysgafn unffurf ar draws y wefan gyfan, ynghyd â gwrthosod fformatio sylfaenol; gellir ei aildefnyddio ar gynhwysyddion canvas annibynnol drwy `.Bg`.

## Enghraifft o ddefnydd

```js
const canvas = $div('Bg')
```

## Esboniad o'r arddull

- Yn `@layer base`, gosod yn unigol ar `html, :host` y ffont newidiol heb seriffau ar draws y system `t`, sgrolio llyfn a addasu ffontiau, gan osgoi drosi blaenoriaeth leol y cydrannau
- Gosod yn awtomatig cefndir golwg sefydlog `svg/bg.svg` a'r prif liw inc `var(--c-ink, #111)` ar `html, body`
- Ar gyfer `code, kbd, samp, pre` a'r dosbarth offer `.Mono`（gan gynnwys `.Mono > input` / `.Mono > textarea`), gosod yn unigol y ffont lled cyfartal `c`, a galluogi `font-family: inherit` ar gyfer cydrannau ffurflen
- Gellir defnyddio'r dosbarth arddull `.Bg` yn uniongyrchol i lenwi cefndir blociau lleol
