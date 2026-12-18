# Sanakirja ladataan tarvittaessa ja komponentti päivitetään paikallaan kieltä vaihdettaessa

Komponentit tilaavat tekstit `$i18n`-välityksellä. Useat komponentit jakavat nykyisen kielen, ja saman lähteen välilehdet synkronoidaan `BroadcastChannel`-kanavan avulla. Kun tarvitaan kielenvalintapainike, käytä sitä yhdessä [I18n](../../../I18n/i18n/zh/README.md)-komponentin kanssa.

## Kielen vaihtaminen

WebC-sivustot ja itsenäiset esikatselut alustetaan automaattisesti. Kun sovellus rakennetaan itse, määritä kieliluettelo ja lähtökieli ennen komponenttien kiinnittämistä. Jos kolmas parametri jätetään pois, `init` havaitsee alkukielen automaattisesti.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Sovelluksen loputtua kutsu ensin `un()`-funktiota omien tilausten peruuttamiseksi ja sen jälkeen `unLang()`-funktiota välilehtien välisen kanavan sulkemiseksi, välimuistin tyhjentämiseksi ja sanakirjakytkennän lopettamiseksi. Uuden alustuksen jälkeen vanha siivousfunktio ei sulje uutta instanssia.
- `init(lang_li, source, initial?)`: Määrittää käytettävissä olevien kielten luettelon ja lähtökielen. Jos `initial` jätetään pois, alkukieli havaitaan automaattisesti. Funktio palauttaa siivousfunktion. Parametriton kutsu lopettaa kuuntelun, sulkee kanavan ja tyhjentää välimuistin.
- `LANG` ja `LANG_LI` ovat vastaavasti nykyinen kieli ja käytettävissä olevien kielten luettelo.
- `langDetect(lang_li, source, candidate?)` etsii vastaavuuden järjestyksessä määritetystä kielestä, paikallisesta tallennuksesta ja selaimen asetuksista. Lopuksi siirrytään lähtökieleen tai luettelon ensimmäiseen kieleen.
- `onLang(fn)` kutsuu funktiota välittömästi, jos kieli on jo saatavilla. Poistamisen yhteydessä kutsu palautettua `un()`-funktiota.
- `setLang(code)` päivittää nykyisen kielen ja ilmoittaa asiasta tilaajille. Saman kielen asettaminen uudelleen ei aiheuta päivitystä.

## Komponenttien tekstit

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` vaatii WebC-kääntäjän käsittelyn. Palautuskutsun parametrit vastaavat komponentin lähtökielen `_.nt`-avainta. Poistamisen yhteydessä kutsu `un()`-funktiota. Ajonaikaisesti vanhat pyynnöt, jotka palautetaan ennen kielen vaihtoa tai vasta poistamisen jälkeen, ohitetaan. Jos nykyinen pyyntö epäonnistuu, näkyviin jäänyt teksti säilytetään, virhe tulostetaan konsoliin ja epäonnistuneen pyynnön välimuisti tyhjennetään. Seuraavalla kyseisen kielen latauskerralla pyyntö voidaan tehdä uudelleen. Suoraan asennetut tai CDN:stä tuodut komponentit on jo käännetty.

## Lataustavat

- Koko sivuston kohdalla käytetään `setPacks(prefix, hash_li)`-funktiota, jossa `hash_li`-järjestys vastaa kieliluettelon järjestystä. `setProdLoad(load)` rekisteröi mukautetun lataajan, jonka `load(code)` palauttaa Promise-objektin, joka puretaan komponenttinumerojärjestyksessä olevaksi kaksulotteiseksi taulukoksi, jossa kunkin komponentin merkinnät ovat käännösjärjestyksessä. Uusi rekisteröinti tyhjentää koko sivuston kielipakettien välimuistin.
- `langWait(code)` esilataa koko sivuston kielipaketin. Se lukee välimuistin kielen vastaavuustuloksen perusteella ja heittää virheen, jos lataus epäonnistuu. Kehitystilassa yksittäisen komponentin sanakirja esiladataan tuomalla `$i18n/dev.js`-tiedostosta `devWait(comp_key, code)`-funktio.
- `i18nReg(comp_id, apply)` tilaa koko sivuston sanakirjan, `i18nComp(meta_url, source, lang_li, base_rel, apply)` tilaa itsenäisen komponentin sanakirjan ja `i18nDemo(source, lang_li, prefix, hash_li, apply)` tilaa verkkodemon sanakirjan. Kaikki kolme palauttavat siivousfunktion, ja `apply` vastaanottaa komponenttiin liittyvän merkintöjen taulukon tai objektin.
- `@webc.site/ui/$i18n/dev.js` tuottaa lisäksi `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` ja `devWatch(path, refresh = i18nDevDrop)`-funktiot. `devWatch` palauttaa pysäytysfunktion, joka sulkee tapahtumavirran automaattisesti, kun sivu piilotetaan. Komponenttien lähdekoodi käyttää yhtenäisesti `$i18n`-merkintää. Kehityskääntäjä valitsee automaattisesti kehityspäätepisteen, kun taas ladattavissa ja CDN-versioissa ei ole kuumapäivityslogiikkaa.
