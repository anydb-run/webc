# Stasiebou-afsnit

Bou Markdown-dokumente en komponentvertonings tot ’n meertalige statiese webwerf of aflyn-toepassing. Die aanlynwerf bied vooraf gerenderde bladsye, interaktiewe komponente wat op versoek gelaai word, ’n vir modelle leesbare dokumentasie-indeks en ’n gekompakteerde webwerfkaart.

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
- `setUiDir(dir)` spesifiseer die komponentgids; die verstek is `ui`.
- `setFromLang(lang)` spesifiseer die brontaal; indien oorgeslaan, word `from` of `zh` uit die konfigurasie gebruik.
- `setMode(mode)` kies `page`, `app` of `s3`; die standaard is `page`.
- `setOut(dir)` stel die grondkatalogusse vir uitvoer van `page` en `app` in. Tydens die bouproses word na die gelykstaande tydelike katalogus geskryf; `<out>/<mode>` word eers vervang nadat al die bladsye, hulpbronne en komponentpakkette voltooi is. Onafhanklike hulpbronkatalogusse word saam oorgeskakel, en indien die oorskakeling misluk, word dit teruggerol. S3-modus skep nie die uitvoerkatalogus nie en skoonmaak dit nie uit nie.
- `setCacheDir(dir)` spesifiseer die kas-wortelkatalogus; die standaard is `.cache/webc-site`.
- `setImportmap(enable = true)` beheer of die invoermapping uit die konfigurasie gebruik word; dit is standaard ingeskakel.
- `setExtensionless(enable)` beheer of statiese hulpbronuitbreidings oorgeslaan word; indien oorgeslaan, word die waarde uit die konfigurasie gebruik. By `s3` word dit standaard oorgeslaan.
- `setTran(enable)` beheer of die vertalingsrugroep vóór die bouproses aangeroep word. S3-modus slaan vertaling standaard oor; ander modusse lees `tran` uit die konfigurasie.
- `setWriteHistory(enable = true)` beheer of bladsygeskiedenis geskryf word. S3-modus lees geskiedenis altyd slegs in.

### Statiese hulpbronne

- `setCdnOut(dir)` stel die uitvoerkatalogus vir hulpbronne by plaaslike bouprosesse in.
- `setCdnPrefix(prefix)` stel die adresvoorvoegsel vir hulpbronne en voeg 'n afsluitende skuinsstreep by indien nodig.
- `setSuffix(suffix)` spesifiseer 'n eenvormige agternaam. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` en `setBinSuffix` oorskry afsonderlik die betrokke hulpbrontipes.
- `setEmit(emit)` pas die skryf van statiese hulpbronne aan. Die rugroep ontvang `(buf, kind, ext, hash)` en gee die hulpbronsleutel terug. Markdown-sleutels moet die `.md`-agtervoegsel behou.
- `setS3Hooks(false)` laat die eksterne publiseerder die twee objekgroepe oorneem en slaan die publiseerterugroep in die konfigurasie oor.
- `setConcurrency(n = 16)` beperk die aantal parallelle uitvoerings van die terugroep vir die skryf van pasgemaakte hulpbronne. Ingeboude geheue- en skyfskrywings word direk uitgevoer.

### Voorskou en retourfunksies

- `setPreview(enable)` begin 'n plaaslike voorskoudiens ná die bouproses.
- `setHost(host)` en `setPort(port)` spesifiseer die luisteradres en -poort vir die voorskou; indien oorgeslaan, word `preview.host` en `preview.port` uit die konfigurasie gebruik.
- `setTranslate(translate)` registreer 'n vertalingsfunksie. Wanneer vertaling ingeskakel word, word `translate(conf)` voor die bouproses aangeroep.
- `setPublish(publish)` registreer die komponentpubliseerfunksie. `publish(conf, comp_li, version, dict_map)` word slegs aangeroep wanneer `page` komponentbeskouings ingeskakel het en formele komponente bestaan. Skryf asseblief na `conf.out_dir` vir hierdie taak. `dict_map` verskaf die ontbinde woordeboeke per komponentkatalogus.

## Eksterne publikasie

Voer `release` in vanaf `@webc.site/site`. Gebruik `const [url, compile] = release(cwd)` om die webwerfadres te lees; nadat die hulpbron-domein ooreengestem is, roep `await compile(cdn_prefix, progress)` aan. Die opsionele `progress`-parameter aanvaar die name en aantal van fases.

