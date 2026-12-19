# Päivämäärän, kuukauden ja vuoden voi syöttää käsin tai valita kalenterista

Valitse tarkkuus tarpeen mukaan. Lähtöpäivämäärään käytetään `InputDate`-muuttujaa, laskutuskuukauteen `InputMonth`-muuttujaa ja valmistumisvuoteen `InputYear`-muuttujaa. Kuukausiin ja vuosiin ei täydennetä keksittyjä päiviä tai kuukausia.

```js
const departure = InputDate(form)
departure.init('Lähtöpäivämäärä')
```

## Syöttö ja valinta

- Syötä `20280229`, `2028/2/29` tai `2028-2-29`. Enter-näppäimen painamisen tai syöttökentästä poistumisen jälkeen arvo esitetään yhtenäisesti muodossa `2028-02-29`. Epävoimassa olevat päivämäärät säilytetään alkuperäisessä muodossa ja siitä ilmoitetaan. Esc-näppäimellä palautetaan edellinen voimassa oleva arvo.
- Napsauta oikealla olevaa kalenteria tai paina syöttökentässä ↓-näppäintä avataksesi sen. Napsauta yläosassa olevaa vuotta tai kuukautta siirtyäksesi suoraan haluttuun aikaan, ja käytä vasenta ja oikeaa painiketta sivujen vaihtamiseen. Viikko alkaa maanantaista.
- Siirry päivämääräsolmuissa nuolinäppäimillä, vaihda sivuja Page Up- ja Page Down -näppäimillä sekä valitse arvo Enter- tai välilyöntinäppäimellä. Paina Esc-näppäintä sulkeaksesi kalenterin; selaaminen ei muuta jo valittua arvoa.
- Alaosassa arvon voi tyhjentää tai valita laitteen paikallisen päivämäärän perusteella tämän päivän, tämän kuukauden tai tämän vuoden.

## Tarkkuus ja palautusarvot

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Laskutuskuukausi')
bill.setVal('2026-06')
graduation.init('Valmistumisvuosi')
graduation.setVal('2024')
```

- Sama moduuli tuontaa oletusarvoisesti `InputDate`-muuttujan sekä nimetyt `InputMonth`- ja `InputYear`-muuttujat. Kaikki kolme käyttöliittymää ottavat vastaan kiinnityskontainerin ja mahdollisen `onChange(value)`-kutsun.
- Arvot ovat järjestyksessä `YYYY-MM-DD`, `YYYY-MM` ja `YYYY`. Vuosien vaihteluväli on 0001–9999. Tyhjennetty arvo on `''`. Tiedotus käynnistyy vain, kun käyttäjän lähettämä voimassa oleva arvo muuttuu.
- `init(label)` päivittää kelluvan merkinnän. Sen voi kutsua uudelleen kieltä vaihdettaessa; syötetyt tiedot, valinnat ja selailuasema säilyvät.
- `setVal(text, notify = false)` kirjoittaa arvon ja muotoilee sen. Menestyksekkäässä tapauksessa palautetaan `true`, ja epävoimassa olevalla arvolla `false` sekä entinen arvo säilytetään. Kun parametriksi annetaan `true`, arvon muutoksesta ilmoitetaan.
- `getVal()` palauttaa viimeksi lähetetyn voimassa olevan arvon. `input` on alkuperäinen syöttökenttä, jolle voidaan määrittää `name`, `required` ja `disabled`. Lähetämättä jääneen alkuperäisen tekstin saa `input.value`-ominaisuudella.
- `unmount()` sulkee kalenterin sekä poistaa solmut ja kuuntelijat.
