# @webc.site/compile

Käytä OXC:ää JS:n jäsentämiseen, eslint-scopea tuontien sitomusten tunnistamiseen ja MagicStringia lähdekoodin muokkaamiseen ja lähdekarttojen luomiseen.

Toteuttaa kolme ydinkäännöstehtävää: uudelleenkirjoittaa komponenttien `$i18n`-kutsut, validoida ja paketoimaa `.nt`-käännöstermit kompakteiksi kielipakoiksi sekä skannata lähdekoodin suhteelliset ja kolmannen osapuolen pakiriippuvuudet.

## Käyttö

Esimerkki perustuu [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Hei,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Rajapinnat

### i18nFile

Tuo moduulista `@webc.site/compile`. Kääntäjä tunnistaa `$i18n`-importit, jotka tehdään suhteellisena importina polusta `$i18n/_.js`, ja tukee import-aliasseja. Sisäfunktion samaan nimeen nimetetty parametri tai paikallinen muuttuja säilyy muuttumattomana. Makroja saa kutsua ainoastaan suorasti, ja ne vastaanottavat yhden nuolifunktion. Makron osoittaminen muulle muuttujalle, useampien argumenttien siirtäminen tai destruktiivinen muotoargumentti aiheuttavat virheen `ERR_MACRO_ARG`. Parametrin nimi on esiintyä lähteesanakirjassa.

- `i18nFile(code, file_path, root, from_lang, options)`: `code` on moduulin lähdekoodi, `file_path` on moduulin absoluuttinen polku, `root` on komponentin juurihakemisto, `from_lang` on lähtökieli. `options` sisältää `mode`, `manifest` ja `demo_manifest`; `mode` voi olla `dev`, `prod` tai `comp`. Jälkimmäiset kaksi ovat `compileNt`-tuottamia manifesteja. Jos makroa ei ole importittu, palautetaan `undefined` ja kutsuja säilyttää alkutekstin. Jos makro osuu, palautetaan `{ code, map }`; itsenäisessä komponenttiasetustilassa `comp` lähteekarttaa ei tuoteta, ja `map` on `null`.
- Kääntäjä hakee lähteesanakirjan ylöspäin nykyisestä moduulista `demo/`-hakemistoon tai projektin juuripolkuun asti. Komponentin sisäänpääsymoduli ja alihakemistojen apumoduudit noudattavat samaa sääntöä.
- Kehitystilassa `dev` avainnimet tarkistetaan suoraan lähteesanakirjaa vasten, destruktiota tehdään avainnimen perusteella, ja `i18nDev` tuodaan automaattisesti polusta `$i18n/dev.js`. Lämmin päivitys mahdollistaa sanojen järjestäytymisen muuttamisen. `devLangCode` kääntää vain pyydetyn komponentin ja kielikoodin.
- Tuotantokäyttötapauksessa destruktiota tehdään lähteesanakirjan numeeristen indeksien perusteella. Jos `copy`-indeksi on 0 ja `failed`-indeksi 2, kutsu `(failed, copy) => …` käännetään muotoon `({2:failed,0:copy}) => …`.
- Tuotantotilassa `prod` `i18nReg` tuotetaan `manifest`-tiedoston perusteella, ja `i18nDemo` generoidaan `demo_manifest`-tiedoston perusteella online-demoa varten. Itsenäisessä komponenttiasetustilassa `comp` käytetään `i18nComp(import.meta.url, …)` -kutsua komponentin oman kielipaketin lokalisointiin.

`@webc.site/compile/intl/compile.js` -moduulista tuodut kielenkäännöksen apufunktiot:

- `devLangCode(comp_dir, from_lang, lang)`: lukee komponentin lähteesanakirjan ja määritetyn kielialueen sanat ja palauttaa kehitystilassa kielipakettimoduulin lähdekoodin. Jos kohdekielellä ei ole sanoja, käytetään lähtökieltä varautumisena.
- `compRead(dir, from_lang)`: lukee komponentin kaikki kielet ja palauttaa `{ keys, lang_li, fb_li, lang_map }`; jos lähteesanakirjaa ei ole, palautetaan `undefined`. `keys` on kartta avainnimeistä numeerisiin indekseihin, ja `lang_map` on kielten kartta sanakirjaobjekteihin.

### Itsenäisen komponentin julkaisu

`webc dl` lukee suoraan jokaisen komponentin omat sanakirjat ja käyttää `compAssets`-funktioita kielipakettien tuottamiseen, välttääkseen rekursiivisen skannauksen ja alihakemistojen sanojen sekaantumisen.

Tuo moduulista `@webc.site/compile/pub.js` funktio `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` on julkaistavan moduulin lähdekoodi, `comp` on komponentin nimi (jos jätetään tyhjäksi, käsitellään yhteistä palikkaa), `min_css` on `cssLoad`-kutsuun sisällytettävä tyylitexti, ja `svg_hash_li` on luettelo yhteisistä SVG-tuhosteista, jotka importitetaan moduulin alkuun. Funktio palauttaa muunnetun lähdekoodin merkkijonon: se muuntaa latausversion suhteelliset polut CDN-poluksi, injektoida CSS:n ja yhteiset SVG:t ja osoittaa importitun `i18nComp`-kutsun polkuun `./i18n/<comp>/`.

Komponentin globaalit oletusasetukset sijaitsevat saman hakemiston tiedostossa `default.js`. `webc dl` säilyttää muokattavan lähdekoodin ja kerää sen riippuvuudet; `webc pub` julkaisee sisäänpääsymoduulia tiedostoksi `komponenttinnimi.default.js` ja synkronoi suhteellisten importtien uudelleenkirjoittamisen tiedostolle `./_.js` ja muihin komponentteihin.

### Tiedosto- ja tyyppivälineet

Tuonti moduulista `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: normalisoi polun POSIX-etuviivapoluksi; tyhjä merkkijono palauttaa `'.'`.
- `realDir(path_str)`: normalisoi symbolisen linkin ratkaisun jälkeisen todellisen hakemistolpolun; jos polkua ei ole olemassa, palautetaan ratkaistu absoluuttinen polku.
- `isDir(path_str)`: tarkistaa, onko polku olemassa ja onko se hakemisto.
- `isPathIn(parent, child)`: tarkistaa, sijaitseeko `child` polun `parent` sisällä tai onko se sama kuin `parent`.
- `dirClean(dir)`: poistaa rekursiivisesti hakemiston ja luo sen uudestaan tyhjäksi.
- `fileCopy(src, dst)`: luo kohteen vanhemmankomponentin hakemiston ja kopioi tiedoston.
- `sha(input, len = 12, enc = 'base64url')`: laskee katkaistun SHA-256-tuoston.
- `csvSplit(li = [])`: jakaa pilkuin erotellun listan ja poistaa duplikaatit ja tyhjät kohdat.
- `pkgVerRead(dir, fallback = '0.1.0')`: lukee hakemiston `package.json`-tiedostosta versionumeron.

Tuo moduulista `@webc.site/compile/escape.js` funktiot `attrEsc(val)`, `htmlEsc(val)` ja `xmlEsc(val)`, jotka käytetään vastaavasti attribuutin arvon, HTML-tekstin ja XML-tekstin maskaukseen. Kaikki kolme maskaa merkit `&`, `<`, `>` ja `"`; jälkimmäiset kaksi maskaa yksinkertaisen lainausmerkin vastaavasti muotoon `&#39;` ja `&apos;`.

Tuo tyypintarkistusfunktioita `isStr(val)`, `isArr(val)`, `isBuf(val)` ja `isObj(val)` moduulista `@webc.site/compile/type.js`. Ne määrittävät perustyyppit konstruktorin perusteella, eivätkä käytä `typeof`-operaattoria tai cross-realm-tarkistuksia.

### Skannaus- ja AST-välineet

Tuo moduulista `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Palauttaa hakemiston alihakemistojen nimet nimen mukaan järjestettynä; pisteellä alkavat kohteet jätetään huomiotta.
- `walkFiles(dir, skip_name = '')`：Palauttaa rekursiivisesti kaikki hakemiston tiedostopolut; määritetyn nimen omaavat ylimmän tason kohteet voidaan ohittaa.
- `compScan(ui_root)`：Skannaa komponenttihakemistot, jotka sisältävät `_.js`- tai `_.styl`-tiedostoja, ja palauttaa luettelon muotoa `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Yhdistää komponenttien ja lisähakemistojen kielikoodit ja palauttaa järjestetyn, duplikaatit poistetun luettelon. `comp_li`-parametriin voi syöttää valmiin `compScan`-tuloksen uudelleenkäyttöä varten.

Importit moduulistä `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Jäsennetään ESM oxc:n avulla ja palautetaan ohjelman AST. Syntaksivirheen sattuessa heitetään poikkeus `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Käy AST:n läpi oxc:n `Visitor`-mekanismilla; `handlers` on solmutyyppien avaimilla osoitettu käsittelytaulukko.

### compileNt

Moduulista `@webc.site/compile/nt.js` importataan funktiot `compileNt` ja `checkNt`. Hakemistoluettelo annetaan ensimmäisenä parametrina. Jokainen kutsu lukee konfiguraation itsenäisesti, joten kompilointi voi tapahtua yhdessä aikaa.

`await compileNt(dir_li, options)` skannaa määritettyjen hakemistojen `i18n/<kieli>/_.nt`-sanakirja-alkiot ja kääntää ne kielipaketeiksi [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ja [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) avulla:

- `options`-parametri on valinnainen. `cwd` käyttää oletuksena nykyistä työhakemistoa, `from_lang` oletuksena `zh`, `mode` oletuksena `prod` ja `suffix` oletuksena `.js`.
- `accept(dir)` määrää skannauksen tarpeen ennen hakemistoon siirtymistä. `dict_map`-argumentin välittäminen säilyttää jo analysoidut sanakirjat hakemistokohtaisesti, jotta niitä voidaan hyödyntää uudelleen samassa buildissa. Sivusto nimittää resurssit niiden lopullisen tavutuksen perusteella, ja asetuksella `suffix: null` ohitetaan välikirjanimien hajautuslaskenta.
- Oletuksena esittelyt ohitetaan. Sisällytä esittelyt käyttämällä `include_demo: true` tai käännetä vain esittelyt käyttämällä `demo_only: true`. Kun käännetään vain esittelyjä, esittelysanakirjan puuttuminen on sallittu, jolloin palautetaan tyhjä luettelo ja tyhjä resurssiluettelo. Muissa tiloissa puuttuva lähdesanakirja aiheuttaa virheen.
- Tuotetaan ESM-moduuli, jossa HTML-merkkien esitys sisällytetään tarpeen mukaan. Jokaisessa `manifest`-alkiossa ovat komponentin tunnus `id`, avaimien indekseihin osoittava kartta `keys` ja kieliluettelo `lang_li`. Sanakirja säilyttää kaikki lähdekielten avaimet lähdetiedoston järjestyksessä.
- `dev` tuottaa komponenteittain avainnimiä sisältäviä olioita ja tukee termien lisäämistä ja uudelleenjärjestämistä kuumapäivityksen aikana. `comp` tuottaa itsenäisille komponenteille ja verkkoesittelylle indekseistä luettavia taulukoita. Molemmissa tiedostopolku on `<comp_key>/<lang>.js`.
- `prod` kokoaa pääkomponentin taulukot kielten mukaan ja käyttää SHA-256:n ensimmäiset 12 merkkiä base64url-koodattuna tiedostonimenä. Puuttuvat termit täytetään automaattisesti lähdekielen varallaollisella arvolla ja kirjataan `diag_li`-luetteloon.
- Palauttaa `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` tarkistaa komponenttien ja esittelyjen sanakirjat. Jos työhakemisto jätetään pois, käytetään nykyhakemistoa. Jos lähdekieli jätetään pois, tarkistetaan kaikki kielet; määritetty kieli tarkistetaan ainoastaan.

- Pakotetaan jokaiselle kielihakemistolle enintään yksi `_.nt`-tiedosto, avainten nimien noudattamaan tunnistestandardia ja arvojen rajoittumaan merkkijonoihin tai merkkijonojen taulukoihin sekä tarkistetaan [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) -muuttujakohtien pätevyys

### Riippuvuuksien skannaaminen ja tarkistus

Tuonti moduulista `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` palauttaa suhteellisen polun, täyden moduulinimen, onko vientiä ja onko oletusvientiä, ja tunnistaa staattiset importit, uudelleenviennit sekä dynaamiset importit, joissa käytetään merkkijonoa tai mallimerkkijonoa ilman interpolointia.
- `importScan(code, file_path = 'input.js')`: analysoi staattiset `import`-lauseet ja kirjaimelliset dynaamiset `import()`-lauseet, palauttaa `{ rel_li, pkg_li }`. Poistaa automaattisesti päällekkäisyydet sekä suodattaa pois `node:`- ja `bun:`-sisäiset protokollat

Tuodaan `depGraph` ja `depWalk` moduulista `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` luettelee paikallisten ja ulkoisten komponenttien juurihakemistot. `alias_root` on hakemisto, johon `@webc.site/ui/` osoittaa. Symboliset linkit säilyttävät projektin sisäiset loogiset polut.
- `scan(file)` jäsentää saman tiedoston vain kerran kutakin koontikertaa kohden, säilyttää viittaukset ja vientitiedot ja vapauttaa syntaksipuun. `expand(spec, follow)` voi täydentää virtuaalimoduulit ja tiedostot, joita frameworkin aliakset vastaavat.
- `dependencies(dir, demo = false, entry_li = [])` skannaa hakemiston ja lisäsisääntulot ja palauttaa kartoituksen komponenttihakemistoista välipolkuihin. Oletuksena esittelyhakemistot ohitetaan, mutta eksplisiittisesti tuodut esittelytiedostot osallistuvat silti tarkistukseen.
- `depWalk` kutsuu funktiota `check(dir, chain)` saapuessaan uuteen hakemistoon. Tulokset järjestetään siten, että riippuvuudet tulevat ensin. Skannaus kattaa staattiset tuonnit, uudelleenviennit, dynaamiset tuonnit, resurssiosoitteet sekä tyylien ja mallien sisällytykset. Ei-literaaliset dynaamiset tuonnit täytyy merkitä eksplisiittisesti ajoaikaiseksi lataukseksi.

### SVG-resurssityökalut

- `@webc.site/compile/svgDataUrl.js` tuottaa oletusviennin `svgDataUrl(source)`: Pienentää yksinkertaisten SVG-asioiden välilyöntejä ja lainausmerkkejä ja palauttaa suoraan CSS:ään kirjoitettavan `data:image/svg+xml,`-osoitteen. Jos SVG sisältää tekstiä, CDATA-alueita tai sekatyyppisiä lainausmerkkejä, alkuperäinen rakenne säilytetään.
- `@webc.site/compile/svgShare.js` tuottaa oletusviennin `svgShare(css_map, share)`: `css_map` on resurssien avaimista CSS-teksteihin osoittava kartta, ja `share(hash, definition, owner_set)` vastaanottaa jaetun SVG-määritelmän hajautusarvon, `--w_<hash>`-muuttujamääritelmän ja siihen kuuluvien resurssien avainten joukon. Jos resurssia toistetaan yksin, määritelmä jää sen omaan tyylitaulukkoon; useiden resurssien yhteiset määritelmät siirretään takaisinkutsulle käsiteltäväksi. Funktio muokkaa `css_map`-karttaa paikan päällä.

### Virhekoodit ja vakiot

Tuodaan moduulista `@webc.site/compile/const.js`:

- Lukuarvoiset virhekoodit: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Määritelmävakiot: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
