# Sučelje za izgradnju web-mjesta

Konfiguraciju web-mjesta, Markdown dokumente, demonstracije komponenti i javne resurse izgrađuje u rasporedivo statičko web-mjesto, uz izlaz interaktivnih otoka, jezičnih paketa, karte web-mjesta i ikona po potrebi. Podržava tri načina rada: `page`, `app` i `s3`.

Uvedite `init` iz `@webc.site/site` i proslijedite mu korijenski direktorij projekta. Svaki poziv `init(cwd)` stvara zaseban zadatak. Nakon po potrebi pozvanih metoda `setXxx` izvršite `await job.build()`. Zadan se čita `site/site.nt`, a način izgradnje je `page`. Sve metode za postavljanje vraćaju trenutačni zadatak, pa se mogu pozivati lančano.

## Korištenje

Demonstracija je preuzeta iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Izgradi izlaz statičkih stranica bez provođenja prijevoda i zapisivanja povijesti
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode zadatka

### Ulaz i načini izgradnje

- `init(cwd = process.cwd())` stvara zaseban zadatak izgradnje.
- `setConf(path)` određuje datoteku konfiguracije web-mjesta; ako se izostavi, čita se `site/site.nt`.
- `setSiteDir(dir)` određuje direktorij web-mjesta, sa zadanom vrijednošću `site`.
- `setUiDir(dir)` određuje direktorij komponenti; ako se izostavi, koristi se `ui_dir` ili `ui` iz konfiguracije.
- `setFromLang(lang)` određuje izvorni jezik; ako se izostavi, koristi se `from` ili `zh` iz konfiguracije.
- `setMode(mode)` odabire `page`, `app` ili `s3`, sa zadanom vrijednošću `page`.
- `setOut(dir)` određuje korijenski direktorij izlaza; ako se izostavi, koristi se `out` iz konfiguracije. Stvarni izlaz nalazi se u `<out>/<mode>`, a u načinu `s3` dodatno u `www` unutar njega. Izgradnja briše direktorij izlaza trenutačnog načina rada.
- `setCacheDir(dir)` određuje korijenski direktorij predmemorije, sa zadanom vrijednošću `.cache/webc-site`.
- `setExt(ext)` postavlja proširenje putanje stranice, sa zadanom praznom vrijednošću; način rada `app` uvijek ne dodaje proširenje.
- `setImportmap(enable = true)` upravlja uporabom preslikavanja uvoza iz konfiguracije, sa zadanom vrijednošću uključeno.
- `setExtensionless(enable)` upravlja izostavljanjem nastavaka statičkih resursa; ako se izostavi, koristi se vrijednost iz konfiguracije, a u načinu `s3` zadan je izostavljen.
- `setTran(enable)` upravlja pozivanjem povratne funkcije za prijevod prije izgradnje; ako se izostavi, koristi se `tran` iz konfiguracije.
- `setWriteHistory(enable = true)` upravlja zapisivanjem povijesti stranica; nakon isključivanja čita se samo postojeća povijest.

### Statički resursi

- `setCdnOut(dir)` postavlja direktorij izlaza resursa.
- `setCdnPrefix(prefix)` postavlja prefiks adresa resursa i dodaje završni kosi crtu.
- `setSuffix(suffix)` određuje jedinstveni nastavak, dok `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` zasebno nadjačavaju nastavke za odgovarajuće vrste resursa.
- `setEmit(emit)` omogućuje prilagođeno zapisivanje resursa. `emit(buf, kind, ext, hash)` prima sadržaj resursa, broj vrste, nastavak i heš sadržaja te vraća ključ resursa. Ako se izostavi, resursi se zapisuju u direktorij resursa, a način rada `s3` dodatno poziva `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` postavlja broj istodobnih zapisa resursa.

### Pregled i povratne funkcije

- `setPreview(enable)` pokreće lokalnu uslugu pregleda nakon izgradnje.
- `setHost(host)` i `setPort(port)` određuju adresu i port za preslušavanje pregleda; ako se izostave, koriste se `preview.host` i `preview.port` iz konfiguracije.
- `setTranslate(translate)` registrira funkciju za prijevod. Ako je prijevod uključen, prije izgradnje poziva se `translate(conf)`.
- `setPublish(publish)` registrira funkciju za objavljivanje komponenti. U načinu rada `page` poziva se `publish(conf, cacheDir, version)`.

## Rezultati izgradnje

`await job.build()` vraća sažetak trenutačne izgradnje:

