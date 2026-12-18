# Stasiebou-afsnit

Bou stasiekonfigurasies, Markdown-dokumentasie, komponentdemonstrasies en openbare hulpbronne tot 'n ontplooibare statiese stasie, en lewer terselfdertyd interaktiewe eilande, taalpakke, stasiekaarte en ikone wat na behoefte gelaai word. Ondersteun die drie modusse `page`, `app` en `s3`.

Voer `init` vanuit `@webc.site/site` in en gee die projek se wortelkatalogus aan. Elke aanroep van `init(cwd)` skep 'n onafhanklike taak. Roep `setXxx` na behoefte aan en voer daarna `await job.build()` uit. Standaard lees dit `site/site.nt` en gebruik die `page`-boumodus. Alle opstelmetodes gee die huidige taak terug, sodat hulle gekette kan word.

## Gebruik

Die demonstrasie kom uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bou statiese bladsy-uitvoer sonder om vertaling of geskiedenisinskrywing uit te voer
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Taakmetodes

### Invoer en boumodus

- `init(cwd = process.cwd())` skep 'n onafhanklike boustaak.
- `setConf(path)` spesifiseer die stasiekonfigurasiebestand; indien oorgeslaan, word `site/site.nt` gelees.
- `setSiteDir(dir)` spesifiseer die stasiekatalogus; die standaard is `site`.
- `setUiDir(dir)` spesifiseer die komponentkatalogus; indien oorgeslaan, word `ui_dir` of `ui` uit die konfigurasie gebruik.
- `setFromLang(lang)` spesifiseer die brontaal; indien oorgeslaan, word `from` of `zh` uit die konfigurasie gebruik.
- `setMode(mode)` kies `page`, `app` of `s3`; die standaard is `page`.
- `setOut(dir)` spesifiseer die uitvoer-wortelkatalogus; indien oorgeslaan, word `out` uit die konfigurasie gebruik. Die werklike uitvoer word in `<out>/<mode>` geplaas, en by `s3` ook in `www` daaronder. Die bouproses skoonmaak die uitvoerkatalogus van die huidige modus.
- `setCacheDir(dir)` spesifiseer die kas-wortelkatalogus; die standaard is `.cache/webc-site`.
- `setExt(ext)` stel die uitbreiding vir bladsyrute; die standaard is 'n leë tekenreeks. Die `app`-modus voeg nooit 'n uitbreiding by nie.
- `setImportmap(enable = true)` beheer of die invoermapping uit die konfigurasie gebruik word; dit is standaard ingeskakel.
- `setExtensionless(enable)` beheer of statiese hulpbronuitbreidings oorgeslaan word; indien oorgeslaan, word die waarde uit die konfigurasie gebruik. By `s3` word dit standaard oorgeslaan.
- `setTran(enable)` beheer of die vertalingsretourfunksie voor die bouproses aangeroep word; indien oorgeslaan, word `tran` uit die konfigurasie gebruik.
- `setWriteHistory(enable = true)` beheer of bladsygeskiedenis geskryf word; wanneer dit afgeskakel word, word slegs bestaande geskiedenis gelees.

### Statiese hulpbronne

- `setCdnOut(dir)` stel die uitvoerkatalogus vir hulpbronne.
- `setCdnPrefix(prefix)` stel die adresvoorvoegsel vir hulpbronne en voeg 'n afsluitende skuinsstreep by indien nodig.
- `setSuffix(suffix)` spesifiseer 'n eenvormige agternaam. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` en `setBinSuffix` oorskry afsonderlik die betrokke hulpbrontipes.
- `setEmit(emit)` pas hulpbroninskrywing aan. `emit(buf, kind, ext, hash)` ontvang die hulpbroninhoud, tipe-aanduiding, uitbreiding en inhoudshaas, en gee die hulpbronsleutel terug. Indien oorgeslaan, word die hulpbron in die hulpbronkatalogus geskryf; die `s3`-modus roep ook `upload(key, buf, mime)` aan.
- `setConcurrency(n = 16)` stel die aantal gelyktydige hulpbroninskrywings.

### Voorskou en retourfunksies

- `setPreview(enable)` begin 'n plaaslike voorskoudiens ná die bouproses.
- `setHost(host)` en `setPort(port)` spesifiseer die luisteradres en -poort vir die voorskou; indien oorgeslaan, word `preview.host` en `preview.port` uit die konfigurasie gebruik.
- `setTranslate(translate)` registreer 'n vertalingsfunksie. Wanneer vertaling ingeskakel word, word `translate(conf)` voor die bouproses aangeroep.
- `setPublish(publish)` registreer 'n komponentpubliceringsfunksie. In die `page`-modus word `publish(conf, cacheDir, version)` aangeroep.

## Bouresultate

