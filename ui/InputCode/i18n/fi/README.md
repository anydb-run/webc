# Vahvistuskoodin syöttö ja uudelleenlähetysajan laskuri

Suorita `webc add InputCode`. Komponentti liittää tilin ja vahvistuskoodin syöttökentät toisiinsa ja asettaa samalla molemmat tekstirivit.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Sähköpostiosoite', 'Vahvistuskoodi', 'Syötä sähköpostitse saatu vahvistuskoodi')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` käyttää oletuksena sähköpostia, ja tili on pakollinen. Virheellisestä muodosta ilmoitetaan tilin alapuolella, eikä lähetystä jatketa. SMS-lomakkeella anna `'tel'`, ja kutsu sen jälkeen `init('Puhelinnumero', 'Vahvistuskoodi', 'Syötä tekstiviestitse saatu vahvistuskoodi')`.
- `init(account_label, code_label, hint?)` päivittää molemmat rivin tekstit sekä vahvistuskoodin ohjeen paikan päällä. Jos ohje jätetään pois, vanha ohje poistetaan. Kielenvaihdossa syötetyt arvot, kohdistus ja ajanlaskuri säilyvät.
- `sendCode(account, signal)` vastaanottaa alku- ja lopputyhjennetyn sähköpostiosoitteen tai puhelinnumeron merkkijonon sekä `AbortSignal`-olion. Funktio voi palauttaa suoraan odotussekunnit tai `Promise<number>`-luvun. Esimerkissä palautetaan oletuksena `60`, eli uudelleenlähetys on mahdollista 60 sekunnin kuluttua. Tuotantokäytössä käytetään palvelimelta saadua sekuntimäärää.
- Ainoastaan positiivinen luku käynnistää ajanlaskurin. Arvo `0` tarkoittaa, ettei lähetystä ole tehty, ja virheen sattuessa painike kehottaa yrittämään uudelleen. Lähetysajan painikkeessa näytetään [Load](https://webc.site/zh/ui/Load) -animaatio. Lähetys onnistuttua näytetään «Lähetetty» sekä [ympyrän muotoinen ajanlaskuri](https://webc.site/zh/ui/Countdown). Uudelleenlähetysohje näkyy kohdistettaessa hiirellä, kosketettaessa tai siirryttäessä painikkeeseen näppäimistöllä. Uudelleenlähettämistä ei ole mahdollista lähetysajan eikä ajanlaskun kuluessa. Komponentin purkaminen keskeyttää lähetyspyynnön.
- Onnistuneen lähetyksen jälkeen kohdistus siirtyy vahvistuskoodinkenttään. `code.value` on merkkijono, jonka alussa olevat nollat säilyvät. Tilin vaihtamisen tai onnistuneen lähetyksen jälkeen vanha vahvistuskoodi ja siihen liittyvä virheviesti poistetaan. Entiseen tiliin palattaessa jäljellä oleva aika palautetaan.
- `unmount()` purkaa molemmat rivit, keskeyttää pyynnön sekä tyhjentää vahvistuskoodin, ajoittimen ja kuuntelijat.

## Lomakkeessa on jo tili-kenttä

Tässä esimerkissä `initSender` on komponentista tuotu `init`-funktio.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Vahvistuskoodi', 'Syötä sähköpostitse saatu vahvistuskoodi')
```

`account` on olemassa oleva alkuperäinen syöttökenttä, josta lomake vastaa. Samaa `mount`-kutsua käyttämällä ajanlaskuri voidaan säilyttää lomakkeiden välillä. SMS-sisäänkirjautumista, rekisteröitymistä ja salasanan palautusta varten luodaan erilliset lähettimet, joilla on omat itsenäiset ajanlaskurinsa.

Yhdistettäessä [InputPhone](https://webc.site/zh/ui/InputPhone) -komponentin kanssa käytä muotoa `mount(form, phone.input, phone.number)`. Valinnainen kolmas parametri on funktio, joka palauttaa tilin merkkijonon. Lähetys, tilin muutoksen havaitseminen ja ajanlaskuri käyttävät kaikki sen palauttamaa täyttä puhelinnumeroa.