Albei stappe deel dieselfde geleesde `site.nt`. Die bouer gee `[assets, pages, lang_li]` terug; die aanroeper is vir die oplaai verantwoordelik en slaan die webwerf se bekendstellings-terugroep oor.

## Bouresultate

Roteer, demonstrasies en woordeboeke deel dieselfde bekendstellingsomvang. Die vertoonwebwerf skandeer amptelike komponente en die webwerf se ingangspunt, terwyl sakewebwerwe slegs komponente insamel volgens die webwerf se verwysings. Direkte of indirekte verwysings na konsepweergawes lewer die afhanklikheidsketting. Bedienerkant-rendering en komponentverspreiding hergebruik dieselfde woordeboekversameling. Produksiebou verskaf die ingangspunt-bronkode direk aan die pakketbouer en lees skripte en style uit die ingangspunt se afhanklikheidsdiagram. Slegs die ontwikkelingsdiens en `webc gen` skryf na `site/.gen`.

`page` en `s3` deel dieselfde prosesse vir die generering van ikone, statiese lêers en diensdraadskripte. Statiese lêers word saam met die style in die konfigurasie nagegaan; sagte skakels na konsepbronne stop die bouproses. Diskbou kopieer gewone statiese lêers direk, en gegenereerde ikone word slegs na die uitvoermap geskryf. `page` se komponentpakkette gebruik die laaieslys en lêers direk uit die geheue. Gewone sakewebwerwe genereer nie komponentmappas of demonstrasie-ingangspunte nie. `app` serialiseer bladsydata per taal en skryf die data na voltooiing van die pakket as parameters in die aflynskrif, om te voorkom dat die pakketbouer die data van die hele webwerf se bladsye ontleed.

`await job.build()` gee 'n opsomming van die huidige bouproses terug:

