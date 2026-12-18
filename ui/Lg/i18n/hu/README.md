# Folyadékos üveg alapanyag és design tokenok

Teljes webhelyre kiterjedő, egységes `:root` CSS-vizuális és elrendezési változótokeneket, valamint `.Lg` félig áttetsző, folyékonyüveg-felületosztályt biztosít, amelyek lehetővé teszik a gazdapplikáció számára, hogy a változók felülírásával egyetlen lépésben testre szabja a témát és az oldalszélességet.

## Használati példa

```js
const panel = $div('Lg')
```

## Beépített változók és stílusok

- Színtokenek: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Felületi átmenetek és a cím textúrája: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, valamint az egységesen definiált, újrahasznosítható átmenetek: `--bg-ctl` (gomb/legördülőmenü üvegfelülete), `--bg-err` (figyelmeztető piros), `--bg-hint` (a témaszín halvány árnyalata), `--bg-lift`/`--bg-lift-hot` (világos emelt felület és hover-állapot), `--bg-code` (kód háttér); az összetevők közvetlenül a `var(--bg-*)`-t használják, így már nem kell külön-külön biztosítási átmenetet megadni
- Elrendezési és ritmusjelölők: `--w-max` (globális maximális konténerszélesség, alapértelmezés: `1360px`), `--pad-x` (asztali nézet: `24px` / mobil nézet: `16px`), `--sp-sec` (a fejezetcímek feletti szegély: `16px` / mobil nézet: `14px`), `--nav-top` (a rögzített oldalsáv felső eltolása: `68px`; a `:root.NavHide` összecsukott állapotban automatikusan `16px`-re vált)
- Stílusosztály `.Lg`: félig átlátszó mat üveg háttér, vékony keret és felső belső kiemelés
