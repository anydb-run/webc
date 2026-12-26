# Sjálfvirk stafstærðarlögun

Með mælingum á fráskjárs-kanvasi og dýnamískri áætlun í línuskurð er sjálfkrafa reiknað sú stafstærð sem er jafnvægast og best passar við breidd hófs, án neinnar DOM-endurútskanntunar.

## Lykilatriði við innleiðingu

Sjálfgefinn útflutningur er `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Skilar `[sync, stop]`. Þegar `prop` er veitt er skrifað í tiltekna CSS-breytu (t.d. `'--hero-size'`); ef hún er ekki til er skrifað beint í `fontSize`.

Hluturinn reiknar strax einu sinni þegar hann er íbúinn og endurnýtir `watchLayout` úr `dom/resize.js` til að hreista samtíma að `ResizeObserver`, `document.fonts.ready` og `loadingdone`; eftir að texti eða tungumál er skipt út er kallið á `sync()` til fræsingar. Ef innihaldið er tómt eða breidd ígætuls er `0`, er uppfærsla sleppt. Er kallið á `stop()`, eru hlýðnir aflagaðar og innfelldar stillingar eða breytur sem voru rittaðar inn eyddar.

Inngangur að hreinni reikniaðferð, `ui/textFit/fit.js`, er óháður DOM og má flytja inn einn og sér til endurnýtingar í prófunum eða við byggingu.

## Dæmi um notkun

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Handvirk kveikja eftir því sem texti breytist
sync()
// Hreinsun við losun
stop()
```

## Stiklar og skild gildi

- `el`: textaeining sem þarf sjálfvirkri stafstærðarlögun
- `min_size = 16`: lágmarksstafstærð (px)
- `max_size = 26`: hámarksstafstærð (px)
- `prop = ''`: heiti á ámark CSS-breytu; ef tómt, skrifast í `el.style.fontSize`
- `max_lines = 4`: hámarks fjöldi lína
- Skild gildi `[sync, stop]`: handvirk endurútreikningsfall og óáhrifavirk hreinsunarfall
