# Nestemäisen lasin yhtenäinen painikejärjestelmä

`Lg`-suunnittelutunnusten pohjalta tarjoaa yhtenäisiä tavanomaisia painikkeita, päätoimintopainikkeita, varoituspainikkeita, pyöreitä työkalupainikkeita ja rivissä olevia kuvakepainikkeita.

## Liitäntäperiaatteet

Tuo `./ui/Btn/_.js` komponentin päämoduulissa. Painikkeiden tapahtumat kytkee kutsuva taho. Aseta `button.disabled = true`, kun pyyntö lähetetään, ja palauta painikkeen tila liiketoiminnan tilan mukaisesti lopussa. Jos vahvistuskoodin palautuslaskuri on yhä käynnissä, painike pitää pitää käytöstä poissa. Ikonipainikkeiden on tarjottava lukukelpoinen etiketti.

## Käyttöesimerkit

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Tyyliklassien selitykset

- `.Btn`: Tavanomainen lasinen kapselimainen painike, johon voidaan käyttää `.Main` (pääsininen), `.Err` (varoituspunainen) ja `.Pill` (pyöristetty nestemäinen lasi pilleri) -muokkaajia
- `.Btn.Add` näyttää plusmerkin tekstin edessä; merkin väri mukautuu tekstin väriin, ja se pysyy näkyvissä sekä siirtymisessä että painettaessa. Yhdistettävissä `.Main`- ja `.LgBtn`-luokkiin.
- `.Btn.Multiline`: pitkä teksti taitetaan automaattisesti, painikkeen korkeus kasvaa sisällön mukaan; sopii kapeilla näytöillä tapahtuviin rinnakkaisiin toimintoihin.
- `.BtnC`: `44x44px`-pyöreä leijuvatyylinen työkalupainike, johon voidaan käyttää `.Sm` (`28x28px` kompakti pieni pyöreä painike) -muokkaajaa, sisältää sisäänrakennetun `.Ico`-kuvakepaikan
- `.BtnP`：jaetaan saman lasikapselin pohjaisen tekstipilleripainikkeiston kanssa kuin `.BtnC` (korkeus `44px`, leveys mukautuu automaattisesti); `.A` tarkoittaa nykyistä kohtaa (sisäänpainettu varjo)
- `.BtnIco`: `32x32px`-rivissä oleva kuvakepainike (automaattinen puristumisenesto)
