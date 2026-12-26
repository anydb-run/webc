# Tekniikan piirtojen mittausmerkintö-yläkerros

Vektoripohjainen yläkerros, joka yhdessä WebGPU:n piirtoalustan kanssa näyttää reaaliaikaiset numeeriset merkinnöt. Jää teräväksi korkean resoluution näytöillä, ei lisätextuurimuistia tai shader-kuormitusta; kun asteikot vedetään pois, solmut puretaan automaattisesti.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` on yläkerroksen kontena; `spec_li` on merkintätupleiden taulukko `[x, y, value_units, align, prefix]`, jossa `align` voi olla `0` (vasen sivu), `1` (keskitetty) tai `2` (oikea sivu), ja `prefix` on valinnainen (esim. halkaisumerkki `Ø `).
- `opt`: `span` (näkyalueen sivun pituus, oletusarvo `128`), `font_size` (SVG:n käyttäjäyksiköissä määritetty fonttikoko, oletusarvo `3.25`), `ink` (RGB:n normalisoitu taulukko), `flip_y` (käännetäänkö Y-akseli WebGPU:n ylöspäin positiivisen koordinaatiston mukaiseksi, oletusarvo `true`), `count` (käytetäänkö edistyksen mukaista rullalukua, oletusarvo `true`), `slide` (liukuvirran siirto, oletusarvo `1.6`), `decimals` (desimaalikohtien määrä, oletusarvo `2`).
- `update(prog_li, unit?, alpha?)`: päivittää kunkin merkinnän luvut ja sijoitukset sen `0..1`-edistyksen ja reaaliaikaisen mittakaava-tekijän perusteella; kun edistyminen on lähellä `1`-arvoa, lukitsee automaattisesti tarkan lopullisen arvon; muutosten puuttuessa ohittaa DOM-kirjoitukset; palauttaa, tapahtuiko päivitys tällä kehyksellä.
- Reunaehdot: yksikköliitteitä ei näytetä; monoleveyksiä numeroita käytetään lukujen nytkymisen välttämiseksi; kun kaikkien merkintöjen läpinäkyvyys on enintään `0.002`, `<svg>`-solmu puretaan automaattisesti; `unmount()` voidaan kutsua idempotentisti.
