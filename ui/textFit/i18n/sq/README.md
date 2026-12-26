# Adaptimi i madhësisë së fontit

Përdor masim me offscreen canvas dhe planifikim dinamik për ndarjen e rresheve, duke llogaritur automatikisht madhësinë më të balancuar dhe më të përshtatshme me gjerësinë e anës, pa reflow në DOM.

## Pika kyse të integrimit

Eksporti i parazgjedhur `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Kthen `[sync, stop]`. Kur kalohet `prop`, shkrir në ndryshuesin CSS të specifikuar (p.sh. `'--hero-size'`); kur lëhet bosh, shkrir drejtë në `fontSize`.

Komponenti llogarit menjëherë një herë gjatë montimit dhe ripërdor `watchLayout` nga `dom/resize.js` për të monitoruar njëkohësisht `ResizeObserver`, `document.fonts.ready` dhe `loadingdone`; pas ndërrimit të tekstit ose gjuhës, thërrret `sync()` për përditësim. Nëse përmbajtja është bosh ose gjerësia e kontejnerit është `0`, përditësimi anulohet. Thirrja e `stop()` shkëput dëgjuesit dhe pastëron stilet inline ose ndryshoret e shkruara.

Pyrja e algirit pa varësi nga DOM `ui/textFit/fit.js` mund të hyhet veçmes dhe të ri-përdoret gjatë testeve ose ndërtimit.

## Shembull përdorimi

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Thirrje manuale pas ndryshimit të tekstit
sync()
// Pastrim gjatë çmontimit
stop()
```

## Parametër dhe vlera e kthyer

- `el`: elementi i tekstit që kërkon adaptim të madhësisë së fontit
- `min_size = 16`: madhësia minimale e fontit (px)
- `max_size = 26`: madhësia maksimale e fontit (px)
- `prop = ''`: emri i ndryshuesit CSS synues; nëse është bosh, shkrir në `el.style.fontSize`
- `max_lines = 4`: numri maksimal i rresheve të lejuara
- Kthen `[sync, stop]`: funksioni i ripërllogaritjes manuale dhe funksioni i pastrimit idempotent
