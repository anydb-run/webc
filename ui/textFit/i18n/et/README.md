# Teksti fondisuuruse kohandamine

Kasutades ekraanivälise lõuendiga mõõtmist ja dünaamilist programmeerimist reavahetusteks, arvutab see ilma DOM-i ümberarvutuseta automaatselt kõige tasakaalukama ja konteineri laiusele kõige paremini sobiva fondisuuruse.

## Integreerimise põhipunktid

Vaikimisi eksporditakse `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Tagastab `[sync, stop]`. Kui `prop` on antud, kirjutatakse määratud CSS-i muutujasse (nt `'--hero-size'`), kui see on välja jäetud, kirjutatakse otse `fontSize`.

Komponent arvutab kohe kord paigaldamisel ja taaskasutab `dom/resize.js` funktsiooni `watchLayout`, et samaaegselt jälgida `ResizeObserver`, `document.fonts.ready` ja `loadingdone`; teksti või keele vahetuse järel kutsutakse `sync()`, et värskendada. Kui sisu on tühi või konteineri laius on `0`, uuendus jäetakse vahele. `stop()` kutsumine katkestab jälgimise ja kustutab kirjutatud sisesed stiilid või muutujad.

Puhtalt algoritmiline sisenemispunkt `ui/textFit/fit.js` ei sõltu DOM-ist ning seda saab eraldi importida ja kasutada testide või ehituse käigus.

## Kasutusnäide

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Käsitsi käivitamine pärast teksti muutmist
sync()
// Puhastamine demonteerimisel
stop()
```

## Parameetrid ja tagastusväärtus

- `el`：tekstielement, mille fondisuurus peab kohanduma
- `min_size = 16`：minimaalne fondisuurus (px)
- `max_size = 26`：maksimaalne fondisuurus (px)
- `prop = ''`：siht-CSS-i muutuja nimi; kui see on tühi, kirjutatakse otse `el.style.fontSize`.
- `max_lines = 4`：lubatud maksimaalne ridade arv
- Tagastab `[sync, stop]`：käsitsi ümberarvutamise funktsioon ja idempotentne puhastusfunktsioon
