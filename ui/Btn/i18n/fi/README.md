# Nestemäisen lasin yhtenäinen painikejärjestelmä

`Lg`-suunnittelutunnusten pohjalta tarjoaa yhtenäisiä tavanomaisia painikkeita, päätoimintopainikkeita, varoituspainikkeita, pyöreitä työkalupainikkeita ja rivissä olevia kuvakepainikkeita.

## Käyttöesimerkit

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Tyyliklassien selitykset

- `.Btn`: Tavanomainen lasinen kapselimainen painike, johon voidaan käyttää `.Main` (pääsininen), `.Err` (varoituspunainen) ja `.Pill` (pyöristetty nestemäinen lasi pilleri) -muokkaajia
- `.BtnC`: `44x44px`-pyöreä leijuvatyylinen työkalupainike, johon voidaan käyttää `.Sm` (`28x28px` kompakti pieni pyöreä painike) -muokkaajaa, sisältää sisäänrakennetun `.Ico`-kuvakepaikan
- `.BtnP`：jaetaan saman lasikapselin pohjaisen tekstipilleripainikkeiston kanssa kuin `.BtnC` (korkeus `44px`, leveys mukautuu automaattisesti); `.A` tarkoittaa nykyistä kohtaa (sisäänpainettu varjo)
- `.BtnIco`: `32x32px`-rivissä oleva kuvakepainike (automaattinen puristumisenesto)
