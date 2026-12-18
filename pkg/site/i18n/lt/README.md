# Svetainės kūrimo sąsaja

Svetainės konfigūraciją, Markdown dokumentus, komponentų demonstracijas ir viešus išteklius sukuria į diegtiną statinę svetainę, kartu sugeneruodama pagal poreikį įkeliamus interaktyvius salus, kalbos paketus, svetainės žemėlapius ir piktogramas. Palaikomi trys režimai: `page`, `app` ir `s3`.

Importuokite `init` iš `@webc.site/site` ir perduokite projekto šakninį katalogą. Kiekvienas `init(cwd)` sukuria atskirą užduotį. Pagal poreikį iškvieskite `setXxx`, tada atlikite `await job.build()`. Numatytai skaitomas `site/site.nt`, o kūrimo režimas – `page`. Visi nustatymų metodai grąžina dabartinę užduotį, todėl juos galima kviesti grandine.

## Naudojimas

Demonstracija pateikta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Sukuria statinių puslapių išvestį, neatlieka vertimo ir istorijos įrašymo
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Užduoties metodai

### Įvestis ir kūrimo režimas

- `init(cwd = process.cwd())` sukuria atskirą kūrimo užduotį.
- `setConf(path)` nurodo svetainės konfigūracijos failą; nenurodžius skaitomas `site/site.nt`.
- `setSiteDir(dir)` nurodo svetainės katalogą; numatytasis – `site`.
- `setUiDir(dir)` nurodo komponentų katalogą; nenurodžius naudojamas konfigūracijoje nurodytas `ui_dir` arba `ui`.
- `setFromLang(lang)` nurodo šaltinio kalbą; nenurodžius naudojamas konfigūracijoje nurodytas `from` arba `zh`.
- `setMode(mode)` pasirenka `page`, `app` arba `s3`; numatytasis – `page`.
- `setOut(dir)` nurodo išvesties šaknį; nenurodžius naudojamas konfigūracijoje nurodytas `out`. Faktinė išvestis talpinama `<out>/<mode>`, o `s3` – dar ir po juo esančiame `www`. Kūrimo metu ištrinamas dabartinio režimo išvesties katalogas.
- `setCacheDir(dir)` nurodo talpyklos šaknį; numatytasis – `.cache/webc-site`.
- `setExt(ext)` nustato puslapių maršrutų plėtinį; numatytasis – tuščias stringas, o `app` režime plėtinys visada nepridedamas.
- `setImportmap(enable = true)` nurodo, ar naudoti konfigūracijoje nurodytas importo žemėlapius; numatytai įjungta.
- `setExtensionless(enable)` nurodo, ar praleisti statinių išteklių plėtinius; nenurodžius naudojamas konfigūracijoje nurodytas vertė, o `s3` režime jie numatytai praleidžiami.
- `setTran(enable)` nurodo, ar prieš kūrimą iškvieti vertimo grįžtamąjį skambutį; nenurodžius naudojamas konfigūracijoje nurodytas `tran`.
- `setWriteHistory(enable = true)` nurodo, ar įrašyti puslapių istoriją; išjungus skaitoma tik jau esama istorija.

### Statiniai ištekliai

- `setCdnOut(dir)` nustato išteklių išvesties katalogą.
- `setCdnPrefix(prefix)` nustato išteklių adresų prefiksą; pabaigoje automatiškai pridedamas pasvirasis brūkšnis.
- `setSuffix(suffix)` nurodo bendrą plėtinį; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ir `setBinSuffix` atskirai pakeičia atitinkamų išteklių tipų plėtinius.
- `setEmit(emit)` leidžia pasirinktinai įrašyti išteklius. `emit(buf, kind, ext, hash)` priima išteklių turinį, tipo numerį, plėtinį ir turinio maišą, o grąžina išteklio raktą. Nenurodžius ištekliai įrašomi į išteklių katalogą, o `s3` režime dar iškviečiama `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` nustato išteklių lygiagretaus įrašymo skaičių.

### Peržiūra ir grįžtamieji skambučiai

- `setPreview(enable)` po kūrimo paleidžia vietinį peržiūros serverį.
- `setHost(host)` ir `setPort(port)` nurodo peržiūros serverio klausymosi adresą ir uostą; nenurodžius naudojami konfigūracijoje nurodyti `preview.host` ir `preview.port`.
- `setTranslate(translate)` registruoja vertimo funkciją. Įjungus vertimą prieš kūrimą iškviečiama `translate(conf)`.
- `setPublish(publish)` registruoja komponentų skelbimo funkciją. `page` režime iškviečiama `publish(conf, cacheDir, version)`.

## Kūrimo rezultatai

`await job.build()` grąžina šio kūrimo santrauką:

- `mode`: dabartinis kūrimo režimas.
- `out_dir` ir `cdn_out_dir`: absoliučios svetainės šaknies ir statinių išteklių katalogo nuorodos.
- `comp_li`: kūrimui dalyvavusių komponentų pavadinimų sąrašas.
- `lang_li`: kūrimui naudotų kalbų sąrašas.
- `route_li`: puslapių išvesties kelių sąrašas, nepridedant kalbos prefiksų.
- `lang_hash_li`: kiekvienos kalbos `[i18n_hash, data_hash]` išteklių maišų sąrašas.
- `pfx_li`: `[asset, data, i18n, font]` keturių išteklių tipų prefiksai.
- `font_math_key`: matematinių šriftų adresas, naudojamas puslapiuose su formulėmis; jei tokių nėra, grąžinamas tuščias stringas.
- `emit_cnt` ir `dedup_cnt`: įrašytų ir po deduplikavimo likusių išteklių skaičiai.
- `page_count`: standartinių puslapių skaičius, neskaitant kalbų kopijų ir nukreipimo puslapių.
- `any_math`: ar yra puslapių, kuriems reikia įkelti matematinius šriftus.
- `favicon_generated`: ar šį kartą iš naujo sugeneruota svetainės piktograma.
- Įjungus peržiūrą papildomai grąžinami `url` ir `server`; serverį galima sustabdyti naudojant `server.stop()`.

## Svetainės konfigūracija

Numatytoji konfigūracija pateikta `site/site.nt`. Pagrindiniai laukai:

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

- `url` – svetainės šaknies adresas, o `name` ir `author` naudojami puslapių metainformacijai.
- `from`, `out`, `ui_dir` ir `ext` pateikia numatytąsias kūrimo reikšmes, kurias galima pakeisti užduoties metodais.
- `pug`, `view`, `i18n`, `entry`, `history` ir `public` nurodo vietas, esančias santykinai svetainės katalogo arba projekto šaknies atžvilgiu.
- `doc_comp` nurodo Markdown dokumentams naudojamus komponentus; numatytieji – `Code`, `H1`, `Md` ir `O`.
- `css` – visuotinių stilių lapų sąrašas; `app` režime jis ignoruojamas.
- `math.font` – tai šriftų stilių lentelė, įkelama puslapiuose su formulėmis, o `md` valdo dokumentų nuorodas, turinio sąrašo ir vaizdų bazines nuorodas bei išorinių nuorodų atidarymo naujame lange elgesį.
- `favicon` valdo svetainės piktogramos šaltinio failą, fono spalvą, laisvąją erdvę, pavadinimą ir teminę spalvą; `app` režime piktogramos negeneruojamos.
- `preview.host` ir `preview.port` yra peržiūros serverio numatytosios reikšmės.
- `not_found.view` nurodo 404 puslapio vaizdą; jei nebus nurodytas, tikrinama, ar egzistuoja `pug/404.pug`.

### Tikslinė konfigūracija ir skelbimas

`page`, `app` ir `s3` skyriai atskirai perrašo atitinkamų režimų konfigūracijas; `publish` nurodytas JS modulis pagal numatytuosius nustatymus eksportuoja `{ page, app, s3 }` objektą, kuris sujungiamas su atitinkama tiksline konfigūracija.

- `prefix` nustato statinių išteklių adreso priešdėlį; `page` režime pagal numatytuosius nustatymus jis yra `/a/`, o `s3` režime būtina nustatyti adresą, esantį kitame šaltinyje nei svetainė.
- `cdn_out` nustato statinių išteklių išvesties katalogą, `suffix` – išteklių plėtinį, o `ext` – puslapių maršrutų plėtinį.
- `extensionless` valdo, ar išteklių plėtinys praleidžiamas.
- `importmap` nustato išorinių priklausomybių žemėlapį. Tiek pavadinimai, tiek adresai turi baigtis `/` arba visiškai negalėti baigtis `/`. `app` režime visos priklausomybės turi būti supakuotos iš anksto, todėl importų žemėlapio palikti negalima.
- `s3.upload` priima išteklių raktą, turinį ir MIME tipą, skirtus statiniams ištekliams įkelti. Jei praleidžiama, failai tik įrašomi į vietinį katalogą.

### Navigacija ir maršrutai

`nav` apibrėžia navigacijos elementus; kiekvienas elementas turi `key`, `href` ir neprivalomą `match`. `key` atitinka vertimo raktą, `href` – tikslinio puslapio išvesties kelią, o `match` naudojama nustatyti, ar dabartinis elementas yra paryškintas.

`route` apibrėžia puslapių šaltinį ir išvestį; kiekvieno elemento laukai yra tokie:

