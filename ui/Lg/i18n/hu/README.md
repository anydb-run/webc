# Folyadékos üveg alapanyag és design tokenok

Teljes webhelyre kiterjedő, egységes `:root` CSS-vizuális és elrendezési változótokeneket, valamint `.Lg` félig áttetsző, folyékonyüveg-felületosztályt biztosít, amelyek lehetővé teszik a gazdapplikáció számára, hogy a változók felülírásával egyetlen lépésben testre szabja a témát és az oldalszélességet.

## Használati példa

```js
const panel = $div('Lg')
```

## Beépített változók és stílusok

- Színtokenek: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Felületi átmenetek és címtextúra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Elrendezési és ritmustokenek: `--w-max` (globális maximális konténerszélesség, alapértelmezés: `1360px`), `--inset-x` (kapszula/oldalsáv optikai belső margó-kompenzáció: `21px`), `--pad-x` (asztali: `24px` / mobil: `16px`), `--sp-sec` (fejezetcím feletti fehér tér: `16px` / mobil: `14px`), `--nav-top` (rögzített oldalsáv felső eltolása: `68px`; `:root.NavHide` összeszorított állapotban automatikusan `16px`-re vált)
- Stílusosztály `.Lg`: félig átlátszó mat üveg háttér, vékony keret és felső belső kiemelés
