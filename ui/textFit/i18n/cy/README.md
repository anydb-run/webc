# Addasu maint ffont testun yn awtomatig

Defnyddir mesur ar ganfas i ffwrn i'r sgwîn a rhaniad llinell tr programio dynaig i gyfrifo'n awtomatig y maint ffont mwy cydbwys sy'n ffitio lled y cynhwysydd, heb adleoliad DOM.

## Pwyntiau integreiddio

Cyflwynir `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)` yn ddiofyn. Dychwela `[sync, stop]`. Pan nodir `prop`, ysgrifennir i newidyn CSS penodedig (er enghraifft `'--hero-size'`); os na nodir, ysgrifennir yn uniongyrchol i `fontSize`.

Mae'r cydrannau'n cyfrifo unwaith ar unwaith wrth eu gorlwytho, ac mae'n aildefnyddio `watchLayout` o `dom/resize.js` i wrando ar `ResizeObserver`, `document.fonts.ready` a `loadingdone` ar un pryd; wrth i destun neu iaith newid, gelwir `sync()` i adnewyddu. Caewir newid pan fo'r cynnwys yn wag neu led y cysyn yn `0`. Wrth alw `stop()`, datgysyllir y monitro a glirir y stylau mewnlin neu newynnau a sgrifennwyd.

Mae `ui/textFit/fit.js` yn fynegol algorithm pur, heb ddim dibyniaeth ar DOM; gellir ei fewnforio ar ei phen ei hun ac ei hailddefnyddio mewn prawf neu gyfnod adeiladu.

## Enghraifft defnydd

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Cychwyn yn llawrydol ar ôl i'r testun newid
sync()
// Glanhau wrth ddadbynnu
stop()
```

## Paramedrau a gwerth dychwelyd

- `el`：element testun sydd angen addasu maint ffont
- `min_size = 16`：maint ffont lleiaf (px)
- `max_size = 26`：maint ffont mwyaf (px)
- `prop = ''`：enw newidyn CSS targedig, os wag ysgrifennir i `el.style.fontSize`
- `max_lines = 4`：nifer mwyaf o linellau a ganiateir
- Dychwela `[sync, stop]`：swyddogaeth ailgyfrifo llawrydol a swyddogaeth glanhau idempwys
