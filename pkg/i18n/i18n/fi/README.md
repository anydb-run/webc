# @webc.site/i18n

Kevyt monikielinen ajonaikainen tilanhallinta ja tarpeellisuuteen perustuva lataaja, joka toimii sekä Web- että [Lynx](https://lynxjs.org/) -ympäristössä.

Jaettu reaaliaikainen tilabus toimii `globalThis[Symbol.for('webc:i18n')]` -avustaja ja varmistaa, että useat verkosta tuodut komponentit tai sekatyypin latausinstanssit synkronoivat kielenvaihdokset reaaliaikaisesti nykyisellä välilehdellä; `BroadcastChannel` -n kautta muutokset voidaan synkronoida myös saman alkuperän muihin välilehtiin.

## Käyttö

Esimerkki on tiedostossa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Tervetuloa', ['Hei,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Määrittele tuetut kielet, alkukieli ja asynkroninen kielipakki-lataaja
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Kielenvaihdoksen jälkeen noudetaan automaattisesti kohdekieleen liittyvä kielipakki ja toistetaan aktiivisten komponenttien palautuskutsut
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Rajapinta

### Tilamuuttujat

- `LANG`: vain luku -viennä, näyttää voimassa olevan kielikoodin
- `LANG_LI`: vain luku -viennä, sisältää asetusten mukaisen käytettävissä olevien kielten täyden listan

### langConf

`langConf(opts)` alkaa tai päivittää ajonaikaisen asetuksen, hyväksyy nimetyn asetusobjekti:

- `lang_li`: käytettävissä olevien kielikoodien taulukko
- `lang`: pakotettu alkukieli; jätetään huomiotta, luetaan järjestyksessä `localStorage.L`, `lang_li[0]` tai palautetaan `'zh'`
- `from_lang`: varautuksen lähtökielen kielikoodi
- `lang_map`: kielikoodeista tuotannon kielipakittien osoitteisiin karttava objekti
- `base`: tuotantopaketin suhteellisen polun etuliite, oletus `'/'`
- `dev_base`: kehitysmoodin komponentikohtaisen noudatustan etuliite, oletus `'/_i18n/'`
- `prod_load` / `dev_load`: mukautettu asynkroninen lataaja, sopii säieiden väliseen siltaukseen tai muistitestaukseen

### langSet

`langSet(code)` vaihtaa nykyisen kieleen, päivittää paikallisen varauksen ja synkronoi `BroadcastChannel('webc:lang')` -n kautta saman alkuperän muihin välilehtiin, ja ilmoittaa sitten kaikille tilaajille.

### onLang

`onLang(fn)` rekisteröi globaalin kielimuutoksen palautuskutsun; jos `LANG` on jo alkanut, se suoritetaan heti kerran ja palautetaan irrotusfunktio.

### $i18n

Käännösaikainen varausmerkinnän funktio. Jos sitä ei ole muokattu [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ja sitä kutsutaan suoraan ajonaikaisesti, se heittää poikkeaman.

### Käännöstuotteen ajonaikainen rajapinta

Seuraavat funktiot generoidaan automaattisesti käännösplugini tai itsenäinen komponentipakkaaja:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: itsenäinen tarpeellisuuteen perustuva lataamis -sidos itsenäisesti vietyille ja verkossa URL-komponenteille; jos `langConf` ei ole kutsuttu eksplisiittisesti, alkukieli haetaan järjestyksessä `localStorage.L`, `navigator.language` ja `from_lang` -muuttujista, ja kielipakki ladataan ja cachetaan `new URL(base_rel + lang + '.js', meta_url)` -perusteella
- `i18nReg(comp_id, apply)`: tuotannon kokonaispakin moodissa sitoo komponentin ID:n, noudattaa kokonaispakin ja kutsuu `apply`-n `bundle_li[comp_id]` -lla; pyynnön numero suojaa samanaikaisten sekajärjestelmien ylikirjoitukselta
- `i18nDev(comp_key, apply)`: kehitysmoodissa noudattaa yksittäisen komponentin kielisanat `comp_key`-avaimella ja rekisteröi versionumeron päivityshookin
- `i18nDevDrop(comp_key)`: kehitysmoodissa lisätään komponentin versiotunnus, tyhjennetään komponentin välimuisti ja noudatetaan nykyiset sanat heti uudelleen
- `devUrl(comp_key, code)`: laskee kehityspakin pyyntö-URL:n `?v=` -välimuistin rikkomisparametrin kanssa
- `i18nApply(code, bundle_li)`: Lynx-pääsairauksessa taustalta tulleman datan vastaanoton jälkeen injektoi tuotantovälimuistiin ja soveltaa kielen
- `i18nReset()`: nollaa ajonaikaisen välimuistin, sulkii `BroadcastChannel` -n ja tyhjennää tilaukset sekä asetustilan, yksittäistestien eristämistä varten

### tplBind

Tuo `@webc.site/i18n/tpl.js` -sta:

- `tplBind(entry_li)`: sitoo Lynx -n tiiviin palasi taulukon (tavallinen kokonaisluku edustaa alkuperäisen parametrin interpoloinnin indeksiä, yksielementinen taulukko `[idx]` edustaa HTML-poiston interpolointia) kutsuttavaksi merkkijonoksi tai suljetuksi funktioksi.