- `src`: šaltinio failo šablonas, palaikantis `{lang}`, `{name}` ir `{path}`. Jei praleidžiamas, laikoma, kad puslapis turi tik išvestį.
- `out`: išvesties kelio šablonas, kuriame galima naudoti tuos pačius žymenis kaip ir `src`.
- `view`: atvaizdavimo vaizdo pavadinimas; pagal numatytuosius nustatymus – `doc`.
- `ignore`: ignoruojamų failų pavadinimų arba santykinių kelių sąrašas.
- `rss`: nurodžius `true`, pridedamas numatytasis RSS; taip pat galima nurodyti kanalo pavadinimą.
- `back`: grįžimo tikslas, apimantis `out`, vertimo raktą `label` ir `mode` (`all` arba `mob`).
- `href_base`, `dir_base`, `img_base`: perrašo dokumentų nuorodų, turinio sąrašo ir vaizdų bazines nuorodas.
- `ext_blank`: perrašo, ar išorinės nuorodos atidarytinės naujame lange.

Markdown puslapiai, kurių frontmatter nurodyta `publish: false`, praleidžiami. Puslapiai stabiliai rikiuojami pagal išvesties kelius, o tam pačiai išvestijai paliekamas tik pirmasis atitinkantis šaltinis.

## Vieši failai

Projekto šaknyje esantis `public/` atitinka svetainės šakninį kelią. Kuriant failus tiesiogiai teikia Rsbuild, o kuriant `page` ir `s3` jie nukopijuojami į svetainės šakninį katalogą. Neprisijungus `app` režimas šių failų neapima.

- Svetainės piktograma pagal numatytuosius nustatymus skaitoma iš `site/logo.svg`; santykinį kelią svetainės konfigūracijos failui galima nurodyti per `favicon.src`. Kuriant šaltinio failas nekeičiamas būdu nukopijuojamas į `public/favicon.svg`, taip pat generuojami `favicon.ico`, PNG ir programos manifestas. Naršyklė skirtukų piktogramą skaito iš `/favicon.ico`.
- Kurimo serveris stebi piktogramos šaltinio failą. Išsaugojus jį, piktograma automatiškai sugeneruojama iš naujo ir puslapis pranešamas atnaujinti. Jei SVG laikinai negalima interpretuoti, išlaikoma ankstesnė piktogramos versija, o pataikius atnaujinimas tęsiamas.
- Programos manifešte 192 ir 512 pikselių dydžiu pateikiamos atitinkamai skaidri ir apkarpyti piktogramos. Apkarpytoms piktogramoms ir „Apple" jutiklinio ekraną piktogramoms kaip fonas naudojama `favicon.bg`. `favicon.pad` nurodo vienos pusės laisvąją erdvę 64 vienetų drobėje; pagal numatytuosius nustatymus – 12. Apkarpytoms piktogramoms būtina palikti bent 14 laisvos erdvės, kad kvadratinio elemento visi keturi kampai liktų [apvalioje saugumo zonoje](https://www.w3.org/TR/appmanifest/#icon-masks).
- Įkelkite piktogramos šaltinio failą, svetainės konfigūraciją ir rankiniu būdu prižiūrimus viešus failus. `public/` kataloge automatiškai sugeneruotų piktogramų ir programos manifesto įkelti nereikia; jų failų pavadinimai nurodyti projekto šaknyje esančiame `.gitignore` faile.
- Pirmą kartą paleidžiant sukurtas trūkstamas `robots.txt` failas, o vėliau rankiniai pakeitimai išsaugomi. Pakeitus domeną, jame nurodytą svetainės žemėlapio adresą būtina atnaujinti.
- Domeno patvirtinimo failą galima įdėti į `public/`. Svetainės žemėlapis ir RSS generuojami pagal maršrutus, todėl jų rankiniu būdu prižiūrėti nereikia.

## Pagalbiniai eksportai

Importuojant pagal kelią taip pat prieinamos šios kurimo pagalbos sąsajos:

- `@webc.site/site/conf.js` modulyje esanti `confLoad(options)`: parametrai apima `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; grąžina normalizuotą svetainės konfigūraciją.
- `@webc.site/site/dev.js` pagal numatytuosius nustatymus eksportuoja kurimo serverio paleidimo funkciją; parametrai apima `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `@webc.site/site/route.js` modulyje esanti `routeScan(conf)`: grąžina `{ comp_li, lang_li, page_li }`.
- `@webc.site/site/public.js` modulyje esanti `publicCopy({ public_dir, out_dir, worker_file })` nukopijuoja viešus failus ir sukuria Service Worker, o `faviconWatch(conf, cache_dir, reload)` stebi piktogramos šaltinio failą.
- `@webc.site/site/history.js` modulyje esanti `historyRead(csv_path)` skaito puslapių istoriją, o `historySync(csv_path, item_li, cwd, now_iso?)` sujungia ir įrašo istoriją.
- [Komandinės eilutės įrankis](https://www.npmjs.com/package/@webc.site/cli) jau sukonfigūruotas vertimo ir komponentų skelbimo atgalinių skambučiams.
