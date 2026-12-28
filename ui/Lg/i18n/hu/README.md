# Folyadékos üveg alapanyag és design tokenok

Teljes webhelyre kiterjedő, egységes `:root` CSS-vizuális és elrendezési változótokeneket, valamint `.Lg` félig áttetsző, folyékonyüveg-felületosztályt biztosít, amelyek lehetővé teszik a gazdapplikáció számára, hogy a változók felülírásával egyetlen lépésben testre szabja a témát és az oldalszélességet.

## Beépítési tudnivalók

Az üveganyagot használó komponens belépési pontjában importálja a `./ui/Lg/_.js` fájlt. Adja közvetlenül a konténerhez az `Lg` osztályt, vagy hivatkozzon a komponens stílusában az alábbi változókra. A témalefedést a megfelelő konténeren kell alkalmazni, JavaScript-visszahívások regisztrálására nincs szükség.

## Használati példa

```js
const panel = $div('Lg')
```

## Általános ikonok

A `mask-image` segítségével hivatkozzon a `--ico-chevron` (hajlított nyíl), a `--ico-check` (pipa) vagy a `--ico-clear` (kör alakú törlés) ikonra, és használja a `currentColor` értéket, hogy az ikon kövesse a szöveg színét. A hajlított nyíl alapértelmezés szerint jobbra mutat. Az `scale var(--ico-forward-x) 1` beállítás előrefelé, a `scale var(--ico-back-x) 1` beállítás pedig visszafelé irányt jelez. Az irányt a legközelebbi `dir="rtl"` vagy `dir="ltr"` konténer határozza meg.

## Beépített változók és stílusok

- Színtokenek: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Felületi átmenetek és a cím textúrája: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, valamint az egységesen definiált, újrahasznosítható átmenetek: `--bg-ctl` (gomb/legördülőmenü üvegfelülete), `--bg-err` (figyelmeztető piros), `--bg-hint` (a témaszín halvány árnyalata), `--bg-lift`/`--bg-lift-hot` (világos emelt felület és hover-állapot), `--bg-code` (kód háttér); az összetevők közvetlenül a `var(--bg-*)`-t használják, így már nem kell külön-külön biztosítási átmenetet megadni
- Elrendezési és ritmusjelölők: `--w-max` (globális maximális konténerszélesség, alapértelmezés: `1360px`), `--pad-x` (asztali nézet: `24px` / mobil nézet: `16px`), `--sp-sec` (a fejezetcímek feletti szegély: `16px` / mobil nézet: `14px`), `--nav-top` (a rögzített oldalsáv felső eltolása: `68px`; a `:root.NavHide` összecsukott állapotban automatikusan `16px`-re vált)
- A `.Lg` osztály áttetsző, szürkés üveghatású hátteret, vékony keretet és felső fényhatást biztosít.
- A `.LgPanel` osztály biztosítja a legördülő panel keretét, árnyékát és a megjelenítési terület méretkorlátait. A `.LgOption` osztály Flex segítségével egymás mellett igazítja az opció nevét és a kiegészítő szöveget.
- A `.LgEllipsis` elipszissel jeleníti meg a rendelkezésre álló szélességet meghaladó egysoros szöveget. Beágyazott Flex-konténerben használva a zsugorítandó szülőelemhez állítsa be a `min-width: 0` értéket.
