# Valitse leikkausalue alkuperäisestä kuvasta

Klikkaa yläpuolella olevaa pienoiskuvaa, jolloin voit kokeilla leikkausta viidellä eri kuvasuhteella alkuperäisestä kuvasta. Kun esimerkkiä vaihdetaan, valintakehys palaa kuvan keskelle. Alapuolella olevalla latauskuvakkeella voit valita paikallisen kuvan.

Alkuperäinen kuva täyttää leikkausalueen leveyden suhteessaan. Jos kuvan korkeus ylittää näkymäalueen korkeuden 40 %, sitä voidaan vierittää. Mobiililaitteessa voit pyyhkäistä valintakehyksen ulkopuolella ylös tai alas. Esikatselu- ja latauspainikkeet sijaitsevat aina leikkausalueen alapuolella.

Siirrä valintakehystä vetämällä, säädä sen kokoa vetämällä jostakin kulmasta tai kahdella sormella. Klikkaamalla kehyksen ulkopuolista kohtaa siirrät kehyksen sinne. Alapuolella esikatsellaan reaaliajassa pyöreää profiilikuvaa, ja vientitiedostoon säilytetään neliön kaikki neljä kulmaa.

## Minimileikkauskoko

`ImgCrop(dom, url, onReady?, min_size?)` -funktion neljäs parametri on leikkauskehyksen minimisivunpituus alkuperäisessä kuvassa pikseleinä. Anna positiivinen kokonaisluku. Oletusarvo lasketaan 128 pikselin profiilikuvan näyttämisestä kaksinkertaisella näytöllä, jolloin minimisivunpituus on 256 pikseliä. Samaa standardia käytetään kaikilla laitteilla, ja annettu arvo otetaan suoraan käyttöön.

Esimerkiksi `ImgCrop(dom, url, undefined, 320)` edellyttää, että valintakehys on vähintään 320 × 320 pikseliä. Jos alkuperäisen kuvan jompikumpi sivu on alle 320 pikseliä, käyttöliittymä kehottaa valitsemaan kuvan uudelleen. Jos haluat varmistaa, ettei 512 × 512 pikselin vientikuvaa tarvitse suurentaa alkuperäistä, anna arvoksi `512`.

## Tallenna kuva

Tallennuspainike sijoitetaan ulompaan lomakkeeseen. Kun käyttäjä napsauttaa tallennuspainiketta, kutsuja hakee leikkaustuloksen `file()`-funktiolla.

Kun alkuperäinen kuva on saanut näppäimistön fokuksen, siirrä valintakehystä nuolinäppäimillä. Shift-näppäintä painamalla säätö tapahtuu pikseli kerrallaan. Plusnäppäimellä kehyksen kokoa suurennetaan ja miinusnäppäimellä pienennetään.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` voi olla nykyisen profiilikuvan osoite tai paikallisen tiedoston väliaikainen osoite. Verkkorajat ylittävässä kuvassa kuvapalvelun on sallittava nykyisen sivun lukeminen sen sisältö CORS:n kautta. Napsauttamalla esikatselun oikealla puolella olevaa latauskuvaketta voit valita uudelleen JPG-, PNG- tai WebP-kuvan.
- `onReady(ready)` on valinnainen. Kun lataus tai kuvanvaihto alkaa, siirrettäväksi arvo `false`. Kuvan dekoodauksen aikana näyttöön tulee [Load](https://webc.site/zh/ui/Load). Arvo `true` siirretään vasta, kun kuvan mitat täyttävät vaatimukset ja esikatselun piirto on valmis.
- `stage` näyttää alkuperäisen kuvan ja valintakehyksen ja vastaanottaa näppäimistön fokuksen. `canvas` näyttää leikkausesikatselun.
- `file()` palauttaa epäsynkronisesti 512 × 512 pikselin PNG-tiedoston. Jos kuva ei ole vielä valmis, funktio palauttaa `null`. Komponentti vastaa ainoastaan leikkauksesta; lataamisesta vastaa kutsuja.
- `unmount()` poistaa komponentin ja vapauttaa sen sisäisesti kuvanvaihdosta syntyneet väliaikaiset osoitteet. Kutsujan on vapautettava annetut väliaikaiset osoitteet komponentin purkamisen jälkeen.
