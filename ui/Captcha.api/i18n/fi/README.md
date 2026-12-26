---
publish: false
---

# Lentotodennuksen binäärirajapinta

Käynnistä paikallinen Bun-palvelu suorittamalla `bun run captcha` WebC:n juurihakemistossa. Demo ja palvelin käyttävät samaa Wasm-tiedostoa.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Tehtävän haku lähettää POST-pyyntön polkuun `/captcha`. Vastaus sisältää peräkkäin 16 tavun tehtävännumeroksi, 2 tavun SVG-pituuksi, SVG:n ja 4333 tavun pelidatasta. Pelidata koostuu 8 tavun liikesiemenestä, 5 tavun alkusuunnasta ja 4320 tavun vyöhytetystä hiukkasidatasta. Jokaisella lennolla on 288 hiukasta, joista kukin esitetään kolmella tavulla: kolmiulotteinen sijainti ja kirkkaus. Palvelin toistaa lennon, jatkuvat osumat ja siirrot lippuun tallennetun siemenen perusteella; asiakas ei tarvitse lähettää sijainti- tai siirtotapahtumia.
- Verifiointi lähettää polkuun `/captcha/verify` tehtävännumeroksi, 2 tavun operaatiolukua, 4 tavun radakuvausn, kehyskohtaiset operaatiot ja radan. Kiinteä 20 askelaa sekuntia kohden, enintään 500 askelta ja 63 rataa- pistettä. 22 tavun otsake plus operaatiot ja rata, koko viesti enintään 837 tavua. Asiakas lähettää paketoimattoman binäärisen pyynnön rungon, jossa on oltava `Content-Length`. Jokaisen operaation ylimmän bitin merkitsee ammunta, loput 7 bittiä edustavat liukurenkaan sijaintia.
- Monitavuinen kokonaisluvut ovat little-endian-järjestyksessä, viestin tyyppi on `application/octet-stream`. Gzip-tuki käytössä vastaus pakataan. Verifiointi onnistuessa palautetaan 204, epäonnistuessa 422. Molemmissa tapauksissa vastauksella ei ole runkoa. Uuden tehtävän haku tapahtuu vasta uudelleenyrityksen klikkauksen jälkeen. Jokainen lippu verifioidaan vain kerran.
- Bun-palvelin asettaa `maxRequestBodySize` arvoksi 837. Verifiointireitti hylkää pyynnöt ilman pituutta (411), liian pitkät pyynnöt (413) ja pyynnöt sisältäen sisällön koodauksen (415). Wasm tarkistaa askelmäärän, kuluajan ja kokonaispituuden ennen toistoa.
- Palvelin lukee `{ id, commands, trace, passed }`-tietorakenteen valinnaisen `onTrace`-paluukutsun kautta. Demo säilyttää liput prosessin sisällä, eikä niitä ole liitetty liiketoimintasessioiden käyttöön.