- `mode`: trenutačni način izgradnje.
- `out_dir` i `cdn_out_dir`: apsolutne putanje korijenskog direktorija web-mjesta odnosno direktorija statičkih resursa.
- `comp_li`: popis naziva komponenti uključenih u izgradnju.
- `lang_li`: popis jezika izgrađenih.
- `route_li`: popis putanja izlaznih stranica bez prefiksa jezika.
- `lang_hash_li`: popis heševa resursa `[i18n_hash, data_hash]` za svaki jezik.
- `pfx_li`: prefiksi četiriju vrsta resursa `[asset, data, i18n, font]`.
- `font_math_key`: adresa matematičkog fonta koji se koristi na stranicama s formulama; ako formula nema, vrijednost je prazan niz.
- `emit_cnt` i `dedup_cnt`: broj zapisanih odnosno de-duplikiranih resursa.
- `page_count`: broj standardnih stranica, bez jezičnih kopija i stranica s preusmjeravanjima.
- `any_math`: označava postoje li stranice koje zahtijevaju učitavanje matematičkog fonta.
- `favicon_generated`: označava je li ikona web-mjesta ponovno generirana u ovoj izgradnji.
- Ako je pregled uključen, dodatno se vraćaju `url` i `server`; uslugu zatvorite pozivom `server.stop()`.

## Konfiguracija web-mjesta

Zadana konfiguracija dolazi iz `site/site.nt`. Osnovna polja:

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

- `url` je korijenska adresa web-mjesta, a `name` i `author` koriste se za metapodatke stranice.
- `from`, `out`, `ui_dir` i `ext` zadaju vrijednosti za izgradnju, koje se mogu nadjačati metodama zadatka.
- `pug`, `view`, `i18n`, `entry`, `history` i `public` označavaju položaje relativno prema direktoriju web-mjesta ili korijenskom direktoriju projekta.
- `doc_comp` određuje komponente koje se koriste za Markdown dokumente, sa zadanom vrijednošću `Code`, `H1`, `Md` i `O`.
- `css` je popis globalnih stilskih datoteka, koji se u načinu rada `app` zanemaruje.
- `math.font` je CSS tablica stilova za fontove koja se učitava na stranicama s formulama; `md` upravlja adresama temelja za poveznice dokumentacije, sadržaj i slike te ponašanjem vanjskih poveznica u novom prozoru.
- `favicon` upravlja izvornom datotekom ikone, pozadinskom bojom, razmacima, nazivom i tematskom bojom; u načinu `app` ikona se ne generira.
- `preview.host` i `preview.port` su zadane vrijednosti za poslužitelj pregleda.
- `not_found.view` određuje prikaz stranice 404; ako se izostavi, provjerava se postoji li `pug/404.pug`.

### Ciljna konfiguracija i objavljivanje

Odjeljci `page`, `app` i `s3` zasebno nadjačavaju konfiguracije odgovarajućih načina; JS modul na koji upućuje `publish` zadano izlučuje objekt `{ page, app, s3 }` koji se spaja s odgovarajućom ciljnom konfiguracijom.

- `prefix` postavlja prefiks adresa statičkih resursa; za `page` zadano je `/a/`, a za `s3` mora se postaviti na adresu koja nije na istom izvoru kao stranica.
- `cdn_out` postavlja izlazni direktorij statičkih resursa, `suffix` postavlja nastavke resursa, a `ext` nastavke putanja stranica.
- `extensionless` određuje hoće li se izostavljati nastavci resursa.
- `importmap` postavlja preslikavanje vanjskih ovisnosti. I nazivi i adrese moraju završavati znakom `/` ili nijedan od njih ne smije završavati znakom `/`. U načinu `app` sve ovisnosti moraju se unaprijed paketirati; preslikavanje uvoza ne može se zadržati.
- `s3.upload` prima ključ resursa, sadržaj i MIME tip te se koristi za učitavanje statičkih resursa. Ako se izostavi, resursi se samo zapisuju u lokalni direktorij.

### Navigacija i usmjeravanje

`nav` definira stavke navigacije; svaka sadrži `key`, `href` i opcionalni `match`. `key` odgovara ključu prijevoda, `href` je izlazna putanja ciljne stranice, a `match` služi za određivanje treba li trenutačna stavka biti istaknuta.

`route` definira izvore i izlaze stranica; polja svake stavke su:

