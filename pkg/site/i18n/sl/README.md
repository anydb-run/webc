# Vmesnik za izdelavo spletnega mesta

Konfiguracijo spletnega mesta, dokumente Markdown, predstavitve komponent in javne vire zgradi v namestitveno pripravljen statično spletno stran, ob tem pa ustvari tudi interaktivne otoke, jezikovne pakete, zemljevide spletnih mest in ikone, ki se naložijo po potrebi. Podpira tri načine: `page`, `app` in `s3`.

Iz `@webc.site/site` uvozite `init` in mu predajte korenski imenik projekta. Vsak klic `init(cwd)` ustvari neodvisno nalogo. Po potrebnem klicu `setXxx` izvedite `await job.build()`. Privzeto se bere `site/site.nt`, način izdelave pa je `page`. Vse metode za nastavitve vračajo trenutno nalogo, zato jih je mogoče verigati.

## Uporaba

Predstavitev je vzeta iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Izdelajte izhod statičnih strani brez prevajanja in zapisovanja zgodovine
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode naloge

### Vhodni podatki in načini izdelave

- `init(cwd = process.cwd())` ustvari neodvisno nalogo za izdelavo.
- `setConf(path)` določi datoteko konfiguracije spletnega mesta; če je pot izpuščena, se bere `site/site.nt`.
- `setSiteDir(dir)` določi imenik spletnega mesta, privzeto `site`.
- `setUiDir(dir)` določi imenik komponent; če je pot izpuščena, se uporabi `ui_dir` ali `ui` iz konfiguracije.
- `setFromLang(lang)` določi izvorni jezik; če je jezik izpuščen, se uporabi `from` ali `zh` iz konfiguracije.
- `setMode(mode)` izbere `page`, `app` ali `s3`, privzeto `page`.
- `setOut(dir)` določi korenski imenik izhoda; če je pot izpuščena, se uporabi `out` iz konfiguracije. Dejanski izhod se nahaja v `<out>/<mode>`, pri načinu `s3` pa dodatno v podimeniku `www`. Izdelava počisti izhodni imenik trenutnega načina.
- `setCacheDir(dir)` določi korenski imenik predpomnilnika, privzeto `.cache/webc-site`.
- `setExt(ext)` nastavi razširitev poti strani; privzeto je prazen niz, način `app` pa razširitve nikoli ne doda.
- `setImportmap(enable = true)` nadzoruje uporabo preslikav uvozov iz konfiguracije; privzeto je omogočena.
- `setExtensionless(enable)` nadzoruje izpuščanje končnic statičnih virov; če je vrednost izpuščena, se uporabi nastavitev iz konfiguracije, pri načinu `s3` pa so končnice privzeto izpuščene.
- `setTran(enable)` nadzoruje klic prevajalskega povratnega klica pred izdelavo; če je vrednost izpuščena, se uporabi `tran` iz konfiguracije.
- `setWriteHistory(enable = true)` nadzoruje zapisovanje zgodovine strani; ob izklopu se bere le že obstoječa zgodovina.

### Statični viri

