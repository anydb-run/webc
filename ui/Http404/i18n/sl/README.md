# Komponenta za stran z napako 404

Osredotočeno obvestilo o napaki 404 in interaktivna komponenta z duhcom iz tekočega stekla, ki vključuje spremljanje z očmi, izstreljevanje jeznega laserja ter skrito funkcijo ponovnega rojstva ob eksploziji klikom. Omogoča takojšni preklop ciljne povezave in jezika prek `setHref` in `$i18n`.

## Ključne točke povezave

Za statična spletna mesta je dovolj posredovati naslov domače strani. Če mora enostranska aplikacija prevzeti nadzor nad operacijo vračanja, zagotovite `onHome(href, event)`. Po preklopu jezika pokličite `setHref(next)`; povratni klic prejme nov naslov. Ob zapustitvi strani z napako pokličite `unmount()`.

## Primer uporabe

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametri in vračane vrednosti

- `dom`: element ciljne vsebnice, v katero se komponenta pritrdi
- `home_href`: povezava do domače strani, privzeto `'/'`
- `onHome(href, event)`: neobvezna povratna funkcija za zajemanje klika na gumb za vračilo (pogosto se uporablja za prehode s PJAX)
- Vračana vrednost `[setHref, unmount]`: `setHref(next_href)` posodobi povezavo na gumbu za vračilo, `unmount()` pa počisti animacijski cikel, plasti laserja in platna ter uniči komponento
