# Zökkenőmentes selyemfényű vászonháttér

Az egész webhelyre egységes, világosszürke-fehér selyemfényű hátteret és alapvető tördelési visszaállítást biztosít, amely a `.Bg` segítségével önálló vászontartályokban is újra felhasználható.

## Csatlakoztatási szempontok

Az alkalmazás belépési pontjában egyszer importálja az `import './ui/Bg/_.js'` utasítást, és máris alkalmazásra kerül az oldal teljes háttérképe és betűtípus-szabályzata. Helyi konténerekhez a `Bg` osztályt használja. Nincs bekötési visszahívás vagy elbontási fogantyú.

## Használati példa

```js
const canvas = $div('Bg')
```

## Stílusleírás

- Az `@layer base` rétegben egységesen állítsa be az `html, :host` globális, sans-serif változó betűtípusát (`t`), a sima görgetést és a betűkéslet finomhangolását, hogy ne írja felül az összetevők helyi prioritását
- Automatikusan állítsa be az `html, body` rögzített nézettéri háttérképét (`svg/bg.svg`), valamint a fő tintaszínét (`var(--c-ink, #111)`)
- A `code, kbd, samp, pre` elemekhez, valamint a `.Mono` segédosztályhoz (beleértve a `.Mono > input` és a `.Mono > textarea` elemeket) egységesen konfigurálja a `c` monospaced betűtípust, és engedélyezze a formamezők számára a `font-family: inherit` beállítást
- A `.Bg` stílusosztály közvetlenül alkalmazható egyes blokkok háttérkitöltésére.
