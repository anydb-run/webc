# Teksta fonta lieluma automātiska pielāgošana

Izmanto offscreen canvas mērījumus un dinamisko programmēšanu rindu laušanai, lai, neizraisot DOM reflow, automātiski aprēķinātu optimāli līdzsvarotu fonta lielumu, kas atbilst konteinera platumam.

## Integrācijas galvenie punkti

Noklusējuma eksports: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Atgriež `[sync, stop]`. Ievadot `prop`, vērtība tiek rakstīta norādītajā CSS mainīgajā (piem., `'--hero-size'`); ja to izlaiž, raksta tieši uz `fontSize`.

Komponents pie montāžas nekavējoties veic vienu aprēķinu un atkārtojot izmanto `dom/resize.js` moduļa `watchLayout`, vienlaikus novērojot `ResizeObserver`, `document.fonts.ready` un `loadingdone`; pēc teksta vai valodas maiņas izsauc `sync()`, lai atjauninātu. Ja saturs ir tukšs vai konteinera platums ir `0`, atjaunināšana tiek izlaista. Izsaucot `stop()`, novērošana tiek pārtraukta un dzēsti ierakstītie inline stili vai mainīgie.

Tīra alģoritma ieeja `ui/textFit/fit.js` nav atkarīga no DOM un to var importēt atsevišķi, izmantojot testos vai build periodā.

## Lietošanas piemēri

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuāli izsaukt pēc teksta maiņas
sync()
// Notīrīt demontējot
stop()
```

## Parametri un atgrieztās vērtības

- `el`: teksta elements, kuram jāpielāgo fonta lielums
- `min_size = 16`: minimālais fonta lielums (px)
- `max_size = 26`: maksimālais fonta lielums (px)
- `prop = ''`: mērķa CSS mainīgā nosaukums; ja ir tukšs, raksta uz `el.style.fontSize`
- `max_lines = 4`: pieļaujamais maksimais rindu skaits
- Atgriež `[sync, stop]`: manuāla pārrēķina funkcija un idempenta notīrīšanas funkcija