- `src`: predložak izvorne datoteke, podržava `{lang}`, `{name}` i `{path}`. Ako se izostavi, smatra se da postoji samo izlaz stranice.
- `out`: predložak izlazne putanje, može koristiti iste nositelje mjesta kao `src`.
- `view`: naziv prikaza za renderiranje, zadano `doc`.
- `ignore`: popis naziva datoteka ili relativnih putanja koje se zanemaruju.
- `rss`: ako je postavljeno na `true`, dodaje se zadani RSS; može se navesti i naziv kanala.
- `back`: cilj povratka, sadrži `out`, ključ prijevoda `label` i `mode` (`all` ili `mob`).
- `href_base`, `dir_base`, `img_base`: nadjačavaju adrese temelja za poveznice dokumentacije, sadržaj i slike.
- `ext_blank`: nadjačava postavku otvaranja vanjskih poveznica u novom prozoru.

Markdown stranice s `publish: false` u Frontmatteru izostavljaju se. Stranice se stabilno sortiraju prema izlaznim putanjama, a za istu izlaznu putanju zadržava se samo prva podudarna izvor.

## Javne datoteke

Direktorij `public/` u korijenu projekta odgovara korijenskoj putanji web-stranice. Tijekom razvoja Rsbuild izravno isporučuje datoteke, a pri izgradnji načina `page` i `s3` kopira ih u korijen stranice. Izvanmrežni način `app` ne uključuje te datoteke.

- Ikona stranice zadano se čita iz `site/logo.svg`; relativnu putanju u odnosu na konfiguracijsku datoteku stranice možete navesti pomoću `favicon.src`. Pri izgradnji izvorna datoteka se iskopira kao `public/favicon.svg`, a generiraju se i `favicon.ico`, PNG te manifest aplikacije. Preglednik ikonu kartice čita s `/favicon.ico`.
- Razvojni poslužitelj prati izvorne datoteke ikone. Nakon spremanja ikona se automatski ponovno generira, a stranica se obavještava da se osvježi. Ako se SVG privremeno ne može analizirati, zadržava se prethodna verzija ikone, a ažuriranje se nastavlja nakon ispravke.
- Manifest aplikacije pruža prozirne ikone i ikone koje se mogu izrezati u veličinama od 192 odnosno 512 piksela. Ikone koje se mogu izrezati te Appleove ikone za dodirni zaslon koriste `favicon.bg` kao pozadinsku boju. `favicon.pad` označava jednostrani razmak na platnu od 64 jedinice, a zadano iznosi 12. Ikone koje se mogu izrezati moraju imati najmanje 14 jedinica razmaka kako bi sva četiri kuta kvadratnog uzorka ostala unutar [kružne sigurne zone](https://www.w3.org/TR/appmanifest/#icon-masks).
- Pošaljite izvorne datoteke ikone, konfiguraciju stranice i ručno održavane javne datoteke. Ikone i manifest aplikacije koje se automatski generiraju u `public/` ne treba slati; nazive datoteka potražite u `.gitignore` u korijenu projekta.
- Prilikom prvog pokretanja izradit će se nedostajući `robots.txt`, a nakon toga zadržat će se ručne izmjene. Ako se promijeni domena, sinkronizirano ažurirajte adresu kartice stranice u toj datoteci.
- Datoteku za provjeru domene možete staviti u `public/`. Kartica stranice i RSS generiraju se na temelju usmjeravanja te ih nije potrebno ručno održavati.

## Pomoćni izvozi

Uvozom prema putanji dostupni su i sljedeći pomoćni interfejsi za izgradnju:

- `confLoad(options)` iz `@webc.site/site/conf.js`: parametri uključuju `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` i `importmap`, a vraća normaliziranu konfiguraciju stranice.
- `@webc.site/site/dev.js` zadano izvozi funkciju za pokretanje razvojnog poslužitelja; parametri uključuju `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` i `host`.
- `routeScan(conf)` iz `@webc.site/site/route.js`: vraća `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` iz `@webc.site/site/public.js` kopira javne datoteke i izgrađuje Service Worker, a `faviconWatch(conf, cache_dir, reload)` prati izvorne datoteke ikone.
- `historyRead(csv_path)` iz `@webc.site/site/history.js` čita povijest stranica, a `historySync(csv_path, item_li, cwd, now_iso?)` spaja i zapisuje povijest.
- [Alat za naredbeni redak](https://www.npmjs.com/package/@webc.site/cli) već je konfiguriran s povratnim pozivima za prijevod i objavljivanje komponenti.
