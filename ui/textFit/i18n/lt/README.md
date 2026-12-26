# Automatinis teksto šrifto dydžio prisitaikymas

Naudojamas neekraninis canvas matavimui ir dinaminis programavimas eilučių skaidymui – taip automatiškai skaičiuojamas subalansuotas šrifto dydis, pritaikytas konteinerio pločiui, be jokio DOM reflo.

## Integravimo pagrindai

Numatytasis eksportas: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Grąžina `[sync, stop]`. Jei nurodytas `prop`, įrašoma į nurodytą CSS kintamąjį (pvz., `'--hero-size'`); jei nenurodytas, tiesiogiai įrašoma į `fontSize`.

Komponentas, prisijungus prie DOM, iš karto atlieka apskaitą vieną kartą, iš naujo naudodamas `dom/resize.js` modulyje esančią `watchLayout` funkciją, vienu metu stebėdamas `ResizeObserver`, `document.fonts.ready` ir `loadingdone` įvykius; pakeitus tekstą ar kalbą, kviečiama `sync()` atnaujinimui. Jei turinys tuščias arba konteinerio plotis lygus `0`, atnaujinimas praleidžiamas. Kai kviečiama `stop()`, stebėjimas nutraukiamas ir ištrinami užrašyti vidaus stiliai ar kintamieji.

Grynai algoritmikas įėjimas `ui/textFit/fit.js` nepriklauso nuo DOM, jį galima atskirai importuoti ir panaudoti testuose ar statymo etape.

## Naudojimo pavyzdys

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Rankinis paleidimas pasikeitus tekstui
sync()
// Valymas iškeliant
stop()
```

## Parametrai ir grąžinama vertė

- `el`: teksto elementas, kuriam reikalingas automatinis šrifto dydžio prisitaikymas
- `min_size = 16`: minimalus šrifto dydis (px)
- `max_size = 26`: maksimalus šrifto dydis (px)
- `prop = ''`: tikslinis CSS kintamasis; jei tuščias, įrašoma į `el.style.fontSize`
- `max_lines = 4`: didžiausias leidžiamas eilučių skaičius
- Grąžinama `[sync, stop]`: rankinio perskaičiavimo funkcija ir idempotinis valymo funkcija
