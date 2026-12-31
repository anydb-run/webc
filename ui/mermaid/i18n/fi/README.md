# Muunna Mermaid-virtakaavio SVG-muotoon

Voit esittelyalueella vaihtaa välimuistin haaraa, epäonnistuneiden uudelleenyrityksiä ja palveluryhmittelyä sekä esikatsella muutoksia lähdekoodin muokkauksella. Jokainen esimerkki säilyttää omat muutoksensa erikseen, ja painikkeella «Palauta esimerkki» nollataan vain nykyinen esimerkki.

Selaimeen ja palvelimelle voidaan generoida virtakaavioita suoraan ilman sivun elementteihin pääsyä. Markdown-komponentti `Md` lataa renderöijän vasta kohdatessaan `mermaid`-koodilohkon.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Käyttöliittymäkerros"]
    direction LR
    A["Portti<br>9000"] --> B["Palvelu"]
  end
  B ==>|Kirjoita| C[("Tallennus")]`)
```

- `mermaid(src)` palauttaa synkronisesti SVG-merkkijonon. Jos kaaviotyyppiä ei tueta tai solmuja ei ole, palautetaan tyhjä merkkijono ja `Md` säilyttää alkuperäisen koodilohkon.
- `isFlowchart(src)` tarkistaa vain, sisältäako lähde `flowchart`- tai `graph`-alun. Kun moduuli tuodaan yksinään, asettelu- ja piirto-koodia ei ladata.
- Jos solmujen koordinaatit on luettava, kutsu peräkkäin `parseFlow(src)`, `layoutGraph(parsed)` ja `renderSvg(layout)`. Jos käsittely epäonnistuu, `parseFlow` palauttaa `null`.

## Asettelu

- Tuetut suunnat ovat `TD`, `TB`, `BT`, `LR` ja `RL`. Sisäkkäisille ryhmille voidaan määrittää oma suunta `direction`-ominaisuudella.
- Ryhmän otsikko sijaitsee kehyksen yläpuolella, ja vasen lyhyt viiva on kohdistettu kehykseen. Kerrosten väliset yhteydet ohjataan keskimmäisen kerroksen ulkopuolelta. Kapealla näytöllä `Md`-kaaviossa voidaan vierittää vaakasuunnassa.
- Yhteyden molemmilla puolilla välilyönnit voi jättää pois, esimerkiksi `A-->B`. Haaratoiminto yhdistetään komennolla `A & B --> C`, ja itsekierto piirretään komennolla `A -.->|Yritä uudelleen| A`.
- Solmuja voi jakaa riveille `<br>`-tagilla, rivinvaihdolla `\n` tai lainausmerkkien sisällä olevalla rivinvaihdolla. Ensimmäisellä rivillä näytetään nimi, ja sitä seuraavilla riveillä pienemmällä fonttikokolla selitys.
- Tuetut muodot ovat suorakulmio, pyöristetty suorakulmio, kapselimainen muoto, sylinteri, timantti, ympyrä ja aliprosessisolmu. Yhteyksissä voidaan käyttää jatkuvia, katkottuja, paksuja ja kaksisuuntaisia nuolia.

Solmu voidaan kirjoittaa myös muodossa `A@{ shape: cyl, label: "数据库" }`. Muodot, joita ei tueta, esitetään suorakulmioina, joissa näytetään merkintä. Yhteyksiin voidaan lisätä numeroita, mutta animaatioita ja mukautettuja kaareja ei toistaiseksi käsitellä.

## Laajennukset ja tarkistus

- Kun solmusyntaksia laajennetaan, rekisteröi aloitus- ja lopetustunnisteet sekä muodon nimi tiedoston `node.js` muototaulukkoon. Pitkät aloitustunnisteet asetetaan lyhyiden eteen, jotta esimerkiksi `[[` tunnistetaan ennen `[`:ää.
- Tiedosto `scan.js` määrittää lauseiden, ominaisuuksien ja merkintöjen rajat. Lainausmerkkien sisällä olevat pilkut, pistoolukset ja rivinvaihdot säilytetään, ja ominaisuusarvojen hakasulkeita voidaan sisäistää. Tyylin tarkistus tapahtuu edelleen erikseen tiedostolla `style.js`.
- Tiedosto `rank.js` käy solmut läpi eksplisiittisellä pinolla ja poistaa takasvyöt sekä päällekkäiset yhteydet ainoastaan tasoja laskettaessa. Tiedosto `route.js` jakaa liitäntäpisteet alkuperäisten yhteyksien mukaan ja ottaa kaareja näytteille vasta silloin, kun kaaviossa on yhteyksiä, joissa on merkintöjä.
- Kun syntaksia tai asettelua on muokattu, suorita komento `bun test test/mermaid.test.js test/dist.test.js` tarkistaaksesi kaavion rakenteen, koordinaatit ja tarvittain ladattavan osan koon. Tarkista haarat, itsekierteet ja ryhmitykset sivun esittelyllä.

## Värit

Kaavion uloin ryhmä ja yhteyksien merkinnät ovat taustaltaan läpinäkyviä, sisäkkäiset ryhmät vaaleanharmaat ja solmut valkoisella taustalla. Yhteydet katkeavat merkintöjen kehysten kohdalla, jotta ne eivät kulje tekstin läpi. Varjoja ei käytetä oletusarvoisesti.

- `--mmd-border` määrittää yhtenäisesti ryhmien ja solmujen reunukset.
- `--mmd-accent` määrittää otsikon lyhyen viivan, paksun viivan ja niiden merkinnät. Oletusarvona käytetään sivuston pääväriä `--c-main`. `--mmd-line` määrittää tavalliset yhteydet.
- `--mmd-fg` ja `--mmd-sub` määrittävät vastaavasti päätekstin ja selitystekstin värit. Yhteyksien merkinnät on kirjoitettu puolipaksuna, reunuksen ja tekstin väri on sama, ja viivan paksuus on määrätty tekstin viivojen paksuuden mukaan. Paksujen viivojen merkinnät käyttävät pääväriä ja tavallisten viivojen merkinnät selitystekstin väriä.
- `--mmd-group` määrittää sisäkkäisten ryhmien taustavärin ja `--mmd-card` solmujen taustavärin. `--mmd-node` voi korvata solmujen taustavärin.
- Kaaviossa `style`- tai `classDef`-määrityksellä annettu solmujen väritys on oletusasetuksia korkeammalla.
