# WebC · Verkkokomponenttirunko

Minimistinen, runkoon sitoutumaton funktionaalinen verkkokomponenttijärjestelmä ja monikielinen staattisten sivustojen rakennusketju.

Jokainen moduuli sijaitsee omassa hakemistossaan, jossa ovat lähdekoodi, tyylit, monikieliset sanastot ja esikatselupisteet. Moduuleista voidaan rakentaa alkuperäisiä ESM-tuotteita, joille ei tarvita npm-riippuvuuksia ja jotka voidaan ladata suoraan, muokata tai tuoda verkkosoitteesta.

[oxc-parser](https://www.npmjs.com/package/oxc-parser)-pohjainen `$i18n`-kutsujen muokkaus käännösvaiheessa: kehitysvaiheessa sanat haetaan avainnimillä, julkaisussa indeksillä, ja kieltä vaihdettaessa sivuston teksti päivittyy paikallaan.

## Nopea aloitus

Asenna globaali komentorivityökalu (asenna ensin [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Alusta sivusto, luo komponentteja, esikatsele paikallisesti, tuo tarvittaessa julkisia komponentteja ja rakenna staattinen sivusto:

```sh
# Aloita uusi sivusto työpajahaussa (klonaa/päivitä webc ja skill samanaikaisesti sekä luo automaattisesti suhteelliset symboliset linkit)
webc init my-site

# Uuden komponentin rungon luonti
webc new Alert

# Käynnistä esittelysivusto tai yksittäisen komponentin esikatselu (käy osoitteessa http://127.0.0.1:3000)
webc dev
webc dev Copy

# Lataa julkiset komponentit ja niiden riippuvuudet ext/webc-hakemistoon (muokkaamatta package.json-tiedostoa)
webc add Copy Toast

# Rakenna kahdessa vaiheessa itsenäinen komponenttipaketti (dist/dl sisältää ladattavan lähdekoodin, dist/pub sisältää verkkotuonnin ja npm-paketin)
webc dl
webc pub

# Rakenna ja esikatsele staattinen sivusto
webc site --preview
```

Toisen vaiheen tuotteen voi myös tuoda suoraan selaimeen tai etukoodiin (puhtaasti tyylilliset komponentit tuodaan vain sivuvaikutusten vuoksi):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Kehitettäessä WebC:n lähdekoodivarastossa:

```sh
bun i
bun dev
bun test
```

## Dokumentaation navigointi

Nopea aloitus:

- [Sivuston luominen ja kehittäminen](./start/init.md): työkalujen asennus, sivuston alustaminen, hakemistojen tehtävät ja paikallisen kehityksen komennot
- [Sivuston määritys ja dokumentaation järjestäminen](./start/site.md): `site.nt`-reititys, `index.nt`- ja `name.md`-ryhmittely sekä mallien korvaaminen
- [Komponenttien uudelleenkäyttö ja pehmeiden linkkien hallinta](./start/add.md): julkisten komponenttien uudelleenkäyttö pehmeillä linkeillä ja riippuvuuksien välittäminen `webc add`-komennolla

Komponenttien kehittäminen:

- [Komponenttien kehitysprosessi](./guide/dev.md): nelitasoinen uudelleenkäyttöarkkitehtuuri, rungon luominen, logiikan kirjoittaminen ja hyväksyntäprosessi
- [Tyyli- ja saumattoman suunnittelun standardit](./guide/styl.md): `Lg`/`Bg`/`Btn`-perusjärjestelmä, luokkien ristiriitojen ehkäisy sekä nestemäisen lasin standardit
- [Esittelyiden kirjoittaminen ja vianmääritys](./guide/demo.md): esikatselu ilman taustapalvelinta, tarpeen mukaan monikielisyys, kuumapäivitys ja selaimen hyväksyntälista
- [Käännösvaiheen monikielisyys ja dokumentaatiostandardit](./guide/i18n.md): sanastomuoto, `$i18n`-makro, dynaamisten tietolähteiden päivitys sekä `webc tran`-autokäännös
- [Komponenttisivut](../../ui/): selaa kaikkia julkaistuja moduuleja ja kokeile interaktiivisia esittelyitä reaaliajassa

Rakentaminen ja yhteistyö:

- [Komponenttien jakelu kahdessa vaiheessa ja verkkotuonti](./ship/pack.md): `webc dl`, `webc pub`, verkkotuonti URL-osoitteesta sekä itsenäisten sanastojen kääntäminen
- [Staattisen sivuston rakentaminen ja käyttöönotto](./ship/deploy.md): `page`-, `s3`- ja `app`-tilat, hakemiston luonti sekä ennen lähettämistä tehtävät tarkistukset
- [Tekoälyyn perustuva yhteistyö ja Skill-standardit](./ship/skill.md): `webc.skill`-automaattinen liitäntä, standardiluettelo ja yhteistyön suljettu kiertokulku

## Pakettirakenne ja hakemistot

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderien pakkaaja, Rspack-lataaja ja WebGPU-tarkistustyökalu. Katso lisätietoja [kolmiulotteisten työkalujen dokumentaatiosta](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kehitysrunko, vianmääritys, käännös, kahden vaiheen jakelu, komponenttien lataus ja sivustojen rakentaminen komentorivillä. Katso lisätietoja [komentorividokumentaatiosta](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n`-syntaksipuun kääntäjä, riippuvuuksien skanneri ja `.nt`-kielipakettien tarkistaja
- [@webc.site/pugc](../../pkg/pugc/): Pug-isomorfisen mallikääntäjä, joka tuottaa palvelinpuolen HTML:tä ja selainpuolen inkrementaalisen DOM-moduulin
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-laajennus, joka integroi Stylus-tarkistuksen, ohjausrakentajan ja `$i18n`-käännösmuuntimen
- [@webc.site/site](../../pkg/site/): Pug- ja Markdown-pohjainen staattisten sivustojen sekä monikielisten alipakettien moottori. Katso lisätietoja [sivustorakennusrajapinnasta](../../pkg/site/i18n/zh/README.md)

Hakemistojen tehtävät:

- `ui/<moduulinimi>/`: kaikki itsenäisesti viitattavat ja ladattavat ensiluokkaiset moduulit jaetaan puhtaasti JS-työkaluihin (pikkukirjain-kaamelimerkintä), perustyyleihin (suurkirjain-kaamelimerkintä, pelkkiä tyylillisiä sivuvaikutuksia sisältävä sisääntulopiste) sekä interaktiivisiin, ulkoasupohjaisiin ja kolmiulotteisiin komponentteihin (suurkirjain-kaamelimerkintä, sisältää `demo/`- ja `i18n/<kieli>/`-hakemistot). Täydellinen luettelo on [komponenttisivuilla](../../ui/).
- `site/`: esittelysivuston kokoamiskerros, joka rakentaa koko sivuston rungon ja interaktiiviset saaret [site.nt](../../site/site.nt)-tiedoston ja Pug-mallien avulla.

## Tekoälylle suunnatut Skill-standardit

Yhteinen määrittelyvarasto `webc.skill` sisältää ohjelmointiagentteille tarkoitettuja tiivistettyjä sääntöjä; `webc init my-site`-komenelman suorittaminen tai `bun i`-komenelman ajo alavirrassivustossa (joka käynnistää `webc hook install`-prosessin) kloonaa ja päivittää samanaikaisesti vanhemmat hakemistot `../webc` ja `../skill` sekä luo automaattisesti suhteelliset symboliset linkit. Koko määrittelyluettelo ja yhteistyöprosessi on esitetty kohdassa [Tekoälyn yhteistyö ja Skill-määrittely](./ship/skill.md). Ennen kehityksen aloittamista voit suoraan tarkistaa [Sisäänrakennetut komponentit – nopeaopas](../../skill/ls.md).

## Testaus ja tarkistus

Aja varaston juurihakemistossa `bun test` ja `bun run check`. Testit kattavat `$i18n`-kutsujen käännösvaiheen korvaamisen, riippuvuusrajien eristämisen, päättömien komponenttien ajonaikaisen toiminnan, Markdown-/MathML-tulkintaprosessit, kahden vaiheen jakelurakentamisen sekä staattisen sivuston rakentamisen. Käännös- ja käyttöönottokäytännöt selitetään tarkemmin osioissa [Käännösvaiheen monikielisyys ja dokumentaatiostandardit](./guide/i18n.md), [Staattisen sivuston rakentaminen ja käyttöönotto](./ship/deploy.md) sekä [Komentorividokumentaatio](../../pkg/cli/i18n/zh/README.md).