`await job.build()` gee 'n opsomming van die huidige bouproses terug:

- `mode`: die huidige boumodus.
- `out_dir` en `cdn_out_dir`: die absolute paaie na die stasiewortelkatalogus en die statiese hulpbronkatalogus.
- `comp_li`: 'n lys van die name van die komponente wat aan die bouproses deelgeneem het.
- `lang_li`: 'n lys van die tale wat gebou is.
- `route_li`: 'n lys van die bladsy-uitvoerpaadjies, sonder die taalvoorvoegsel.
- `lang_hash_li`: 'n lys van hulpbronhasse in die vorm `[i18n_hash, data_hash]` vir elke taal.
- `pfx_li`: die voorvoegsels vir die vier hulpbrontipes `[asset, data, i18n, font]`.
- `font_math_key`: die adres van die wiskundige lettertipe wat deur bladsye met formules gebruik word; leeg indien geen formules voorkom nie.
- `emit_cnt` en `dedup_cnt`: onderskeidelik die aantal hulpbronne wat geskryf en ná deduplikasie behou is.
- `page_count`: die aantal gestandaardiseerde bladsye, sonder taalkopieë en herleidingsbladsye.
- `any_math`: of daar bladsye is wat die laai van 'n wiskundige lettertipe vereis.
- `favicon_generated`: of die stasie-ikoontjie tydens hierdie bouproses nuut gegenereer is.
- Wanneer voorskou ingeskakel word, word `url` en `server` ook teruggegee; sluit die diens met `server.stop()`.

## Stasiekonfigurasie

Die standaardkonfigurasie kom uit `site/site.nt`. Die basiese velde is:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is die stasie se worteladres; `name` en `author` word vir bladsy-meta-inligting gebruik.
- `from`, `out`, `ui_dir` en `ext` verskaf standaardwaardes vir die bouproses, wat deur taakmetodes oorskry kan word.
- `pug`, `view`, `i18n`, `entry`, `history` en `public` is posisies relatief tot die stasiekatalogus of projekwortel.
- `doc_comp` spesifiseer die komponente wat vir Markdown-dokumentasie gebruik word; die standaard is `Code`, `H1`, `Md` en `O`.
- `css` is 'n lys van globale stylblaaie en word in die `app`-modus geïgnoreer.
- `math.font` is die lettertipeblad wat op bladsye met formules gelaai word, en `md` beheer die basisadresse vir dokument-skakels, die inhoudsopgawe en prente, asook die gedrag van eksterne skakels in nuwe vensters.
- `favicon` beheer die bronlêer, agtergrondkleur, witruimte, naam en temakleur van die webwerf-ikoon; in `app`-modus word geen ikoon gegenereer nie.
- `preview.host` en `preview.port` is die verstekwaardes vir die voorskoudiens.
- `not_found.view` spesifiseer die vertoning van die 404-bladsy; indien weggelaat, word nagegaan of `pug/404.pug` bestaan.

### Teikenkonfigurasie en publikasie

Die `page`-, `app`- en `s3`-afdelings skryf onderskeidelik die konfigurasie van die ooreenstemmende modusse oor. Die JS-module waarna `publish` verwys, voer standaard die `{ page, app, s3 }`-objek uit, wat saamgesmelt word met die betrokke teikenkonfigurasie.

- `prefix` stel die voorvoegsel vir statiese hulpbronadresse; `page` gebruik standaard `/a/`, en `s3` moet op 'n adres met 'n ander oorsprong as die webwerf ingestel word.
- `cdn_out` stel die uitvoerkatalogus vir statiese hulpbronne, `suffix` stel die hulpbron-uiteinde, en `ext` stel die uitbreiding vir bladsyroetes.
- `extensionless` beheer of hulpbron-uiteindes weggelaat word.
- `importmap` stel die kaart vir eksterne afhanklikhede. Sowel names as adresse moet met `/` eindig, of albei moet sonder `/` wees. In `app`-modus moet alle afhanklikhede vooraf ingepak word; invoerkaarte mag nie behou word nie.
- `s3.upload` aanvaar die hulpbronkutel, inhoud en MIME-tipe, en word gebruik om statiese hulpbronne op te laai. Indien weggelaat, word slegs na die plaaslike katalogus geskryf.

### Navigasie en roetes

`nav` definieer navigasie-items, waarvan elkeen `key`, `href` en die opsionele `match` bevat. `key` stem ooreen met 'n vertaalsleutel, `href` is die uitvoeroppad van die teikenbladsy, en `match` bepaal of die huidige item gemerk moet word.

`route` definieer die bron en uitvoer van bladsye; die velde van elke item is soos volg:

- `src`: bronskabelsjabloon, wat `{lang}`, `{name}` en `{path}` ondersteun. Indien weggelaat, word dit as 'n bladsy met slegs 'n uitvoer beskou.
- `out`: uitvoeropad-sjabloon, wat dieselfde plaashouders as `src` kan gebruik.
- `view`: naam van die vertoning wat gebruik word vir opstelling, met `doc` as verstek.
- `ignore`: lys van lêernames of relatiewe pade wat genegeer word.
- `rss`: wanneer op `true` ingestel, word dit by die verstek-RSS gevoeg; 'n kanaalnaam kan ook opgegee word.
- `back`: terugsleep-teiken, wat `out`, die vertaalsleutel `label` en `mode` (`all` of `mob`) bevat.
- `href_base`, `dir_base`, `img_base`: skryf die basisadresse vir dokument-skakels, die inhoudsopgawe en prente oor.
- `ext_blank`: skryf oor of eksterne skakels in 'n nuwe venster oopgemaak word.

Markdown-bladsye met `publish: false` in Frontmatter word oorgeslaan. Bladsye word volgens hul uitvoeropade konsekwent gesorteer, en vir dieselfde uitvoer word slegs die eerste ooreenstemmende bron behou.

## Openbare lêers

Die `public/`-katalogus in die projek se wortelkatalogus stem ooreen met die webwerf se wortelpad. Tydens ontwikkeling word lêers direk deur Rsbuild beskikbaar gestel; wanneer `page` en `s3` gebou word, word hulle na die webwerf se wortelkatalogus gekopieer. Die aflyn-`app` sluit hierdie lêers nie in nie.

- Die webwerf-ikoon word standaard uit `site/logo.svg` gelees; `favicon.src` kan 'n relatiewe pad ten opsigte van die webwerf se konfigurasielêer spesifiseer. Tydens die bouproses word die bronlêer ongewysig as `public/favicon.svg` gekopieer, en `favicon.ico`, PNG en die toepassingsmanifest word gegenereer. Die blaaier lees die bladvlek-ikoon van `/favicon.ico`.
- Die ontwikkelingsbediener luister na die ikoonbronlêer. Ná stoor word die ikoon outomaties hergeenereer en die bladsy genodig om te versfris. Indien die SVG tydelik nie ontled kan word nie, word die vorige ikoon behou en die opdatering hervat nadat die fout reggestel is.
- Die toepassingsmanifest verskaf onderskeidelik deursigtige en afsnybare ikone van 192 en 512 piksels. Die afsnybare ikoon en Apple se aanraakskeermikoon gebruik `favicon.bg` as agtergrondkleur. `favicon.pad` verteenwoordig die witruimte aan een kant van 'n 64-eenheid-kanvas, met 12 as verstek. Die afsnybare ikoon moet minstens 14 se witruimte hê om te verseker dat al vier hoeke van die vierkante patroon binne die [sirkelvormige veiligheidsgebied](https://www.w3.org/TR/appmanifest/#icon-masks) bly.
- Laai die ikoonbronlêer, webwerfkonfigurasie en handmatig onderhoude openbare lêers op. Die outomaties gegenereerde ikone en toepassingsmanifest onder `public/` hoef nie opgelaai te word nie; die lêernames word in die projek se wortelkatalogus se `.gitignore` gelys.
- By die eerste begin word 'n ontbrekende `robots.txt` geskep; latere handmatige wysigings word behou. As die domein verander word, moet die webwerfkaartadres daarin terselfdertyd opgedateer word.
- Domeinverifikasieleêrs kan in `public/` geplaas word. Die webwerfkaart en RSS word volgens die roetes gegenereer en hoef nie handmatig onderhou te word nie.

## Bykomstige eksporte

By invoer volgens pad word die volgende bouhulpmiddelskoppelvlakke ook blootgestel:

- `confLoad(options)` in `@webc.site/site/conf.js`: parameters sluit `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` en `importmap` in, en lewer die genormaliseerde webwerfkonfigurasie terug.
- `@webc.site/site/dev.js` voer standaard die ontwikkelingsbediener-startfunksie uit; parameters sluit `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` en `host` in.
- `routeScan(conf)` in `@webc.site/site/route.js`: lewer `{ comp_li, lang_li, page_li }` terug.
- `publicCopy({ public_dir, out_dir, worker_file })` in `@webc.site/site/public.js` kopieer openbare lêers en bou die Service Worker; `faviconWatch(conf, cache_dir, reload)` luister na die ikoonbronlêer.
- `historyRead(csv_path)` in `@webc.site/site/history.js` lees die bladsygeskiedenis; `historySync(csv_path, item_li, cwd, now_iso?)` voeg die geskiedenis saam en skryf dit.
- Die [kommandoreël-hulpmiddel](https://www.npmjs.com/package/@webc.site/cli) is reeds gekonfigureer met vertalings- en komponentpublikasieterrugroepe.
