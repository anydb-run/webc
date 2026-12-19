# 404 klaidos puslapio komponentas

Suvienodrintas 404 pranešimas su interaktyviu skysto stiklo vaiduokliuku: akys seka žvilgsnį, galima paleisti pykčio lazerį, o paspaudus komponentas sprogsta ir atgimsta. Per `setHref` ir `$i18n` galima vietoje pakeisti tikslinę nuorodą ir kalbą.

## Prieigos pagrindai

Statinei svetainei pakanka perduoti pagrindinio puslapio adresą. Jei vieno puslapio programai reikia perimti grąžinimo veiksmą, pateikite `onHome(href, event)`. Pakeitus kalbą, iškvieskite `setHref(next)` – atšaukiamoji funkcija gaus naują adresą. Paliekant klaidos puslapį, iškvieskite `unmount()`.

## Naudojimo pavyzdys

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: prie kurio tvirtinamas konteinerio elementas
- `home_href`: nuoroda į pagrindinį puslapį, pagal nutylėjimą `'/'`
- `onHome(href, event)`: neprivalomas skambutis, perimantis grįžimo mygtuko paspaudimą (dažnai naudojamas PJAX šuoliams)
- Grąžinamosios reikšmės `[setHref, unmount]`: `setHref(next_href)` atnaujina grįžimo mygtuko nuorodą, o `unmount()` sustabdo animacijos ciklą, išvalo lazerio ir drobės sluoksnius bei sunaikina komponentą