- `mode`: die huidige boumodus.
- `page` en `app` gee `out_dir` en `cdn_out_dir` terug.
- Die S3-modus gee `s3: [assets, pages]` terug. Die twee stem onderskeidelik oor onafhanklike hulpbron-domeine en die hoofwebwerf; hulle word volgens objek-sleutels as `[Buffer, MIME-tipe, volledige opsomming?]` opgeslaan. Die ingeboude hulpbronskrywer verskaf die volledige opsomming vir hergebruik deur die bekendsteller; die opsomming vir bladsye en aangepaste skryfresultate word deur die bekendsteller bereken. Die tuisblad se sleutel is `index.html`, terwyl taal-tuisblaaie en dokumentasie-sleutels soos `zh` en `zh/doc/dev` lyk, met die tipe `text/html; charset=utf-8`.
- `comp_li`: 'n lys van die name van die komponente wat aan die bouproses deelgeneem het.
- `lang_li`：Die sitetaal-lys, in die volgorde van die taalemnu gerangskik.
- `route_li`: 'n lys van die bladsy-uitvoerpaadjies, sonder die taalvoorvoegsel.
- `lang_hash_li`: 'n lys van hulpbronhasse in die vorm `[i18n_hash, data_hash]` vir elke taal.
- `cdn_prefix` is die gedeelde hulpbronadresvoorsul vir skripte, data, woordeboeke en lettertipes.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is die stasie se worteladres; `name` en `author` word vir bladsy-meta-inligting gebruik.
- `from` spesifiseer die brontaal. Die bouer vind bladsye in die gids vir daardie taal, lees die bekendstellingsstatus en teken die wysigingstyd van die oorspronklike teks aan.
- `lang.default` spesifiseer die taal wat gebruik word as 'n besoeker geen ooreenstemmende taal het nie, standaard `en`, moet in die webwerf se taallys wees. Wanneer blaaie sonder 'n taalvoorvoegsel besoek word, pas eers die gestoorde voorkeur aan, dan die blaaier se taal, en laastens word `lang.default` gebruik.
- `lang.order` spesifiseer die boontalinge in lysvolgorde. Die voorbeeld hierbo plaas Engels en Vereenvoudigde Chinees bo-aan; dieselfde taal kan slegs een keer gespesifiseer word, en onaktiewe tale word oorgeslaan.
- Die oorblywende tale word in ingeboude volgorde gerangskik, en aangepaste tale word volgens kode laaste gerangskik. As `lang.order` weggelaat word, volg alle tale die ingeboude volgorde. Die bouer genereer direk die gerangskikte `LANG_LI`; die rangskikking verander `lang.default` nie.
- `out` spesifiseer die uitvoerhoofgids.
- `li` Konfigureer die bokantbalk se eksterne skakels volgens die skryfvolgorde. Sleutelname begin met kleinletters en kan kleinletters, syfers, koppeltekens en onderstrepe tekens bevat; dit stem ooreen met die ikoonklassename van [LinkMenu](https://webc.site/zh/ui/LinkMenu). Die waarde moet ’n volledige HTTP- of HTTPS-adres wees. Wanneer dit leeg gelaat word, word die toegangspunt versteek; as daar slegs een item is, word die skakel direk oopgemaak.
- Die sjabloon, woordeboek, toegangspunt en geskiedenis is onderskeidelik in `pug/`, `i18n/`, `entry/` en `history.csv` binne die webwerfgids geleë.
- `doc_comp` spesifiseer die komponente wat vir Markdown-dokumentasie gebruik word; die standaard is `Code`, `H1`, `Md` en `O`.
- `css` is 'n lys van globale stylblaaie en word in die `app`-modus geïgnoreer.
- `math.font` is die lettertipeblad wat op bladsye met formules gelaai word, en `md` beheer die basisadresse vir dokument-skakels, die inhoudsopgawe en prente, asook die gedrag van eksterne skakels in nuwe vensters.
- `favicon` beheer die bronlêer, agtergrondkleur, witruimte, naam en temakleur van die webwerf-ikoon; in `app`-modus word geen ikoon gegenereer nie.
- `preview.host` en `preview.port` is die verstekwaardes vir die voorskoudiens.
- Standaard word die ingeboude `pug/404.pug` en `view/http404.js` gebruik om die 404-bladsy te laat vertoon; plaaslik kan `site/pug/404.pug` of `site/view/http404.js` oorgeskryf word, of in `site.nt` kan `not_found: false` gestel word om dit af te skakel.

### Teikenkonfigurasie en publikasie

Die `page`-, `app`- en `s3`-segmente oorryk elk die konfigurasie van die ooreenstemmende modus. Die `publish.js` in die webwerfdirectory lei standaard die `{ page, app, s3 }`-objek uit, en dit word saamgevoeg met die ooreenstemmende teikenkonfigurasie.

- `prefix` stel die voorvoegsel vir statiese hulpbronadresse; `page` gebruik standaard `/a/`, en `s3` moet op 'n adres met 'n ander oorsprong as die webwerf ingestel word.
- `cdn_out` stel die plaaslike hulpbronkatalogus in; dit word slegs vir plaaslike uitvoer gebruik. `suffix` stel die hulpbronaansvoegsel in. Markdown behou altyd `.md`.
- `extensionless` beheer of hulpbron-uiteindes weggelaat word.
- `importmap` stel die kaart vir eksterne afhanklikhede. Sowel names as adresse moet met `/` eindig, of albei moet sonder `/` wees. In `app`-modus moet alle afhanklikhede vooraf ingepak word; invoerkaarte mag nie behou word nie.
- Konfigureer `s3.publish(assets, pages)` in `publish.js`. Die bouer versamel die volledige lys in die geheue en wag totdat die publiseerterugroep voltooi is. Albei objekgroepe gebruik paaie as sleutels en `[Buffer, MIME-tipe]` as waardes. Wanneer geen terugroep gekonfigureer is nie, word slegs die lys gebou.
- S3 genereer en komprimeer HTML volgens taal. Skakels na verskillende tale word in die webwerfkaart geskryf.
- Die eerste-skermgrafiek word onderhou in [wait.svg](../../src/svg/wait.svg). Tydens die bou word slegs een SVG ingebou; `.W:before` en `.W:after` deel dieselfde `data:`-adres, sodat geen addisionele beeldaanvrae nodig is nie. Twee ringe draai op verskillende snelhede en gee aan die binne-rand 'n stroomende uitwerking. Wysigings aan die grafiek sal alle HTML wat dit gebruik, verander.
- Die vaste ingang `/B.js` registreer eers die importkaart en laai dan gelyktydig stylblaaie en moduleskripte. Nadat al die aanvrae voltooi is, word die `W`-klas van `body` verwyder. Wanneer die stelsel ingestel is om bewegings-effekte te verminder, is die grafiek staties; wanneer skripte gedeaktiveer is, word die statiese hoofinhoud direk vertoon.
- Stel `Content-Type` tydens vrystelling volgens die objek tipe. Laai eers die hash-bron op. By die eerste integrasie, skryf eers `B.js`, dan die gewone bladsy en tuisblad. By latere vrystellings, skakel `B.js` ná die tuisblad. Stel `Cache-Control: no-store` vir `/B.js` en laat die CDN en diens-draad die kas oorslaan.
- `webc site s3 --preview` lewer bladsye en statiese hulpbronne direk vanuit die geheue en slaan die publiseerterugroep oor. Behalwe vir die wortelpad, word adresse met 'n skuinsstreep aan die einde met 301 na adresse sonder die afsluitende skuinsstreep herlei, terwyl navraagparameters behoue bly.

### Navigasie en roetes

Binnesite-oorgange bepaal die benodigde sypaneel volgens die roete; die hoofinhoud en sypaneel word parallel gelees. Sypanele en soekfunksies vir dieselfde adres deel bestaande versoeke, en die versoek word eers beëindig wanneer die laaste leser vertrek. Afsonderlike toepassings lees ingebedde data direk.

Beide `nav` en `route` gebruik die uitvoerpad `out` as sleutel; inskrywings in `nav` verskyn in skryfvolgorde in die bokantbalk, en die ooreenkoms vir die gemerkte item gebruik die statiese voorvoegsel van `out` (soos `doc/{path}` stem ooreen met `doc` en `doc/*`). `nav`-inskrywings met plaaishouers moet `href` eksplisiet opgee (byvoorbeeld `href: doc`).

Die ondersteunde velde per item is soos volg:

- `i18n`: slegs vir `nav` gebruik, stem ooreen met die vertaalsleutel, standaard is `out`.
- `href`: slegs vir `nav` gebruik, die teikenuitvoerpad vir die navigasieskakel, standaard is `out`.
- `src`: die bronlêersjabloon, ondersteun `{lang}`, `{name}` en `{path}`. Indien weggelaat, word dit as 'n virtuele bladsy met slegs 'n uitvoer beskou.
- `view`: naam van die vertoning wat gebruik word vir opstelling, met `doc` as verstek.
- `ignore`: lys van lêernames of relatiewe pade wat genegeer word.
- `rss`: wanneer op `true` ingestel, word dit by die verstek-RSS gevoeg; 'n kanaalnaam kan ook opgegee word.
- `back`: die teruggangsteiken, bevat `out`, vertaalsleutel `i18n` en `mode` (`all` of `mob`).
- `href_base`, `dir_base`, `img_base`: skryf die basisadresse vir dokument-skakels, die inhoudsopgawe en prente oor.
- `ext_blank`: skryf oor of eksterne skakels in 'n nuwe venster oopgemaak word.

Dokumentroetes gebruik almal `doc/{path}` en `href: doc`:

- `README.md` word in die gidsroetes saamgevoeg (die `README.md` in die wortelgids word na `doc` uitgevoer, en `<dir>/README.md` in subgidsse word na `doc/<dir>` uitgevoer).
- Solank die webwerf `doc/*`-roetes met `{lang}` definieer, moet 'n nie-leë sybalkvolgorde in `<doc_root>/index.nt` verklaar word (platte lyste of geneste mappings word ondersteun, en inskrywings kan die `.md`-uitvoegsel weglaat). Indien dit ontbreek of leeg is, word die bouproses onmiddellik gestaak.
- Indien `README` in `index.nt` weggelaat word, bly die dokumenttuisblad `doc` steeds vas eerste; bladsye wat nie gelys is nie, word in alfabetiese volgorde van die paaie aan die einde bygevoeg.
- `name.md` in 'n subgids wat, nadat die frontmatter verwyder is, slegs een hoofopskrif (`# Opskrif`) bevat, dien as die groepetiket vir daardie gids en word nie as 'n afsonderlike bladsy gegenereer nie. Indien die vertaling ontbreek, word teruggeval na die opskrif in die brontaal. 'n `name.md` wat hoofinhoud bevat, word steeds as 'n gewone bladsy behandel.

Blaaie word stabiel gesorteer volgens die uitvoerpad; vir dieselfde uitvoer word slegs die eerste ooreenkommende bron behou.

- Tydens publikasie sluit `publish: false` in die bronlewen se kop die ooreenstemmende roete, komponent, woordeboek en meertalige indeks uit. Wanneer 'n openbare komponent of sy vertoon direk of indirek 'n konsep verwys, lys die bouproses die afhanklikheidsketting op en stop.
- Wanneer die vertaling van 'n gep
- Ontwikkelingsmodus (`webc dev`): Blaaie en komponente wat as `publish: false` gemerk is, vertoon steeds 'n oorste, liggaam en demo, met 'n "NIE GEPUBLISEER"-etiket op die kaart en titel, maar hulle verskyn nie in `llms.txt`, `sitemap.xml` of RSS nie. Ontbrekende vertalings beïnvloed nie die blaa van bestaande tale nie; toegang tot onvertaalde dokument- of blog-taalpade gee 'n 404 terug.

## Meertalige indeks

Stel in `site.nt` die `url` op na die volledige adres van die amptelike webwerf, byvoorbeeld `https://webc.site`. Sowel `page` as `s3` publiseer die taalindeks en webwerfkaart op die hoofwerf. Die ontwikkelingsbediener gebruik die `page`-pad. Aflyne-toepassings lewer slegs `index.html` en `app.js` uit.

- `/llms.txt` lys indeks toegangspunte per taal, met die verstek-toegangstaal eerste.
- `/zh/llms.txt` groepeer inhoud volgens dokumentasie, blog en komponente, en lys titels, opsommings en Markdown-adresse. Vir ander tale word `zh` deur die ooreenstemmende taalkode vervang.
- `/sitemap.xml` is die algehele indeks wat by soekenjins ingedien word. Vir elke taal begin die proses met ’n lêer soos `/zh/sitemap.xml.gz`. Wanneer die aantal URL’s 50 000 oorskry of die ontkomprimeerde grootte 50 MiB bereik, word verdere gedeeltes soos `sitemap-2.xml.gz` gegenereer. Tydens ontplooiing word die gzip-lêers ongewysig beskikbaar gestel om herkompressie te vermy.
- Elke webwerfkaart-inskrywing sluit slegs kanonieke webblad-adresse in, en lys beskikbare vertalings sowel as die `x-default` wat na `lang.default` wys. As die bronteksie geskiedenis het, word `lastmod` ingeskryf. Vertalings sonder 'n onafhanklike wysigingsrekord sluit hierdie veld weg.

### Markdown-hoofinhoud

Slegs bladsye met bronlêers word as hoofinhoud uitgevoer. Die bouproses verwyder die kop-metadata; repositoriumlêers en prente hergebruik die basisadres van `md`.

- `page` lewer direk lêers soos `/zh/index.md` en `/zh/doc/dev.md` aan. Hoofinhoue kan onderling deur hierdie paaie gekoppel word.
- In S3-modus word die hoofinhoud in die hulpbronversameling geplaas, met die sleutelnaam `<hash>.md` en die tipe `text/markdown; charset=utf-8`. Die bouer bepaal eers die adres van die hoofinhoud en genereer daarna bladsye en indekse wat na daardie adres verwys.
- In die `s3`-modus verwys die onderlinge dokumentskakels in die hoofinhoud na die webbladsye in die ooreenstemmende taal, sodat die lêername van die een dokument nie van dié van die ander afhanklik is nie. Die webbladsy verskaf die Markdown-adres van die huidige weergawe.

Die eerste skerm en die navolgende navigasie deel modulelaaistake volgens aansiggetal. Tydens artikelswae word die reeds gelaai aansigkode hergebruik; blaaiinhoude en die koppeltoestand word steeds deur die huidige bladsy bestuur. Na 'n laagemperamentie word die module by die volgende navigasie weer opge vra.

Webbladsye verwys na die taalindeks met `rel="describedby"` en na die hoofinhoud met `rel="alternate" type="text/markdown"`. Wanneer ’n bladsy of taal gewissel word, word die kanonieke adres, taalonderlinge skakels, deelopsomming en gestruktureerde data gelyktydig bygewerk. Die 404-bladsy word as `noindex` gemerk.

Vir formaatreferensies, sien die [llms.txt-voorstel](https://llmstxt.org/), die [Webwerfkaartprotokol](https://www.sitemaps.org/protocol.html) en [Google se riglyn vir meertalige webbladsye](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Openbare lêers

Die `public/`-gids in die projek se wortelkatalogus stem met die webwerf se wortelpad ooreen. Tydens ontwikkeling word die lêers deur Rsbuild verskaf; `page` kopieer dit na die uitvoergids, en S3-modus lees dit in die hoofwebwerf se objekversameling in. Offline-toepassings bevat nie hierdie lêers nie.

- Die webwerf-ikoon lees `logo.svg` uit die webwerfkatalogus. Lokale bou kopieer die bronlêer na `public/favicon.svg`. S3-modus genereer 'n objek met dieselfde naam in die geheue. Albei modusse genereer `favicon.ico`, PNG en die toepassingstekenlys. Die blaaier lees die oortjie-ikoon vanaf `/favicon.ico`.
- Wanneer die ontwikkelingsbediener roetes skandeer, lees dit slegs die brontekst. Eers wanneer 'n bladsy, gids of indeks besoek word, word die oersetting in die ooreenstemmende taal gelees. Sowel oersettings as ontbrekende oersettings word tot die volgende skandering gebuffer. Voor vrystelling word die oersettings van alle bladsye steeds nagegaan.
- Die ontwikkelingskediener saamvoeg stoorwerk binne 'n kort tydverloop in die siting-, komponent- en uitbreidingsgidses tot een skander. Die skander word volgordevol uitgevoer; na sukses word die roete gewissel. By 'n konfigurasiefout word die bestaande bladsy behou; korreg dit en stoor dan weer om te herprobeer.
- Die ontwikkelingsbediener luister na die ikoonbronlêer. Ná stoor word die ikoon outomaties hergeenereer en die bladsy genodig om te versfris. Indien die SVG tydelik nie ontled kan word nie, word die vorige ikoon behou en die opdatering hervat nadat die fout reggestel is.
- Die toepassingsmanifest verskaf onderskeidelik deursigtige en afsnybare ikone van 192 en 512 piksels. Die afsnybare ikoon en Apple se aanraakskeermikoon gebruik `favicon.bg` as agtergrondkleur. `favicon.pad` verteenwoordig die witruimte aan een kant van 'n 64-eenheid-kanvas, met 12 as verstek. Die afsnybare ikoon moet minstens 14 se witruimte hê om te verseker dat al vier hoeke van die vierkante patroon binne die [sirkelvormige veiligheidsgebied](https://www.w3.org/TR/appmanifest/#icon-masks) bly.
- Laai die ikoonbronlêer, webwerfkonfigurasie en handmatig onderhoude openbare lêers op. Die outomaties gegenereerde ikone en toepassingsmanifest onder `public/` hoef nie opgelaai te word nie; die lêernames word in die projek se wortelkatalogus se `.gitignore` gelys.
- By die eerste begin word 'n ontbrekende `robots.txt` geskep; latere handmatige wysigings word behou. As die domein verander word, moet die webwerfkaartadres daarin terselfdertyd opgedateer word.
- Domeinverifikasieleêrs kan in `public/` geplaas word. Die webwerfkaart en RSS word volgens die roetes gegenereer en hoef nie handmatig onderhou te word nie.

## Bykomstige eksporte

By invoer volgens pad word die volgende bouhulpmiddelskoppelvlakke ook blootgestel:

- `confLoad(options)` in `@webc.site/site/conf.js`: die parameters sluit `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` en `importmap` in, en dit gee die genormaliseerde webwerfkonfigurasie terug.
- `@webc.site/site/dev.js` voer standaard die ontwikkelingsbediener-startfunksie uit, met parameters `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` en `host`.
- `routeScan(conf)` van `@webc.site/site/route.js`: gee `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` terug. Bladsye met brondokumente lees die hoofinhoud deur `page.source.text(lang)`. Plekke wat oorspronklik `text.get(lang)` aangeroep het, moet nou hierdie funksie aanroep; wanneer bepaal word of 'n oersetting beskikbaar is, moet met `undefined` vergelyk word.
- Die [kommandoreël-hulpmiddel](https://www.npmjs.com/package/@webc.site/cli) is reeds gekonfigureer met vertalings- en komponentpublikasieterrugroepe.
