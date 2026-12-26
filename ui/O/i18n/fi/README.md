# Sinisen rengasosion alaotsikko

Kevyt luvun otsikko, jossa on `#0071e3`-sininen ontto rengasmerkki. Oikealle puolelle voi liittää lisäelementtipaikan.

## Liittämisen keskeiset kohdat

Käytä vain `O(dom, title)` luodaksesi luvun otsikon. Jos oikealle puolelle haluat lisätä toimintopainikkeet, anna `rightRender(extra)`, ja palauta tapahtumien irrotusfunktio otsikkokomponentille siivousta varten. `setTitle(text)` säilyttää oikeanpuoleisen sisällön otsikkoa päivitettäessä.

## Käyttöesimerkki

```js
const [setTitle, unmount] = O(section_el, 'Komponenttidokumentti')
```

## Parametrit ja palautusarvot

- `dom`：Kiinnityssolmu
- `title`：Otsikkoteksti
- `rightRender(extra)`：Valinnainen oikeanpuoleisen paikan renderöintifunktio, voi palauttaa siivousfunktion
- Palauttaa `[setTitle, unmount]`: Otsikon päivitysfunktion ja purkutilanteen siivousfunktion
