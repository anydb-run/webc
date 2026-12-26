# Nebula-lennon CAPTCHA

Katso valkoisen kortin oranssia dynaamista selitetettä. Vedä alennut hävittäjäsi kohdistamaan UFO:ta, jossa on sama kuvio, ja pidä tulitusta. Jos osut samaan UFO:hin jatkuvasti 300 ms:n ajan, terveysjalka vähenee yhdellä. Kun vapautat, siirrät tai vaihdat kohdetta, vähentämätön osa terveysjalkaa palautuu. Toisella terveysvähennyksellä UFO vaihtaa satunnaisesti sijaintia jokin neljästä muusta UFO:sta. Seuraa kirkasta reunaa ja näytä alkuperäistä kuviota – neljän vähennyksen jälkeen alus tuhoutuu. Kierros kestää 25 sekuntia. Laskuri muuttuu keltaisesta, ja viimeiset 5 sekuntia vilkkuvat punaisena. Väärän kohteen tuhoaminen, epäonnistunut validointi tai aikakatkaisu näyttää valkoisella kortilla "Validointi epäonnistui". Klikkaa "Kokeile uudestaan" hakeaksesi uuden tehtävän.

- Kosketusnäytöllä voit samanaikaisesti kohdistaa ja tulittaa kahdella sormella. Työpöydällä vedä hävittäjää hiirellä ja paina F-näppäintä tai tulituspainiketta ampumaan.
- Tehtävän haku, selitteen purkeminen tai lähetysodotus, joka kestää yli 8 sekuntia, keskeyttää nykyisen operaation. Klikkaa "Yritä uudelleen" hakeaksesi uuden tehtävän. Jo lähetettyjä operaatioita ei lähetetä uudelleen automaattisesti.
- Kun ikkuna on taustalla, otanta ja piirto pysäytetään. Kun odotetaan ikkunan aktivoitumista, näytetään käynnistyspainike, ja peli jatkuu automaattisesti terävöintyyttyä. Laskuri jatkuu, ja jos aika on jo kulunut, sivu pysyy uudelleenyrityssivulla palautuessakin.
- Oranssi nuoli osoittaa kaksidimensionaalista SVG-selitettä. UFO:n sisäinen kolmiulotteinen hiukkaskuvio k

## Liitäntä

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` palauttaa `[id, hint, field]`. Tehtävän tunnus on 16 tavua, kuvio SVG Blob -muodossa ja pelitiedot Uint8Array-muodossa.
- `submit(id, commands, trace, signal)` palauttaa `[PASS]` tai `[RETRY]`. Epäonnistunut vastaus ei sisällä uusia kysymyksiä. Verkkovirheet heitetään suoraan.
- `commands` sisältää yhden tavun 50 millisekunnin välein. Liikerata on muodossa `[syötetyyppi, kesto millisekunteina, näytteenottopisteet]`. Jokainen piste sisältää lähetysajasta kuluneen ajan, suhteelliset koordinaatit kankaalle sekä katkaisumerkin. Koko sivun osoitinta tallennetaan vain tämän tehtävän aktiivisena aikana, enintään 63 pistettä. Jos siirtymätapahtumia ei ole vastaanotettu, pisteluettelo on tyhjä.
- `unmount()` poistaa kuuntelijat, animaatiot, kuvion osoitteen sekä kesken jääneet pyynnöt. Pop-upin sulkeminen palauttaa false, onnistuminen true.

Paikallisessa esittelyversiossa Wasmia kutsutaan Workerissa, mikä sopii toimintojen kokeilemiseen. Palvelimella tarkistamiseen käytä [Captcha.api](../Captcha.api).
