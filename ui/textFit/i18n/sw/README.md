# Ukubwa wa fonti wa maandishi unaojirekebeshia

Inatumia upimaji wa canvas ya nje ya skrini na mpangilio wa hatua kwa hatua katika kukata mstari, chini ya hali ya kujipanga upya sifuri kwa DOM, ili kukokotoa kiotomatiki ukubwa wa fonti unaostawi zaidi na unalingana na upana wa container。

## Vilele vya uingizaji

Utoaji wa chaguo-msingi `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Inarudisha `[sync, stop]`. Wakati `prop` inatolewa, inandikwa katika kigumo cha CSS kilichopangiwa (k.m., `'--hero-size'`); ikiwa imeondolewa, inandikwa moja kwa moja kwenye `fontSize`。

Wakati inapounganishwa, komponenti hutathmini mara moja, na hutumia upya `watchLayout` kutoka `dom/resize.js` kufuatilia kwa pamoja `ResizeObserver`, `document.fonts.ready` na `loadingdone`; baada ya kubadilisha maandishi au lugha, inaita `sync()` ili kusanisha upya. Maudhui yakiwa wazi au upana wa ikiti ukiwa `0`, sasisho huondolewa. Kuita `stop()` hutengeneza ufuatiliaji na kufuta style za ndani au vigezo vilivyowekwa.

Mwanzo safi wa algoriti `ui/textFit/fit.js` haitegemei DOM, na unaweza kuingizwa peke yake na kutumika tena katika majaribio au wakati wa ujenzi。

## Mifano ya matumizi

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Tuma kwa mkono baada ya kubadilika kwa maandishi
sync()
// Safisha wakati wa kutolewa
stop()
```

## Vigezo na matokeo ya kurudishwa

- `el`: Kipengele cha maandishi kinachohitaji ukubwa wa fonti unaojirekebeshia
- `min_size = 16`: Ukubwa wa fonti wa chini (px)
- `max_size = 26`: Ukubwa wa fonti wa juu (px)
- `prop = ''`: Jina la kigumo cha CSS cha lengo; ikiwa tupu, inandikwa kwenye `el.style.fontSize`
- `max_lines = 4`: Idadi ya vishale inayoruhusiwa
- Inarudisha `[sync, stop]`: kazi ya kukokotoa upya kwa mkono na kazi ya kutunza ya usawa