- `setCdnOut(dir)` nastavi imenik izhoda virov.
- `setCdnPrefix(prefix)` nastavi predpono naslovov virov in doda končni poševnik, če ga manjka.
- `setSuffix(suffix)` določi enotno končnico; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` in `setBinSuffix` posamezno prekrijejo končnice za ustrezne vrste virov.
- `setEmit(emit)` omogoča prilagojeno zapisovanje virov. `emit(buf, kind, ext, hash)` sprejme vsebino vira, številko vrste, končnico in vsebinski hash ter vrne ključ vira. Če je funkcija izpuščena, se vir zapiše v imenik virov; način `s3` poleg tega pokliče `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` nastavi število hkratnih zapisov virov.

### Predogled in povratni klici

- `setPreview(enable)` po izdelavi zažene lokalni strežnik za predogled.
- `setHost(host)` in `setPort(port)` določita naslov in vrata za poslušanje predogleda; če sta izpuščena, se uporabita `preview.host` in `preview.port` iz konfiguracije.
- `setTranslate(translate)` registrira prevajalsko funkcijo. Ob vklopu prevajanja se pred izdelavo pokliče `translate(conf)`.
- `setPublish(publish)` registrira funkcijo za objavljanje komponent. V načinu `page` se pokliče `publish(conf, cacheDir, version)`.

## Rezultati izdelave

`await job.build()` vrne povzetek te izdelave:

- `mode`: trenutni način izdelave.
- `out_dir` in `cdn_out_dir`: absolutni poti korenskega imenika spletnega mesta oziroma imenika statičnih virov.
- `comp_li`: seznam imen komponent, vključenih v izdelavo.
- `lang_li`: seznam jezikov, vključenih v izdelavo.
- `route_li`: seznam poti izhodnih strani brez jezikovnih predpon.
- `lang_hash_li`: seznam hashev virov `[i18n_hash, data_hash]` za vsak jezik.
- `pfx_li`: predpone za štiri vrste virov `[asset, data, i18n, font]`.
- `font_math_key`: naslov matematične pisave, ki se uporablja na straneh z formulami; če formul ni, je vrednost prazen niz.
- `emit_cnt` in `dedup_cnt`: število zapisanih oziroma po odstranjevanju podvojkov preostalih virov.
- `page_count`: število standardnih strani, ne vključuje jezikovnih kopij in strani s preusmeritvami.
- `any_math`: ali obstajajo strani, ki zahtevajo nalaganje matematične pisave.
- `favicon_generated`: ali je bila ikona spletnega mesta tokrat znova ustvarjena.
- Ob vklopljenem predogledu se dodatno vrneta `url` in `server`; strežnik zaustavite s `server.stop()`.

## Konfiguracija spletnega mesta

Privzeta konfiguracija izvira iz `site/site.nt`. Osnovna polja:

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

- `url` je osnovni naslov spletnega mesta, `name` in `author` pa se uporabljata za metapodatke strani.
- `from`, `out`, `ui_dir` in `ext` določajo privzete vrednosti za izdelavo, ki jih lahko prekrijejo metode naloge.
- `pug`, `view`, `i18n`, `entry`, `history` in `public` so poti glede na imenik spletnega mesta oziroma korenski imenik projekta.
- `doc_comp` določa komponente, ki se uporabljajo za dokumente Markdown; privzeto so `Code`, `H1`, `Md` in `O`.
- `css` je seznam globalnih preglednic slogov; način `app` ga ignorira.
- `math.font` je preglednica slogov pisav, ki se naloži na straneh s formulami, `md` pa nadzoruje osnovne naslove povezav v dokumentaciji, imenika in slik ter odpiranje zunanjih povezav v novem oknu.
- `favicon` nadzoruje izvorno datoteko ikone mesta, ozadnjo barvo, razmik, ime in tematsko barvo; način `app` ne ustvari ikone.
- `preview.host` in `preview.port` sta privzeti vrednosti za predogledno storitev.
- `not_found.view` določa pogled za stran 404; če je izpuščen, se preveri, ali obstaja `pug/404.pug`.

### Ciljna konfiguracija in objava

Razdelki `page`, `app` in `s3` prekrijejo konfiguracije ustreznih načinov; JS modul, na katerega kaže `publish`, privzeto izvaža objekt `{ page, app, s3 }`, ki se združi s ciljno konfiguracijo.

- `prefix` določa predpono naslova statičnih virov; `page` privzeto uporablja `/a/`, `s3` pa mora biti nastavljen na naslov iz drugega izvora kot mesto.
- `cdn_out` določa izhodni imenik statičnih virov, `suffix` dodatek imena virov, `ext` pa razširitev poti strani.
- `extensionless` določa, ali se dodatek imena vira izpusti.
- `importmap` določa preslikavo zunanjih odvisnosti. Imena in naslovi se morajo končevati z `/` ali pa se nobeden od njih ne sme končevati z `/`. Način `app` mora vse odvisnosti vnaprej spakirati in ne sme ohraniti preslikave uvoza.
- `s3.upload` sprejema ključ vira, vsebino in tip MIME ter se uporablja za nalaganje statičnih virov; če je izpuščen, se viri zapišejo samo v lokalni imenik.

### Krmarjenje in poti

`nav` opredeljuje elemente navigacije, od katerih ima vsak `key`, `href` in neobvezni `match`. `key` ustreza ključu prevoda, `href` je izhodna pot ciljne strani, `match` pa se uporablja za določitev, ali je trenutni element poudarjen.

`route` določa izvor in izhod strani; posamezni elementi imajo naslednja polja:

- `src`: predloga izvorne datoteke, ki podpira `{lang}`, `{name}` in `{path}`. Če je izpuščena, se šteje, da gre za stran samo z izhodno potjo.
- `out`: predloga izhodne poti, v kateri se lahko uporabljajo enaki označevalni mesti kot v `src`.
- `view`: ime pogleda za izris, privzeto `doc`.
- `ignore`: seznam imen datotek ali relativnih poti, ki se jih izpusti.
- `rss`: če je nastavljena na `true`, se doda privzeti RSS; mogoče je navesti tudi ime kanala.
- `back`: cilj vračila, ki vključuje `out`, prevodni ključ `label` in `mode` (`all` ali `mob`).
- `href_base`, `dir_base` in `img_base`: prekrijejo osnovne naslove povezav v dokumentaciji, imenika in slik.
- `ext_blank`: prekrije nastavitev, ali se zunanje povezave odprejo v novem oknu.

Strani Markdown s `publish: false` v Frontmatterju se preskočijo. Strani se stabilno razvrstijo po izhodnih poteh, pri čemer se za isto izhodno pot ohrani samo prvi ustrezen izvor.

## Javne datoteke

Imenik `public/` v korenu projekta ustreza korenski poti spletnega mesta. Med razvojem datoteke neposredno zagotavlja Rsbuild, med gradnjo načinov `page` in `s3` pa se kopirajo v korenski imenik mesta. Samostojna aplikacija `app` teh datotek ne vsebuje.

- Ikona mesta se privzeto bere iz `site/logo.svg`; z `favicon.src` je mogoče navesti pot relativno do konfiguracijske datoteke mesta. Med gradnjo se izvorna datoteka neposredno kopira v `public/favicon.svg`, poleg tega pa se ustvarijo `favicon.ico`, PNG in seznam aplikacij. Brskalnik ikono zavihka bere z `/favicon.ico`.
- Razvojni strežnik spremlja izvorno datoteko ikone. Po shranitvi se ikona samodejno ponovno ustvari in stran se osveži. Če SVG začasno ni mogoče razčleniti, se ohrani prejšnja različica ikone, po odpravi težave pa se posodobitev nadaljuje.
- Seznam aplikacij zagotavlja prosojne in obrezljive ikone velikosti 192 oziroma 512 slikovnih pik. Za obrezljivo ikono in ikono Appleovega zaslona na dotik se kot ozadje uporablja `favicon.bg`. `favicon.pad` označuje enostranski razmik na platnu velikosti 64 enot, privzeto 12. Obrezljiva ikona mora imeti najmanj 14 enot razmika, da vsi štirje vogali kvadratnega vzorca ostanejo v [krožnem varnem območju](https://www.w3.org/TR/appmanifest/#icon-masks).
- Oddajte izvorno datoteko ikone, konfiguracijo mesta in ročno urejene javne datoteke. Samodejno ustvarjenih ikon in seznamov aplikacij v `public/` ni treba oddajati; njihova imena so navedena v datoteki `.gitignore` v korenu projekta.
- Ob prvem zagonu se ustvari manjkajoča datoteka `robots.txt`, po tem pa se ročne spremembe ohranijo. Ob spremembi domene morate sinhronizirano posodobiti tudi naslov spletne karte v njej.
- Datoteko za preverjanje domene lahko postavite v `public/`. Spletna karta in RSS se ustvarita na podlagi poti in ju ni treba ročno urejati.

## Pomožni izvozi

Ob uvozu po poti so na voljo tudi naslednji pomožni vmesniki za gradnjo:

- `confLoad(options)` v `@webc.site/site/conf.js`: parametri vključujejo `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` in `importmap`; vrne normalizirano konfiguracijo mesta.
- Privzeti izvoz iz `@webc.site/site/dev.js` je funkcija za zagon razvojnega strežnika; parametri vključujejo `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` in `host`.
- `routeScan(conf)` v `@webc.site/site/route.js`: vrne `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` v `@webc.site/site/public.js` kopira javne datoteke in ustvari Service Worker; `faviconWatch(conf, cache_dir, reload)` spremlja izvorne datoteke ikon.
- `historyRead(csv_path)` v `@webc.site/site/history.js` bere zgodovino strani, `historySync(csv_path, item_li, cwd, now_iso?)` pa jo združi in zapiše.
- [Orodje za ukazno vrstico](https://www.npmjs.com/package/@webc.site/cli) je že konfigurirano s povratnimi klici za prevode in objavo komponent.
