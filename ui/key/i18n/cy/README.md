# Canfod cyflwr mewnbwn bysellfwrdd a thrigio hygyrchedd

Darperir canfod elfennau mewnbwn golygadwy a phlygu gweithredu bysellfwrdd â Enter / Space, ar gyfer botymau addasiedig a bysellau byr cyffredinol.

## Pwyntiau Allweddol Cysylltu

Pan fyddwch yn cysylltu actiwn bysellfwrdd i elwenni addasol, defnyddiwch `onKeyTap(el, fn)` i gysylltu bysellau Enter a'r bysell gwan, a phan ddadgysylltir, gweithredwch y ffwythiant dad-gysylltu a ddychwelir. Mae botymau gwreiddiol eisoes yn cynnwys ymddygiad actiwn bysellfwrdd. Gellir defnyddio `isEditable(event.target)` yn gyntaf i eithrio mewnbwn testun ar gyfer byssellau byr y dudalen.

## Enghraifft defnydd

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Rhyngwyneb allforio

- `isEditable(el)`：Canfod a yw nod yn `INPUT`, `TEXTAREA`, `SELECT` neu ardal golygadwy
- `onKeyTap(el, fn)`：Plygu gweithredu bysellau `Enter` a `Space` i nodau botymau anbrodorol, a dychwelyd ffwythiant dadblegu

## Rhestrau, gridiau a thabiau

- `verticalStep(event)` yn dychwelyd `-1` ar gyfer y bysell i fyny ac `1` ar gyfer y bysell i lawr.
- `horizontalStep(event, root?)` yn trin bysellau chwith a dde yn ôl cyfeiriad darllen. Yn ddiofyn, mae'n defnyddio cyfeiriad y dogfen; pan dderbynnir cynhwysydd, mae'n penderfynu yn ôl cyfeiriad lluniadu gwirioneddol y cynhwysydd.
- Mae'r ddau ffwythiant yn atal ymddygiad diofyn y bysellau cyfeiriadol cyfatebol yn unig. Ar gyfer bysellau eraill, bysellau yn ystod cyfansoddi IME, a digwyddiadau sydd eisoes wedi eu trin, maent yn dychwelyd `0`.
- `cycleIndex(index, delta, size)` yn cylchdroi ar draws penau'r rhestr yn ôl y cam `1` neu `-1`. Pan nad oes unrhyw ddewis wedi'i wneud, mae'n dechrau o'r elfen gyntaf neu'r elfen olaf; ar gyfer rhestr wag, mae'n dychwelyd `-1`.
